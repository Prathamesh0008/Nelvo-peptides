'use client';

import { useEffect, useState } from 'react';
import { readBasket } from './store';

export function useCart() {
  const [cart, setCart] = useState<ReturnType<typeof readBasket>>();
  useEffect(() => {
    const sync = () => setCart(readBasket());
    sync();
    window.addEventListener('cartchange', sync);
    window.addEventListener('storage', sync);
    window.addEventListener('pageshow', sync);
    return () => {
      window.removeEventListener('cartchange', sync);
      window.removeEventListener('storage', sync);
      window.removeEventListener('pageshow', sync);
    };
  }, []);
  return cart;
}
