'use client';

import Link from 'next/link';
import { Minus, Plus, Trash2 } from 'lucide-react';
import { OrderSummary, EmptyCart } from '@/components/OrderSummary';
import { maxQuantity, money, type Item } from '@/lib/checkout';
import { readCart, writeCart } from '@/lib/store';
import { useCart } from '@/lib/use-cart';

export default function CartPage() {
  const cart = useCart();

  function change(item: Item, delta: number | 'remove') {
    const lines = readCart().flatMap(line => {
      if (line.id !== item.id || line.size !== item.size) return [line];
      if (delta === 'remove') return [];
      return [{ ...line, quantity: Math.min(maxQuantity, Math.max(1, line.quantity + delta)) }];
    });
    writeCart(lines);
  }

  return <>
    <section className="page-hero">
      <span className="eyebrow">Your selection</span>
      <h1>Research<br/><em>cart.</em></h1>
      <p>Review your selected demo catalogue items.</p>
    </section>
    <section className="section-shell cart-page">
      {!cart ? <p>Loading cart…</p> : !cart.summary ? <EmptyCart/> : <>
        <div className="cart-list">
          {cart.summary.lines.map(line => (
            <article className="cart-row" key={line.id + line.size}>
              <div className="cart-mini-vial"><span>SP</span></div>
              <div className="cart-product">
                <h3>{line.name}</h3>
                <p>Research size: {line.size}</p>
                <p>{money(line.price)} each</p>
                <strong>{money(line.quantity * line.price)}</strong>
              </div>
              <div className="quantity-control" role="group" aria-label={line.name + ' ' + line.size}>
                <button aria-label="Decrease quantity" disabled={line.quantity === 1} onClick={() => change(line,-1)}><Minus size={15}/></button>
                <span aria-live="polite">{line.quantity}</span>
                <button aria-label="Increase quantity" disabled={line.quantity >= maxQuantity} onClick={() => change(line,1)}><Plus size={15}/></button>
              </div>
              <button className="remove-button" aria-label={'Remove ' + line.name + ' ' + line.size} onClick={() => change(line,'remove')}><Trash2 size={17}/></button>
            </article>
          ))}
        </div>
        <OrderSummary summary={cart.summary}>
          <Link className="button button-primary" href="/checkout">Continue to checkout</Link>
        </OrderSummary>
      </>}
    </section>
    <style jsx>{`
      .cart-row { flex-wrap: wrap; }
      .cart-product { min-width: 104px; font-size: 13px; }
      .cart-product p, .quantity-control span { font-size: 12px; }
      button { min-height: 32px; }
      button:disabled { opacity: .35; cursor: default; }
      @media(max-width: 440px) {
        .cart-product { flex-basis: calc(100% - 52px); }
        .remove-button { margin-left: auto; }
      }
    `}</style>
  </>;
}
