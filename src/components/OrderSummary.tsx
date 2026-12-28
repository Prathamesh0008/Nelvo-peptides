import Link from 'next/link';
import { ShoppingBag } from 'lucide-react';
import { money, type Summary } from '@/lib/checkout';

export function EmptyCart() {
  return <div className="empty-state large" style={{ gridColumn: '1 / -1' }}>
    <ShoppingBag size={34}/>
    <h2>Your cart is empty</h2>
    <p>Browse the catalogue to add a demo listing.</p>
    <Link className="button button-primary" href="/products">Explore products</Link>
  </div>;
}

export function OrderSummary({ summary, children }: { summary: Summary; children?: React.ReactNode }) {
  return <aside className="checkout-box" style={{ minWidth: 0 }}>
    <span className="eyebrow">Sandbox · Unpaid</span>
    <h2>Order summary · {summary.count} {summary.count === 1 ? 'item' : 'items'}</h2>
    {summary.lines.map(line => (
      <div key={line.id + line.size} style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: 6, fontSize: 13, marginBlock: 12 }}>
        <span>{line.name} · {line.size} × {line.quantity}</span>
        <span>{money(line.quantity * line.price)}</span>
      </div>
    ))}
    <div style={{ borderTop: '1px solid var(--line)', paddingTop: 12, display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap' }}>
      <strong>Demo total</strong><strong>{money(summary.total)}</strong>
    </div>
    <p style={{ fontSize: 13 }}>Sample prices only. No payment will be taken and nothing will be shipped.</p>
    {children}
    <p className="card-footnote">For laboratory research only. Not for human or animal consumption.</p>
  </aside>;
}
