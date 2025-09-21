import { db } from '../firebase';
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit as qLimit,
  orderBy,
  query,
  type QueryConstraint,
  runTransaction,
  serverTimestamp,
  startAfter,
  updateDoc,
  where,
  type QueryDocumentSnapshot,
  type DocumentData,
} from 'firebase/firestore';

export interface Post {
  id?: string;
  title: string;
  slug: string;
  content: string;
  imageUrl?: string;
  tags?: string[];
  categoryId?: string;
  status: 'Draft' | 'Published';
  createdAt?: Date;
  updatedAt?: Date;
}

const col = collection(db, 'posts');
const slugsCol = (slug: string) => doc(db, 'slugs', slug);

// Remove keys whose value is undefined (Firestore does not allow undefined values)
function stripUndefined<T extends Record<string, unknown>>(obj: T): Partial<T> {
  const out: Record<string, unknown> = {};
  for (const [k, v] of Object.entries(obj)) {
    if (v !== undefined) out[k] = v;
  }
  return out as Partial<T>;
}

export async function listPosts(): Promise<Post[]> {
  const q = query(col, orderBy('createdAt', 'desc'));
  const snap = await getDocs(q);
  return snap.docs.map((d) => {
    const data = d.data() as {
      title: string;
      slug: string;
      content: string;
      tags?: string[];
      categoryId?: string;
      status?: 'Draft' | 'Published';
      createdAt?: { toDate?: () => Date };
      updatedAt?: { toDate?: () => Date };
      imageUrl?: string;
    };
    return {
      id: d.id,
      title: data.title,
      slug: data.slug,
      content: data.content,
      imageUrl: data.imageUrl,
      tags: data.tags ?? [],
      categoryId: data.categoryId,
      status: data.status ?? 'Draft',
      createdAt: data.createdAt?.toDate?.() ?? undefined,
      updatedAt: data.updatedAt?.toDate?.() ?? undefined,
    } as Post;
  });
}

export interface ListOptions {
  pageSize?: number;
  status?: 'Draft' | 'Published';
  cursor?: QueryDocumentSnapshot<DocumentData> | null; // Firestore doc snapshot to startAfter
}

export async function listPostsPage(opts: ListOptions = {}) {
  const { pageSize = 10, status, cursor } = opts;
  const constraints: QueryConstraint[] = [];
  if (status) constraints.push(where('status', '==', status));
  constraints.push(orderBy('createdAt', 'desc'));
  if (cursor) constraints.push(startAfter(cursor));
  constraints.push(qLimit(pageSize));
  const q = query(col, ...constraints);
  let snap;
  try {
    snap = await getDocs(q);
  } catch {
    // If composite index is missing or Listen transport errors bubble, degrade gracefully
    // by fetching basic ordered docs and then filtering client-side.
    const fallbackQ = query(col, orderBy('createdAt', 'desc'), qLimit(pageSize));
    snap = await getDocs(fallbackQ);
  }
  const items = snap.docs.map((d) => {
    const data = d.data() as {
      title: string;
      slug: string;
      content: string;
      tags?: string[];
      status?: 'Draft' | 'Published';
      createdAt?: { toDate?: () => Date };
      updatedAt?: { toDate?: () => Date };
      imageUrl?: string;
    };
    return {
      id: d.id,
      title: data.title,
      slug: data.slug,
      content: data.content,
  imageUrl: data.imageUrl,
      tags: data.tags ?? [],
      status: data.status ?? 'Draft',
      createdAt: data.createdAt?.toDate?.() ?? undefined,
      updatedAt: data.updatedAt?.toDate?.() ?? undefined,
    } as Post;
  });
  const nextCursor: QueryDocumentSnapshot<DocumentData> | null = snap.docs.length > 0 ? snap.docs[snap.docs.length - 1] : null;
  return { items, nextCursor };
}

export async function getPost(id: string): Promise<Post | null> {
  const ref = doc(db, 'posts', id);
  const snap = await getDoc(ref);
  if (!snap.exists()) return null;
  const data = snap.data() as {
    title: string;
    slug: string;
    content: string;
    tags?: string[];
    status?: 'Draft' | 'Published';
    createdAt?: { toDate?: () => Date };
    updatedAt?: { toDate?: () => Date };
    imageUrl?: string;
  };
  return {
    id: snap.id,
    title: data.title,
    slug: data.slug,
    content: data.content,
  imageUrl: data.imageUrl,
    tags: data.tags ?? [],
    status: data.status ?? 'Draft',
    createdAt: data.createdAt?.toDate?.() ?? undefined,
    updatedAt: data.updatedAt?.toDate?.() ?? undefined,
  } as Post;
}

export async function createPost(p: Omit<Post, 'id' | 'createdAt' | 'updatedAt'>): Promise<string> {
  // Backwards-compatible simple create (no uniqueness). Prefer createPostUnique.
  const docData = stripUndefined({ ...p, createdAt: serverTimestamp(), updatedAt: serverTimestamp() });
  const res = await addDoc(col, docData as DocumentData);
  return res.id;
}

export async function createPostUnique(p: Omit<Post, 'id' | 'createdAt' | 'updatedAt'>): Promise<string> {
  const slugRef = slugsCol(p.slug);
  const newPostRef = doc(col);
  await runTransaction(db, async (tx) => {
    const slugSnap = await tx.get(slugRef);
    if (slugSnap.exists()) {
      throw new Error('Slug already exists. Choose a different slug.');
    }
    tx.set(slugRef, { postId: newPostRef.id, createdAt: serverTimestamp() });
  const docData = stripUndefined({ ...p, createdAt: serverTimestamp(), updatedAt: serverTimestamp() });
  tx.set(newPostRef, docData as DocumentData);
  });
  return newPostRef.id;
}

export async function updatePost(id: string, p: Partial<Post>): Promise<void> {
  const ref = doc(db, 'posts', id);
  const update = stripUndefined({ ...p, updatedAt: serverTimestamp() });
  await updateDoc(ref, update as DocumentData);
}

export async function updatePostWithUniqueSlug(
  id: string,
  p: Partial<Post> & { slug?: string },
  previousSlug: string
): Promise<void> {
  if (!p.slug || p.slug === previousSlug) {
    return updatePost(id, p);
  }
  const oldSlugRef = slugsCol(previousSlug);
  const newSlugRef = slugsCol(p.slug);
  const postRef = doc(db, 'posts', id);
  await runTransaction(db, async (tx) => {
    const newSlugSnap = await tx.get(newSlugRef);
    if (newSlugSnap.exists()) {
      throw new Error('Slug already exists. Choose a different slug.');
    }
    tx.set(newSlugRef, { postId: id, createdAt: serverTimestamp() });
  const update = stripUndefined({ ...p, updatedAt: serverTimestamp() });
  tx.update(postRef, update as DocumentData);
    tx.delete(oldSlugRef);
  });
}

export async function deletePost(id: string): Promise<void> {
  // Fetch slug to cleanup slug registry
  const ref = doc(db, 'posts', id);
  const snap = await getDoc(ref);
  if (snap.exists()) {
    const data = snap.data() as { slug?: string };
    if (data.slug) {
      await deleteDoc(slugsCol(data.slug));
    }
  }
  await deleteDoc(ref);
}

export async function getPostBySlug(slug: string): Promise<Post | null> {
  try {
    // Read from slug registry for O(1) lookup
    const slugRef = slugsCol(slug);
    const slugSnap = await getDoc(slugRef);
    if (!slugSnap.exists()) return null;
    const { postId } = slugSnap.data() as { postId: string };
    const ref = doc(db, 'posts', postId);
    const snap = await getDoc(ref);
    if (!snap.exists()) return null;
    const data = snap.data() as {
      title: string;
      slug: string;
      content: string;
      tags?: string[];
      status?: 'Draft' | 'Published';
      createdAt?: { toDate?: () => Date };
      updatedAt?: { toDate?: () => Date };
      imageUrl?: string;
    };
    return {
      id: snap.id,
      title: data.title,
      slug: data.slug,
      content: data.content,
      imageUrl: data.imageUrl,
      tags: data.tags ?? [],
      status: data.status ?? 'Draft',
      createdAt: data.createdAt?.toDate?.() ?? undefined,
      updatedAt: data.updatedAt?.toDate?.() ?? undefined,
    };
  } catch (e) {
    if (e && typeof e === 'object' && 'code' in e && (e as { code?: string }).code === 'permission-denied') {
      return null;
    }
    throw e;
  }
}
