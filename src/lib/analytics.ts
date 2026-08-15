import { AnalyticsEvent } from '@/types';
import { RESTAURANT_ID } from './seed-data';

const STORAGE_KEY = 'aurelia_analytics_events';

export function trackEvent(eventType: AnalyticsEvent['eventType'], metadata: Record<string, any> = {}): void {
  if (typeof window === 'undefined') return;

  const event: AnalyticsEvent = {
    restaurantId: RESTAURANT_ID,
    eventType,
    pagePath: window.location.pathname,
    metadata,
    timestamp: new Date().toISOString(),
  };

  try {
    const existingStr = localStorage.getItem(STORAGE_KEY);
    const events: AnalyticsEvent[] = existingStr ? JSON.parse(existingStr) : [];
    events.push(event);
    // Keep max 500 recent events locally
    if (events.length > 500) events.shift();
    localStorage.setItem(STORAGE_KEY, JSON.stringify(events));

    // Async beacon to API route if implemented
    fetch('/api/analytics', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(event),
    }).catch(() => {
      // Silent catch for local analytics fallback
    });
  } catch (e) {
    console.warn('Analytics log failed:', e);
  }
}

export function getLocalAnalyticsEvents(): AnalyticsEvent[] {
  if (typeof window === 'undefined') return [];
  try {
    const existingStr = localStorage.getItem(STORAGE_KEY);
    return existingStr ? JSON.parse(existingStr) : [];
  } catch (e) {
    return [];
  }
}
