export interface MenuItem {
  id: string;
  restaurantId: string;
  name: string;
  slug: string;
  description: string;
  price: number;
  categoryId: string;
  categoryName: string;
  imageUrl: string;
  isFeatured: boolean;
  isAvailable: boolean;
  isVegetarian?: boolean;
  isVegan?: boolean;
  isSpicy?: boolean;
  allergens?: string[];
  calories?: number;
  sortOrder: number;
  createdAt: string;
  updatedAt: string;
}

export interface Category {
  id: string;
  restaurantId: string;
  name: string;
  slug: string;
  description?: string;
  sortOrder: number;
  isActive: boolean;
}

export type ReservationStatus = 'PENDING' | 'CONFIRMED' | 'REJECTED' | 'CANCELLED' | 'COMPLETED';

export interface Reservation {
  id: string;
  restaurantId: string;
  customerName: string;
  customerPhone: string;
  customerEmail: string;
  date: string;
  time: string;
  guestCount: number;
  specialRequest?: string;
  status: ReservationStatus;
  createdAt: string;
  updatedAt?: string;
}

export type GalleryCategory = 'ALL' | 'FOOD' | 'COFFEE' | 'AMBIENCE' | 'EVENTS' | 'INTERIOR' | 'TEAM';

export interface GalleryImage {
  id: string;
  restaurantId: string;
  title: string;
  altText: string;
  category: GalleryCategory;
  imageUrl: string;
  sortOrder: number;
  published: boolean;
  createdAt?: string;
}

export interface Review {
  id: string;
  restaurantId: string;
  customerName: string;
  rating: number;
  review: string;
  avatarUrl?: string;
  published: boolean;
  featured: boolean;
  date: string;
}

export type MessageStatus = 'NEW' | 'READ' | 'ARCHIVED';

export interface ContactMessage {
  id: string;
  restaurantId: string;
  name: string;
  email: string;
  phone: string;
  message: string;
  status: MessageStatus;
  createdAt: string;
}

export interface OpeningHours {
  weekdays: string;
  weekends: string;
}

export interface RestaurantSettings {
  id: string;
  restaurantId: string;
  name: string;
  logoUrl?: string;
  tagline: string;
  description: string;
  phone: string;
  whatsappNumber: string;
  email: string;
  address: string;
  googleMapsUrl: string;
  instagramUrl: string;
  facebookUrl: string;
  openingHours: OpeningHours;
  heroHeadline: string;
  heroSubheadline: string;
  seoTitle: string;
  seoDescription: string;
  socialImageUrl?: string;
}

export type UserRole = 'restaurant_admin' | 'super_admin' | 'manager' | 'staff';

export interface UserProfile {
  uid: string;
  email: string;
  displayName: string;
  role: UserRole;
  restaurantId: string;
  createdAt: string;
}

export interface AnalyticsEvent {
  id?: string;
  restaurantId: string;
  eventType: 'page_view' | 'menu_view' | 'menu_item_view' | 'whatsapp_click' | 'phone_click' | 'directions_click' | 'reservation_started' | 'reservation_submitted' | 'contact_submitted';
  pagePath?: string;
  metadata?: Record<string, any>;
  timestamp: string;
}
