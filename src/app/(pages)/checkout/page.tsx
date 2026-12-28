'use client';

import Link from 'next/link';
import { useRef, useState, type FormEvent } from 'react';
import { EmptyCart, OrderSummary } from '@/components/OrderSummary';
import { fields, validateCustomer, type Errors } from '@/lib/checkout';
import { readBasket, writeCart } from '@/lib/store';
import { useCart } from '@/lib/use-cart';

export default function CheckoutPage() {
  const cart = useCart();
  const lock = useRef(false);
  const [pending, setPending] = useState(false);
  const [errors, setErrors] = useState<Errors>({});
  const [error, setError] = useState('');
  const [reference, setReference] = useState('');

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (lock.current || !cart?.summary) return;
    const form = event.currentTarget;
    const data = new FormData(form);
    const confirmed = data.has('confirmed');
    const result = validateCustomer(Object.fromEntries(data), confirmed);
    setErrors(result.errors);
    setError('');
    if (Object.keys(result.errors).length) {
      const first = form.elements.namedItem(Object.keys(result.errors)[0]);
      if (first instanceof HTMLInputElement) first.focus();
      return;
    }
    if (readBasket().key !== cart.key) {
      setError('Your cart changed. Review the latest items before submitting.');
      return;
    }
    lock.current = true;
    setPending(true);
    try {
      const items = cart.summary.lines.map(({id, size, quantity}) => ({id, size, quantity}));
      const response = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ key: cart.key, items, customer: result.customer, confirmed }),
      });
      const body = await response.json();
      if (!response.ok || !body.reference) {
        setErrors(body.errors ?? {});
        setError(body.error ?? 'Order not confirmed. Please retry.');
        return;
      }
      setReference(body.reference);
      // Leave a newer cart intact if it changed in a different tab.
      if (readBasket().key === cart.key) writeCart([]);
      window.location.replace('/checkout/confirmation');
    } catch {
      setError('Could not confirm the order. Check your connection and retry with the same details.');
    } finally {
      setPending(false);
      lock.current = false;
    }
  }

  return <section className="section-shell">
    <span className="eyebrow">Guest checkout · Sandbox</span>
    <h1>Demo checkout</h1>
    <p>Use test details only. No payment or shipment will be made.</p>
    {reference ? <Link href="/checkout/confirmation">View demo order {reference}</Link>
      : !cart ? <p>Loading cart…</p> : !cart.summary ? <EmptyCart/> :
      <form className="cart-page" onSubmit={submit} noValidate>
        <div className="contact-form">
          <h2>Contact details</h2>
          {fields.map(([key,label,autocomplete,maxLength]) => (
            <div key={key} className={['name','address','pin'].includes(key) ? 'wide' : ''}>
              {key === 'address' && <h2>Shipping and billing address · India</h2>}
              <label>{label}
                <input name={key} required maxLength={maxLength} disabled={pending}
                  type={key === 'email' ? 'email' : key === 'phone' ? 'tel' : 'text'}
                  inputMode={key === 'pin' ? 'numeric' : undefined}
                  autoComplete={autocomplete} aria-invalid={!!errors[key]}
                  aria-describedby={errors[key] ? key + '-error' : undefined}/>
              </label>
              {errors[key] && <small id={key + '-error'} role="alert">{errors[key]}</small>}
            </div>
          ))}
          <label className="wide confirm">
            <input type="checkbox" name="confirmed" required disabled={pending} aria-invalid={!!errors.confirmed}/>
            I am 21 or older and confirm laboratory research use only. Not for human or animal consumption.
          </label>
          {errors.confirmed && <small className="wide" role="alert">{errors.confirmed}</small>}
        </div>
        <OrderSummary summary={cart.summary}>
          <Link className="text-link" href="/cart">Edit cart</Link>
          {error && <div role="alert">{error}</div>}
          <button className="button button-primary" type="submit" disabled={pending}>
            {pending ? 'Recording demo order…' : 'Place demo order'}
          </button>
        </OrderSummary>
      </form>}
    <style jsx>{`
      h1 { font: 500 clamp(34px, 5vw, 56px)/1.15 var(--font-head); margin: 12px 0; }
      h2 { font: 500 19px var(--font-head); margin: 6px 0 10px; }
      p { color: var(--soft); margin-bottom: 28px; }
      .contact-form { display: grid; grid-template-columns: repeat(2,minmax(0,1fr)); min-width: 0; }
      .wide, h2 { grid-column: 1/-1; }
      .contact-form label { font-size: 13px; }
      .contact-form input { font-size: 16px; scroll-margin-top: 110px; }
      .contact-form .confirm { flex-direction: row; align-items: flex-start; gap: 10px; }
      .confirm input { width: auto; flex: none; margin-top: 4px; }
      input[aria-invalid=true] { border-color: #ffabab; }
      [role=alert] { color: #ffbaba; font-size: 13px; }
      button:disabled { opacity: .65; cursor: wait; }
      @media(max-width: 850px) { .cart-page, .contact-form { grid-template-columns: 1fr; } }
    `}</style>
  </section>;
}
