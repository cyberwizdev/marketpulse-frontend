import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatPrice(price: number, currency: string = 'USD'): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency,
  }).format(price);
}

export function formatDate(date: string | Date): string {
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(new Date(date));
}

export function formatDateShort(date: string | Date): string {
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  }).format(new Date(date));
}

export function generateSlug(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_-]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export function calculateDiscount(originalPrice: number, currentPrice: number): number {
  return Math.round(((originalPrice - currentPrice) / originalPrice) * 100);
}

export function generateId(): string {
  return Math.random().toString(36).substring(2) + Date.now().toString(36);
}

export function debounce<T extends (...args: any[]) => any>(
  func: T,
  delay: number
): (...args: Parameters<T>) => void {
  let timeoutId: NodeJS.Timeout;
  return (...args: Parameters<T>) => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => func(...args), delay);
  };
}

export function getStarRating(rating: number): string {
  const fullStars = Math.floor(rating);
  const hasHalfStar = rating % 1 >= 0.5;
  const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);

  return '★'.repeat(fullStars) + 
         (hasHalfStar ? '☆' : '') + 
         '☆'.repeat(emptyStars);
}

export function truncateText(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text;
  return text.substring(0, maxLength) + '...';
}

export function getImageUrl(path: string): string {
  // In a real app, this would handle CDN URLs, optimizations, etc.
  return path.startsWith('http') ? path : `https://images.pexels.com/${path}`;
}

export function validateEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

export function generateTrackingNumber(): string {
  const prefix = 'MP';
  const number = Math.random().toString().substring(2, 12);
  return `${prefix}${number}`;
}

export function getDeliveryEstimate(shippingMethod: string): string {
  const estimates: Record<string, string> = {
    standard: '5-7 business days',
    express: '2-3 business days',
    overnight: '1 business day',
    same_day: 'Same day',
  };
  return estimates[shippingMethod] || '5-7 business days';
}

export function calculateShipping(items: any[], method: string): number {
  const baseCosts: Record<string, number> = {
    standard: 5.99,
    express: 12.99,
    overnight: 24.99,
    same_day: 19.99,
  };
  
  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const baseCost = baseCosts[method] || baseCosts.standard;
  
  // Free shipping over $50 for standard
  if (method === 'standard' && items.reduce((sum, item) => sum + (item.price * item.quantity), 0) > 50) {
    return 0;
  }
  
  return baseCost + (itemCount > 3 ? (itemCount - 3) * 2 : 0);
}

export function calculateTax(subtotal: number, taxRate: number = 0.08): number {
  return subtotal * taxRate;
}