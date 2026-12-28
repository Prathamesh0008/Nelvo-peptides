import { products } from '@/data/products';

export const maxQuantity = 99;
export type Item = { id: string; size: string; quantity: number };
export type Line = Item & { name: string; price: number };
export type Summary = { lines: Line[]; count: number; total: number };

const currency = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' });
export const money = (paise: number) => currency.format(paise / 100);

export function quote(items: unknown): Summary | null {
  if (!Array.isArray(items) || !items.length || items.length > products.reduce((n,p) => n + p.sizes.length, 0)) return null;
  const lines: Line[] = [];
  let count = 0, total = 0;
  for (const item of items) {
    const { id, size, quantity } = item ?? {};
    const product = products.find(p => p.id === id);
    if (!product || !product.sizes.includes(size) || !Number.isInteger(quantity)
      || quantity < 1 || quantity > maxQuantity || lines.some(l => l.id === id && l.size === size)) return null;
    const price = product.demoPrices[size];
    if (!Number.isSafeInteger(price) || price <= 0) return null;
    lines.push({ id, name: product.name, size, quantity, price });
    count += quantity;
    total += price * quantity;
  }
  return { lines, count, total };
}

export const fields = [
  ['name', 'Full name', 'name', 100],
  ['email', 'Email address', 'email', 254],
  ['phone', 'Phone number', 'tel', 20],
  ['address', 'Street address and building', 'address-line1', 180],
  ['city', 'City', 'address-level2', 80],
  ['state', 'State or union territory', 'address-level1', 80],
  ['pin', 'PIN code', 'postal-code', 6],
] as const;

type Field = typeof fields[number][0];
export type Customer = Record<Field, string>;
export type Errors = Partial<Record<Field | 'confirmed', string>>;

export function validateCustomer(input: unknown, confirmed: unknown) {
  const data = input && typeof input === 'object' ? input as Record<string, unknown> : {};
  const customer = {} as Customer;
  const errors: Errors = {};
  for (const [key, label, , limit] of fields) {
    const raw = data[key];
    const value = typeof raw === 'string' ? raw.trim() : '';
    customer[key] = value;
    if (!value) errors[key] = label + ' is required.';
    else if (value.length > limit || /[\x00-\x1f\x7f]/.test(value)) errors[key] = 'Check this field (maximum ' + limit + ' characters).';
    else if (key === 'email' && !/^[^\s@,;<>]+@[^\s@,;<>]+\.[^\s@,;<>]+$/.test(value)) errors.email = 'Enter a valid email address.';
    else if (key === 'phone' && !/^(?:\+?91|0)?[6-9]\d{9}$/.test(value.replace(/[ -]/g, ''))) errors.phone = 'Enter a 10-digit Indian mobile number, optionally with +91.';
    else if (key === 'pin' && !/^[1-9]\d{5}$/.test(value)) errors.pin = 'Enter a six-digit Indian PIN code.';
    else if (['name','city','state'].includes(key) && !/\p{L}/u.test(value)) errors[key] = 'Include letters in this field.';
  }
  if (confirmed !== true) errors.confirmed = 'Confirm your age and research use to continue.';
  return { customer, errors };
}
