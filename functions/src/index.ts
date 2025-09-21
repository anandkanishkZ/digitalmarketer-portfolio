import * as admin from 'firebase-admin';
import * as functions from 'firebase-functions';

admin.initializeApp();
const db = admin.firestore();

// Environment-configurable notification email settings (set with firebase functions:config:set)
// e.g. functions:config:set notify.email="you@example.com" notify.host="smtp.example.com" notify.user="user" notify.pass="pass"
const notifyEmail = functions.params.defineString('notify.email');
const smtpHost = functions.params.defineString('notify.host');
const smtpUser = functions.params.defineString('notify.user');
const smtpPass = functions.params.defineString('notify.pass');

export const submitComment = functions.https.onCall(async (data, context) => {
  const postId = String(data.postId || '').trim();
  const author = String(data.author || '').trim();
  const content = String(data.content || '').trim();
  if (!postId || !author || !content) {
    throw new functions.https.HttpsError('invalid-argument', 'Missing fields.');
  }

  // Capture request metadata
  const ip = context.rawRequest?.headers['x-forwarded-for']?.toString() || context.rawRequest?.ip || '';
  const userAgent = context.rawRequest?.headers['user-agent']?.toString() || '';

  const now = admin.firestore.FieldValue.serverTimestamp();
  const ref = await db.collection('comments').add({
    postId,
    author,
    content,
    status: 'pending',
    createdAt: now,
    updatedAt: now,
    meta: {
      ip,
      userAgent,
    },
  });

  // Optional: send notification for pending comment
  if (notifyEmail.value() && smtpHost.value() && smtpUser.value() && smtpPass.value()) {
    try {
      const nodemailer = await import('nodemailer');
      const transporter = nodemailer.createTransport({
        host: smtpHost.value(),
        port: 465,
        secure: true,
        auth: { user: smtpUser.value(), pass: smtpPass.value() },
      });
      await transporter.sendMail({
        from: `Comments <${smtpUser.value()}>`,
        to: notifyEmail.value(),
        subject: 'New pending comment',
        text: `New comment on post ${postId} by ${author}:\n\n${content}\n\nIP: ${ip}\nUA: ${userAgent}`,
      });
    } catch (err) {
      console.warn('Email notify failed', err);
    }
  }

  return { id: ref.id };
});
