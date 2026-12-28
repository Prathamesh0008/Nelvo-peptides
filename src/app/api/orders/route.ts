import { NextResponse } from 'next/server';
import { quote, validateCustomer } from '@/lib/checkout';
import { createOrder, validKey } from '@/lib/server/orders';

export const runtime = 'nodejs';

export async function POST(request: Request) {
  const fail = (error: string, status = 400) => NextResponse.json({ error }, { status });
  if (request.headers.get('sec-fetch-site') === 'cross-site') return fail('Invalid request origin.', 403);
  if (request.headers.get('content-type')?.split(';')[0].trim() !== 'application/json') {
    return fail('Expected JSON.', 415);
  }
  const limit = 16384;
  if (Number(request.headers.get('content-length')) > limit) return fail('Order too large.', 413);
  let body;
  try {
    const reader = request.body?.getReader();
    if (!reader) return fail('Missing order.');
    const buffer = new Uint8Array(limit);
    let length = 0;
    while (true) {
      const chunk = await reader.read();
      if (chunk.done) break;
      length += chunk.value.length;
      if (length > limit) return fail('Order too large.', 413);
      buffer.set(chunk.value, length - chunk.value.length);
    }
    body = JSON.parse(new TextDecoder().decode(buffer.subarray(0, length)));
  } catch { return fail('Invalid order data.'); }
  if (!validKey(body?.key)) return fail('Invalid cart. Please refresh your cart.');
  const summary = quote(body.items);
  if (!summary) return fail('Your cart is empty or contains invalid items. Review your cart.');
  const { customer, errors } = validateCustomer(body.customer, body.confirmed);
  if (Object.keys(errors).length) {
    return NextResponse.json({ errors, error: 'Check the highlighted fields.' }, { status: 422 });
  }
  try {
    const order = await createOrder(body.key, customer, summary);
    if (!order) return fail('This cart was submitted with different details. Review your cart before trying again.', 409);
    const response = NextResponse.json({ reference: order.reference, summary: order.summary, payment: order.payment });
    response.cookies.set('sp-receipt', body.key, {
      path: '/checkout/confirmation', httpOnly: true, sameSite: 'lax',
      secure: new URL(request.url).protocol === 'https:', maxAge: 86400,
    });
    return response;
  } catch {
    return fail('Could not confirm the order. Retry with the same details.', 503);
  }
}
