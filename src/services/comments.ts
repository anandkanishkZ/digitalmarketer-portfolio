import { db } from '../firebase';
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDocs,
  limit as qLimit,
  orderBy,
  query,
  serverTimestamp,
  startAfter,
  updateDoc,
  where,
  type QueryConstraint,
  type QueryDocumentSnapshot,
  type DocumentData,
} from 'firebase/firestore';

export type CommentStatus = 'pending' | 'approved' | 'spam' | 'deleted';

export interface CommentItem {
  id?: string;
  postId: string;
  author: string;
  content: string;
  status: CommentStatus;
  createdAt?: Date;
  updatedAt?: Date;
}

const col = collection(db, 'comments');

function mapDoc(d: QueryDocumentSnapshot<DocumentData>): CommentItem {
  const data = d.data() as {
    postId: string; author: string; content: string; status: CommentStatus;
    createdAt?: { toDate?: () => Date }; updatedAt?: { toDate?: () => Date };
  };
  return {
    id: d.id,
    postId: data.postId,
    author: data.author,
    content: data.content,
    status: data.status,
    createdAt: data.createdAt?.toDate?.() ?? undefined,
    updatedAt: data.updatedAt?.toDate?.() ?? undefined,
  };
}

export async function addComment(input: { postId: string; author: string; content: string; }): Promise<string> {
  const docData = {
    postId: input.postId,
    author: input.author.trim(),
    content: input.content.trim(),
    status: 'pending' as CommentStatus,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  };
  const res = await addDoc(col, docData as DocumentData);
  return res.id;
}

export async function listCommentsForPost(opts: { postId: string; status?: CommentStatus; pageSize?: number; cursor?: QueryDocumentSnapshot<DocumentData> | null; }) {
  const { postId, status = 'approved', pageSize = 10, cursor } = opts;
  const constraints: QueryConstraint[] = [where('postId', '==', postId)];
  if (status) constraints.push(where('status', '==', status));
  constraints.push(orderBy('createdAt', 'desc'));
  if (cursor) constraints.push(startAfter(cursor));
  constraints.push(qLimit(pageSize));
  const snap = await getDocs(query(col, ...constraints));
  const items = snap.docs.map(mapDoc);
  const nextCursor = snap.docs.length ? snap.docs[snap.docs.length - 1] : null;
  return { items, nextCursor };
}

export async function listCommentsAdmin(opts: { status?: CommentStatus | 'all'; pageSize?: number; cursor?: QueryDocumentSnapshot<DocumentData> | null; }) {
  const { status = 'all', pageSize = 20, cursor } = opts;
  const constraints: QueryConstraint[] = [];
  if (status !== 'all') constraints.push(where('status', '==', status));
  constraints.push(orderBy('createdAt', 'desc'));
  if (cursor) constraints.push(startAfter(cursor));
  constraints.push(qLimit(pageSize));
  const snap = await getDocs(query(col, ...constraints));
  const items = snap.docs.map(mapDoc);
  const nextCursor = snap.docs.length ? snap.docs[snap.docs.length - 1] : null;
  return { items, nextCursor };
}

export async function approveComment(id: string) {
  const ref = doc(db, 'comments', id);
  await updateDoc(ref, { status: 'approved', updatedAt: serverTimestamp() } as DocumentData);
}

export async function markCommentSpam(id: string) {
  const ref = doc(db, 'comments', id);
  await updateDoc(ref, { status: 'spam', updatedAt: serverTimestamp() } as DocumentData);
}

export async function deleteComment(id: string) {
  const ref = doc(db, 'comments', id);
  await deleteDoc(ref);
}
