import { AnalyticsEvent } from '@/types';

export type AnalyticsEventType =
  | 'page_view'
  | 'menu_view'
  | 'menu_item_view'
  | 'whatsapp_click'
  | 'phone_click'
  | 'directions_click'
  | 'reservation_started'
  | 'reservation_submitted'
  | 'reservation_created'
  | 'contact_submitted'
  | 'social_click';

interface TrackEventOptions {
  [key: string]: any;
}

const STORAGE_KEY = 'aurelia_analytics_events';

export function trackEvent(eventName: AnalyticsEventType, options?: TrackEventOptions): void {
  // 1. Google Analytics integration (if available)
  if (typeof window !== 'undefined' && (window as any).gtag) {
    (window as any).gtag('event', eventName, options);
  }

  // 2. Local storage event log for Admin Analytics Dashboard
  if (typeof window !== 'undefined') {
    try {
      const event: AnalyticsEvent = {
        id: 'evt_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6),
        restaurantId: 'aurelia',
        eventType: eventName,
        metadata: options || {},
        timestamp: new Date().toISOString(),
      };

      const existing = getLocalAnalyticsEvents();
      const updated = [event, ...existing].slice(0, 100);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    } catch (e) {
      console.warn('Analytics storage exception:', e);
    }
  }
}

export function getLocalAnalyticsEvents(): AnalyticsEvent[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    return [];
  }
}
