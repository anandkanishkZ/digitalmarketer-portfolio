import { db } from '../firebase';
import {
  addDoc,
  collection,
  doc,
  getDocs,
  limit as qLimit,
  orderBy,
  query,
  runTransaction,
  serverTimestamp,
  startAfter,
  updateDoc,
  where,
  type QueryConstraint,
  type QueryDocumentSnapshot,
  type DocumentData,
} from 'firebase/firestore';

export interface Category {
  id?: string;
  name: string;
  slug: string;
  description?: string;
  postCount?: number;
  createdAt?: Date;
  updatedAt?: Date;
}

const col = collection(db, 'categories');

// Remove keys whose value is undefined (Firestore does not allow undefined values)
function stripUndefined<T extends Record<string, unknown>>(obj: T): Partial<T> {
  const out: Record<string, unknown> = {};
  for (const [k, v] of Object.entries(obj)) {
    if (v !== undefined) out[k] = v;
  }
  return out as Partial<T>;
}

function mapDoc(d: QueryDocumentSnapshot<DocumentData>): Category {
  const data = d.data() as {
    name: string;
    slug: string;
    description?: string;
    postCount?: number;
    createdAt?: { toDate(): Date };
    updatedAt?: { toDate(): Date };
  };
  return {
    id: d.id,
    name: data.name,
    slug: data.slug,
    description: data.description,
    postCount: data.postCount || 0,
    createdAt: data.createdAt?.toDate(),
    updatedAt: data.updatedAt?.toDate(),
  };
}

export async function listCategories(): Promise<Category[]> {
  const q = query(col, orderBy('name', 'asc'));
  const snap = await getDocs(q);
  return snap.docs.map(mapDoc);
}

export interface ListCategoriesOptions {
  pageSize?: number;
  cursor?: QueryDocumentSnapshot<DocumentData> | null;
  orderByField?: 'name' | 'createdAt' | 'postCount';
  orderDirection?: 'asc' | 'desc';
}

export async function listCategoriesPage(opts: ListCategoriesOptions = {}) {
  const {
    pageSize = 20,
    cursor = null,
    orderByField = 'name',
    orderDirection = 'asc',
  } = opts;

  const constraints: QueryConstraint[] = [
    orderBy(orderByField, orderDirection),
    qLimit(pageSize),
  ];

  if (cursor) {
    constraints.push(startAfter(cursor));
  }

  const q = query(col, ...constraints);
  const snap = await getDocs(q);

  return {
    items: snap.docs.map(mapDoc),
    nextCursor: snap.docs.length === pageSize ? snap.docs[snap.docs.length - 1] : null,
  };
}

export async function getCategoryBySlug(slug: string): Promise<Category | null> {
  const q = query(col, where('slug', '==', slug), qLimit(1));
  const snap = await getDocs(q);
  return snap.docs.length > 0 ? mapDoc(snap.docs[0]) : null;
}

export async function createCategory(
  category: Omit<Category, 'id' | 'createdAt' | 'updatedAt' | 'postCount'>
): Promise<string> {
  // Check for duplicate slug first
  const existingCategory = await getCategoryBySlug(category.slug);
  if (existingCategory) {
    throw new Error(`Category with slug "${category.slug}" already exists`);
  }

  // Prepare data for Firestore
  const data = stripUndefined({
    name: category.name.trim(),
    slug: category.slug.trim().toLowerCase(),
    description: category.description?.trim() || '',
    postCount: 0,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });

  // Add the document
  const docRef = await addDoc(col, data);
  return docRef.id;
}

export async function updateCategory(
  id: string,
  updates: Partial<Omit<Category, 'id' | 'createdAt' | 'updatedAt' | 'postCount'>>
): Promise<void> {
  return await runTransaction(db, async (transaction) => {
    const docRef = doc(col, id);
    
    // If updating slug, check for duplicates
    if (updates.slug) {
      const existingCategory = await getCategoryBySlug(updates.slug);
      if (existingCategory && existingCategory.id !== id) {
        throw new Error(`Category with slug "${updates.slug}" already exists`);
      }
    }

    // Prepare update data
    const data = stripUndefined({
      ...updates,
      name: updates.name?.trim(),
      slug: updates.slug?.trim().toLowerCase(),
      description: updates.description?.trim(),
      updatedAt: serverTimestamp(),
    });

    transaction.update(docRef, data);
  });
}

export async function deleteCategory(id: string): Promise<void> {
  return await runTransaction(db, async (transaction) => {
    const docRef = doc(col, id);
    
    // Check if category has posts before deletion
    const postsCol = collection(db, 'posts');
    const postsQuery = query(postsCol, where('categoryId', '==', id), qLimit(1));
    const postsSnap = await getDocs(postsQuery);
    
    if (postsSnap.docs.length > 0) {
      throw new Error('Cannot delete category that has posts assigned to it. Please reassign or delete the posts first.');
    }

    transaction.delete(docRef);
  });
}

// Utility function to update post count for a category
export async function updateCategoryPostCount(categoryId: string): Promise<void> {
  const postsCol = collection(db, 'posts');
  const postsQuery = query(
    postsCol,
    where('categoryId', '==', categoryId),
    where('status', '==', 'Published')
  );
  const postsSnap = await getDocs(postsQuery);
  
  const docRef = doc(col, categoryId);
  await updateDoc(docRef, {
    postCount: postsSnap.docs.length,
    updatedAt: serverTimestamp(),
  });
}

// Utility function to get categories with post counts
export async function getCategoriesWithCounts(): Promise<Category[]> {
  const categories = await listCategories();
  
  // Update post counts for all categories
  await Promise.all(
    categories.map(async (category) => {
      if (category.id) {
        await updateCategoryPostCount(category.id);
      }
    })
  );
  
  // Fetch updated categories
  return await listCategories();
}

export default {
  listCategories,
  listCategoriesPage,
  getCategoryBySlug,
  createCategory,
  updateCategory,
  deleteCategory,
  updateCategoryPostCount,
  getCategoriesWithCounts,
};
