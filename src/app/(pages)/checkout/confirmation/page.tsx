import Link from 'next/link';
import { cookies } from 'next/headers';
import { findOrder } from '@/lib/server/orders';
import { OrderSummary } from '@/components/OrderSummary';

export default async function ConfirmationPage() {
  const key = (await cookies()).get('sp-receipt')?.value;
  const order = await findOrder(key);
  return <section className="section-shell cart-page">
    <div>
      <span className="eyebrow">Sandbox checkout</span>
      <h1>{order ? 'Demo order recorded' : 'Receipt unavailable'}</h1>
      {order ? <>
        <p>Order reference <strong>{order.reference}</strong></p>
        <p>This order is unpaid. No charge or shipment will be made.</p>
      </> : <p>No recent demo order was found in this browser.</p>}
      <Link className="button button-primary" href="/products">Browse the catalogue</Link>
    </div>
    {order && <OrderSummary summary={order.summary}/>}
  </section>;
}
