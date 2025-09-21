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
  type QueryConstraint,
  type QueryDocumentSnapshot,
  type DocumentData,
} from 'firebase/firestore';

export interface MediaItem {
  id?: string;
  url: string;
  publicId: string;
  format?: string;
  width?: number;
  height?: number;
  bytes?: number;
  folder?: string;
  resourceType?: string; // image, video, etc.
  uploadedAt?: Date;
}

const col = collection(db, 'media');

export async function addMedia(item: Omit<MediaItem, 'id' | 'uploadedAt'>): Promise<string> {
  const docRef = await addDoc(col, {
    ...item,
    uploadedAt: serverTimestamp(),
  } as DocumentData);
  return docRef.id;
}

export interface ListOptions {
  pageSize?: number;
  cursor?: QueryDocumentSnapshot<DocumentData> | null;
}

export async function listMediaPage(opts: ListOptions = {}) {
  const { pageSize = 30, cursor } = opts;
  const constraints: QueryConstraint[] = [orderBy('uploadedAt', 'desc'), qLimit(pageSize)];
  if (cursor) constraints.push(startAfter(cursor));
  const q = query(col, ...constraints);
  const snap = await getDocs(q);
  const items: MediaItem[] = snap.docs.map((d) => {
    const data = d.data() as {
      url: string;
      publicId: string;
      format?: string;
      width?: number;
      height?: number;
      bytes?: number;
      folder?: string;
      resourceType?: string;
      uploadedAt?: { toDate?: () => Date };
    };
    return {
      id: d.id,
      url: data.url,
      publicId: data.publicId,
      format: data.format,
      width: data.width,
      height: data.height,
      bytes: data.bytes,
      folder: data.folder,
      resourceType: data.resourceType,
      uploadedAt: data.uploadedAt?.toDate?.() ?? undefined,
    };
  });
  const nextCursor: QueryDocumentSnapshot<DocumentData> | null = snap.docs.length > 0 ? snap.docs[snap.docs.length - 1] : null;
  return { items, nextCursor };
}

export async function deleteMediaIndex(id: string): Promise<void> {
  await deleteDoc(doc(db, 'media', id));
}
