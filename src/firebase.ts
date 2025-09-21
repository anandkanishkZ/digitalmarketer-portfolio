// Firebase initialization and exports
import { initializeApp, getApp, getApps, type FirebaseOptions } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getAnalytics, isSupported, type Analytics } from 'firebase/analytics';
import { initializeFirestore } from 'firebase/firestore';
import { getFunctions } from 'firebase/functions';

// Firebase configuration via Vite environment variables
const firebaseConfig: FirebaseOptions = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
  measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID,
};

// Avoid re-initializing in HMR
export const app = getApps().length ? getApp() : initializeApp(firebaseConfig);
export const auth = getAuth(app);
// Use long-polling for environments that block streaming (reduces repeated Listen 400s)
export const db = initializeFirestore(app, {
  experimentalAutoDetectLongPolling: true,
});

// Cloud Functions (for server-side actions like comment capture)
export const functions = getFunctions(
  app,
  (import.meta.env.VITE_FIREBASE_FUNCTIONS_REGION as string | undefined) || undefined
);

// Analytics (guarded for environments where it's not supported)
export let analytics: Analytics | undefined;
if (typeof window !== 'undefined') {
  isSupported().then((supported) => {
    if (supported) {
      analytics = getAnalytics(app);
    }
  });
}

export default app;
