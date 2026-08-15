import { 
  collection, 
  doc, 
  getDocs, 
  getDoc, 
  setDoc, 
  addDoc, 
  updateDoc, 
  deleteDoc, 
  query, 
  where, 
  orderBy 
} from 'firebase/firestore';
import { db } from './client';
import { 
  Category, 
  ContactMessage, 
  GalleryImage, 
  MenuItem, 
  Reservation, 
  ReservationStatus, 
  RestaurantSettings, 
  Review 
} from '@/types';
import { 
  INITIAL_CATEGORIES, 
  INITIAL_GALLERY, 
  INITIAL_MENU_ITEMS, 
  INITIAL_REVIEWS, 
  INITIAL_SETTINGS, 
  RESTAURANT_ID 
} from '../seed-data';

// Helper for local state fallback storage key
const STORAGE_PREFIX = 'aurelia_store_';

function getLocalData<T>(key: string, fallback: T): T {
  if (typeof window === 'undefined') return fallback;
  try {
    const item = localStorage.getItem(STORAGE_PREFIX + key);
    return item ? JSON.parse(item) : fallback;
  } catch (e) {
    return fallback;
  }
}

function setLocalData<T>(key: string, data: T): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(STORAGE_PREFIX + key, JSON.stringify(data));
  } catch (e) {
    console.error('LocalStorage write error:', e);
  }
}

// ---------------- RESTAURANT SETTINGS ----------------
export async function getRestaurantSettings(restaurantId: string = RESTAURANT_ID): Promise<RestaurantSettings> {
  try {
    const docRef = doc(db, 'restaurants', restaurantId, 'settings', 'config');
    const docSnap = await getDoc(docRef);
    if (docSnap.exists()) {
      return { id: docSnap.id, restaurantId, ...docSnap.data() } as RestaurantSettings;
    }
  } catch (e) {
    console.log('Using local/fallback settings');
  }
  return getLocalData<RestaurantSettings>('settings', INITIAL_SETTINGS);
}

export async function updateRestaurantSettings(restaurantId: string = RESTAURANT_ID, settings: Partial<RestaurantSettings>): Promise<void> {
  const current = await getRestaurantSettings(restaurantId);
  const updated = { ...current, ...settings };
  setLocalData('settings', updated);

  try {
    const docRef = doc(db, 'restaurants', restaurantId, 'settings', 'config');
    await setDoc(docRef, settings, { merge: true });
  } catch (e) {
    console.warn('Firestore update warning, using local state');
  }
}

// ---------------- CATEGORIES ----------------
export async function getCategories(restaurantId: string = RESTAURANT_ID): Promise<Category[]> {
  try {
    const colRef = collection(db, 'restaurants', restaurantId, 'categories');
    const snap = await getDocs(colRef);
    if (!snap.empty) {
      const list = snap.docs.map(d => ({ id: d.id, restaurantId, ...d.data() } as Category));
      return list.sort((a, b) => a.sortOrder - b.sortOrder);
    }
  } catch (e) {
    console.log('Using local/fallback categories');
  }
  return getLocalData<Category[]>('categories', INITIAL_CATEGORIES);
}

export async function saveCategory(restaurantId: string = RESTAURANT_ID, category: Category): Promise<void> {
  const categories = await getCategories(restaurantId);
  const existingIdx = categories.findIndex(c => c.id === category.id);
  let updated: Category[];
  if (existingIdx >= 0) {
    updated = [...categories];
    updated[existingIdx] = category;
  } else {
    updated = [...categories, category];
  }
  setLocalData('categories', updated);

  try {
    const docRef = doc(db, 'restaurants', restaurantId, 'categories', category.id);
    await setDoc(docRef, category, { merge: true });
  } catch (e) {
    console.warn('Firestore write warning');
  }
}

export async function deleteCategory(restaurantId: string = RESTAURANT_ID, categoryId: string): Promise<void> {
  const categories = await getCategories(restaurantId);
  const updated = categories.filter(c => c.id !== categoryId);
  setLocalData('categories', updated);

  try {
    const docRef = doc(db, 'restaurants', restaurantId, 'categories', categoryId);
    await deleteDoc(docRef);
  } catch (e) {
    console.warn('Firestore delete warning');
  }
}

// ---------------- MENU ITEMS ----------------
export async function getMenuItems(restaurantId: string = RESTAURANT_ID): Promise<MenuItem[]> {
  try {
    const colRef = collection(db, 'restaurants', restaurantId, 'menuItems');
    const snap = await getDocs(colRef);
    if (!snap.empty) {
      const list = snap.docs.map(d => ({ id: d.id, restaurantId, ...d.data() } as MenuItem));
      return list.sort((a, b) => a.sortOrder - b.sortOrder);
    }
  } catch (e) {
    console.log('Using local/fallback menu items');
  }
  return getLocalData<MenuItem[]>('menuItems', INITIAL_MENU_ITEMS);
}

export async function saveMenuItem(restaurantId: string = RESTAURANT_ID, item: MenuItem): Promise<void> {
  const items = await getMenuItems(restaurantId);
  const idx = items.findIndex(i => i.id === item.id);
  let updated: MenuItem[];
  if (idx >= 0) {
    updated = [...items];
    updated[idx] = item;
  } else {
    updated = [item, ...items];
  }
  setLocalData('menuItems', updated);

  try {
    const docRef = doc(db, 'restaurants', restaurantId, 'menuItems', item.id);
    await setDoc(docRef, item, { merge: true });
  } catch (e) {
    console.warn('Firestore write item warning');
  }
}

export async function deleteMenuItem(restaurantId: string = RESTAURANT_ID, itemId: string): Promise<void> {
  const items = await getMenuItems(restaurantId);
  const updated = items.filter(i => i.id !== itemId);
  setLocalData('menuItems', updated);

  try {
    const docRef = doc(db, 'restaurants', restaurantId, 'menuItems', itemId);
    await deleteDoc(docRef);
  } catch (e) {
    console.warn('Firestore delete item warning');
  }
}

// ---------------- RESERVATIONS ----------------
export async function getReservations(restaurantId: string = RESTAURANT_ID): Promise<Reservation[]> {
  try {
    const colRef = collection(db, 'restaurants', restaurantId, 'reservations');
    const snap = await getDocs(colRef);
    if (!snap.empty) {
      const list = snap.docs.map(d => ({ id: d.id, restaurantId, ...d.data() } as Reservation));
      return list.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    }
  } catch (e) {
    console.log('Using local reservations');
  }
  return getLocalData<Reservation[]>('reservations', [
    {
      id: 'res_demo_1',
      restaurantId,
      customerName: 'Rahul Sharma',
      customerPhone: '+91 98765 43210',
      customerEmail: 'rahul.s@example.com',
      date: '2026-08-16',
      time: '19:30',
      guestCount: 4,
      specialRequest: 'Corner window table preferred for anniversary.',
      status: 'PENDING',
      createdAt: '2026-08-15T10:30:00.000Z',
    },
    {
      id: 'res_demo_2',
      restaurantId,
      customerName: 'Siddharth Rao',
      customerPhone: '+91 98111 22334',
      customerEmail: 'siddharth@example.com',
      date: '2026-08-16',
      time: '20:00',
      guestCount: 2,
      specialRequest: 'Quiet table if possible.',
      status: 'CONFIRMED',
      createdAt: '2026-08-14T15:20:00.000Z',
    }
  ]);
}

export async function createReservation(
  restaurantId: string = RESTAURANT_ID, 
  reservationData: Omit<Reservation, 'id' | 'restaurantId' | 'status' | 'createdAt'>
): Promise<Reservation> {
  const newRes: Reservation = {
    id: 'res_' + Date.now(),
    restaurantId,
    ...reservationData,
    status: 'PENDING',
    createdAt: new Date().toISOString(),
  };

  const current = await getReservations(restaurantId);
  const updated = [newRes, ...current];
  setLocalData('reservations', updated);

  try {
    const colRef = collection(db, 'restaurants', restaurantId, 'reservations');
    const docRef = await addDoc(colRef, newRes);
    newRes.id = docRef.id;
  } catch (e) {
    console.warn('Firestore reservation add warning');
  }

  return newRes;
}

export async function updateReservationStatus(restaurantId: string = RESTAURANT_ID, reservationId: string, status: ReservationStatus): Promise<void> {
  const current = await getReservations(restaurantId);
  const updated = current.map(r => r.id === reservationId ? { ...r, status, updatedAt: new Date().toISOString() } : r);
  setLocalData('reservations', updated);

  try {
    const docRef = doc(db, 'restaurants', restaurantId, 'reservations', reservationId);
    await updateDoc(docRef, { status, updatedAt: new Date().toISOString() });
  } catch (e) {
    console.warn('Firestore reservation status update warning');
  }
}

export async function deleteReservation(restaurantId: string = RESTAURANT_ID, reservationId: string): Promise<void> {
  const current = await getReservations(restaurantId);
  const updated = current.filter(r => r.id !== reservationId);
  setLocalData('reservations', updated);

  try {
    const docRef = doc(db, 'restaurants', restaurantId, 'reservations', reservationId);
    await deleteDoc(docRef);
  } catch (e) {
    console.warn('Firestore reservation delete warning');
  }
}

// ---------------- GALLERY ----------------
export async function getGalleryImages(restaurantId: string = RESTAURANT_ID): Promise<GalleryImage[]> {
  try {
    const colRef = collection(db, 'restaurants', restaurantId, 'gallery');
    const snap = await getDocs(colRef);
    if (!snap.empty) {
      const list = snap.docs.map(d => ({ id: d.id, restaurantId, ...d.data() } as GalleryImage));
      return list.sort((a, b) => a.sortOrder - b.sortOrder);
    }
  } catch (e) {
    console.log('Using local gallery');
  }
  return getLocalData<GalleryImage[]>('gallery', INITIAL_GALLERY);
}

export async function saveGalleryImage(restaurantId: string = RESTAURANT_ID, image: GalleryImage): Promise<void> {
  const gallery = await getGalleryImages(restaurantId);
  const idx = gallery.findIndex(g => g.id === image.id);
  let updated: GalleryImage[];
  if (idx >= 0) {
    updated = [...gallery];
    updated[idx] = image;
  } else {
    updated = [image, ...gallery];
  }
  setLocalData('gallery', updated);

  try {
    const docRef = doc(db, 'restaurants', restaurantId, 'gallery', image.id);
    await setDoc(docRef, image, { merge: true });
  } catch (e) {
    console.warn('Firestore gallery write warning');
  }
}

export async function deleteGalleryImage(restaurantId: string = RESTAURANT_ID, imageId: string): Promise<void> {
  const gallery = await getGalleryImages(restaurantId);
  const updated = gallery.filter(g => g.id !== imageId);
  setLocalData('gallery', updated);

  try {
    const docRef = doc(db, 'restaurants', restaurantId, 'gallery', imageId);
    await deleteDoc(docRef);
  } catch (e) {
    console.warn('Firestore gallery delete warning');
  }
}

// ---------------- REVIEWS ----------------
export async function getReviews(restaurantId: string = RESTAURANT_ID): Promise<Review[]> {
  try {
    const colRef = collection(db, 'restaurants', restaurantId, 'reviews');
    const snap = await getDocs(colRef);
    if (!snap.empty) {
      return snap.docs.map(d => ({ id: d.id, restaurantId, ...d.data() } as Review));
    }
  } catch (e) {
    console.log('Using local reviews');
  }
  return getLocalData<Review[]>('reviews', INITIAL_REVIEWS);
}

export async function saveReview(restaurantId: string = RESTAURANT_ID, review: Review): Promise<void> {
  const reviews = await getReviews(restaurantId);
  const idx = reviews.findIndex(r => r.id === review.id);
  let updated: Review[];
  if (idx >= 0) {
    updated = [...reviews];
    updated[idx] = review;
  } else {
    updated = [review, ...reviews];
  }
  setLocalData('reviews', updated);

  try {
    const docRef = doc(db, 'restaurants', restaurantId, 'reviews', review.id);
    await setDoc(docRef, review, { merge: true });
  } catch (e) {
    console.warn('Firestore review write warning');
  }
}

export async function deleteReview(restaurantId: string = RESTAURANT_ID, reviewId: string): Promise<void> {
  const reviews = await getReviews(restaurantId);
  const updated = reviews.filter(r => r.id !== reviewId);
  setLocalData('reviews', updated);

  try {
    const docRef = doc(db, 'restaurants', restaurantId, 'reviews', reviewId);
    await deleteDoc(docRef);
  } catch (e) {
    console.warn('Firestore review delete warning');
  }
}

// ---------------- MESSAGES ----------------
export async function getMessages(restaurantId: string = RESTAURANT_ID): Promise<ContactMessage[]> {
  try {
    const colRef = collection(db, 'restaurants', restaurantId, 'messages');
    const snap = await getDocs(colRef);
    if (!snap.empty) {
      const list = snap.docs.map(d => ({ id: d.id, restaurantId, ...d.data() } as ContactMessage));
      return list.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    }
  } catch (e) {
    console.log('Using local messages');
  }
  return getLocalData<ContactMessage[]>('messages', [
    {
      id: 'msg_demo_1',
      restaurantId,
      name: 'Kavita Reddy',
      email: 'kavita@example.com',
      phone: '+91 99887 76655',
      message: 'Hello, do you cater for private corporate breakfast events for 25 people?',
      status: 'NEW',
      createdAt: '2026-08-15T09:15:00.000Z',
    }
  ]);
}

export async function createMessage(
  restaurantId: string = RESTAURANT_ID, 
  msgData: Omit<ContactMessage, 'id' | 'restaurantId' | 'status' | 'createdAt'>
): Promise<ContactMessage> {
  const newMsg: ContactMessage = {
    id: 'msg_' + Date.now(),
    restaurantId,
    ...msgData,
    status: 'NEW',
    createdAt: new Date().toISOString(),
  };

  const current = await getMessages(restaurantId);
  const updated = [newMsg, ...current];
  setLocalData('messages', updated);

  try {
    const colRef = collection(db, 'restaurants', restaurantId, 'messages');
    const docRef = await addDoc(colRef, newMsg);
    newMsg.id = docRef.id;
  } catch (e) {
    console.warn('Firestore message add warning');
  }

  return newMsg;
}

export async function updateMessageStatus(restaurantId: string = RESTAURANT_ID, messageId: string, status: ContactMessage['status']): Promise<void> {
  const current = await getMessages(restaurantId);
  const updated = current.map(m => m.id === messageId ? { ...m, status } : m);
  setLocalData('messages', updated);

  try {
    const docRef = doc(db, 'restaurants', restaurantId, 'messages', messageId);
    await updateDoc(docRef, { status });
  } catch (e) {
    console.warn('Firestore message status warning');
  }
}
