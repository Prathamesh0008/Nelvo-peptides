import 'server-only';
import { createHash, randomUUID } from 'node:crypto';
import { link, mkdir, readFile, unlink, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { money, type Customer, type Summary } from '@/lib/checkout';
import { paymentProvider } from './payment';

const directory = path.join(process.cwd(), '.demo-orders');
export const validKey = (key: unknown): key is string =>
  typeof key === 'string' && /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/.test(key);

function digest(value: string) {
  return createHash('sha256').update(value).digest('hex');
}

type Order = {
  reference: string;
  createdAt: string;
  fingerprint: string;
  summary: Summary;
  payment: Awaited<ReturnType<typeof paymentProvider.verify>>;
};

function filename(key: string) {
  return path.join(directory, digest(key) + '.json');
}

export async function findOrder(key?: string): Promise<Order | null> {
  if (!validKey(key)) return null;
  try {
    return JSON.parse(await readFile(filename(key), 'utf8'));
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === 'ENOENT') return null;
    throw error;
  }
}

export async function createOrder(key: string, customer: Customer, summary: Summary) {
  // Detect conflicting retries without retaining demo addresses or contact details.
  const fingerprint = digest(key + JSON.stringify({ customer, summary }));
  const reference = 'SP-' + randomUUID().slice(0, 13).toUpperCase();
  const payment = await paymentProvider.verify({ reference, amountPaise: summary.total, currency: 'INR' });
  const order: Order = { reference, createdAt: new Date().toISOString(), fingerprint, summary, payment };
  await mkdir(directory, { recursive: true, mode: 0o700 });
  const temporary = path.join(directory, randomUUID() + '.tmp');
  await writeFile(temporary, JSON.stringify(order), { flag: 'wx', mode: 0o600 });
  try {
    // Atomically publish a complete record, even when two requests race.
    await link(temporary, filename(key));
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code !== 'EEXIST') throw error;
    const existing = await findOrder(key);
    return existing?.fingerprint === fingerprint ? existing : null;
  } finally {
    await unlink(temporary).catch(() => {});
  }
  await sendConfirmation(order, customer.email).catch(() => {
    console.warn('Demo confirmation email failed for', reference);
  });
  return order;
}

async function sendConfirmation(order: Order, email: string) {
  const { RESEND_API_KEY, RESEND_FROM, DEMO_EMAIL_TO } = process.env;
  if (!RESEND_API_KEY || !RESEND_FROM || !DEMO_EMAIL_TO || DEMO_EMAIL_TO !== email) return;
  const response = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: 'Bearer ' + RESEND_API_KEY,
      'Content-Type': 'application/json',
      'Idempotency-Key': 'confirmation/' + order.reference,
    },
    signal: AbortSignal.timeout(5000),
    body: JSON.stringify({
      from: RESEND_FROM, to: [DEMO_EMAIL_TO],
      subject: 'Nelvo Peptides demo order ' + order.reference,
      text: [
        'Demo order ' + order.reference + ' is unpaid. No charge or shipment will be made.',
        ...order.summary.lines.map(l => l.name + ' · ' + l.size + ' × ' + l.quantity + ' — ' + money(l.price * l.quantity)),
        'Demo total ' + money(order.summary.total),
        'For laboratory research only. Not for human or animal consumption.',
      ].join('\n'),
    }),
  });
  if (!response.ok) throw new Error('Email rejected');
}
