import type { Product } from '@/data/products';
import { maxQuantity, quote, type Item } from './checkout';

const CART_KEY = 'Nelvo-peptides-cart-v1';
const WISH_KEY = 'Nelvo-peptides-wishlist-v1';

export function readBasket() {
  const empty = { key: '', summary: null };
  if (typeof window === 'undefined') return empty;
  try {
    const raw = JSON.parse(localStorage.getItem(CART_KEY) || '[]');
    const summary = quote(Array.isArray(raw) ? raw : raw.items);
    if (!summary) return empty;
    // Upgrade earlier carts once so reloads and concurrent tabs share a submission key.
    if (Array.isArray(raw) || typeof raw.key !== 'string') {
      return { key: save(summary.lines), summary };
    }
    return { key: raw.key as string, summary };
  } catch { return empty; }
}

function save(lines: Item[]) {
  const key = crypto.randomUUID();
  const items = lines.map(({id, size, quantity}) => ({id, size, quantity}));
  localStorage.setItem(CART_KEY, JSON.stringify({ key, items }));
  return key;
}

export function readCart() { return readBasket().summary?.lines ?? []; }

export function writeCart(lines: Item[]) {
  if (lines.length) save(lines);
  else localStorage.removeItem(CART_KEY);
  window.dispatchEvent(new Event('cartchange'));
}

export function addToCart(product: Product, size: string) {
  const items: Item[] = readCart();
  const found = items.find(line => line.id === product.id && line.size === size);
  if (found && found.quantity >= maxQuantity) return false;
  if (found) found.quantity++;
  else items.push({ id: product.id, size, quantity: 1 });
  writeCart(items);
  return true;
}

export function readWishlist(): string[] {
  if (typeof window === 'undefined') return [];
  try { return JSON.parse(localStorage.getItem(WISH_KEY) || '[]') as string[]; } catch { return []; }
}
export function toggleWishlist(id: string): string[] {
  const current = readWishlist();
  const next = current.includes(id) ? current.filter((item) => item !== id) : [...current, id];
  localStorage.setItem(WISH_KEY, JSON.stringify(next));
  window.dispatchEvent(new Event('wishlistchange'));
  return next;
}
