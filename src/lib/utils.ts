import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatPrice(price: number, currencySymbol: string = '₹'): string {
  return `${currencySymbol}${price.toLocaleString('en-IN')}`;
}

export function formatDate(dateString: string): string {
  try {
    const d = new Date(dateString);
    return d.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  } catch (e) {
    return dateString;
  }
}

export function formatTime(timeString: string): string {
  try {
    const [hours, minutes] = timeString.split(':');
    const h = parseInt(hours, 10);
    const ampm = h >= 12 ? 'PM' : 'AM';
    const formattedHours = h % 12 || 12;
    return `${formattedHours}:${minutes} ${ampm}`;
  } catch (e) {
    return timeString;
  }
}

export function generateWhatsAppReservationLink(
  whatsappNumber: string,
  restaurantName: string,
  name: string,
  guestCount: number,
  date: string,
  time: string
): string {
  const cleanPhone = whatsappNumber.replace(/[^0-9]/g, '');
  const message = `Hi ${restaurantName}, I'd like to reserve a table for ${guestCount} people on ${date} at ${formatTime(time)}. Name: ${name}`;
  return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`;
}

export function generateWhatsAppOrderLink(
  whatsappNumber: string,
  restaurantName: string,
  itemName: string
): string {
  const cleanPhone = whatsappNumber.replace(/[^0-9]/g, '');
  const message = `Hi ${restaurantName}, I'd like to order or ask about: ${itemName}`;
  return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`;
}
