'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { Heart, Menu, Search, ShoppingBag, UserRound, X } from 'lucide-react';
import { readCart } from '@/lib/store';

const links = [
  ['Home', '/'], ['Products', '/products'], ['Collections', '/collections'],
  ['Blog', '/blog'], ['About', '/about'], ['Shipping', '/shipping'], ['Contact', '/contact'],
];

export default function Header() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [count, setCount] = useState(0);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const update = () => setCount(readCart().reduce((sum, item) => sum + item.quantity, 0));
    update();
    window.addEventListener('cartchange', update);
    window.addEventListener('storage', update);
    return () => {
      window.removeEventListener('cartchange', update);
      window.removeEventListener('storage', update);
    };
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className={`site-header ${scrolled || menuOpen ? 'is-scrolled' : ''}`}>
      <div className="header-inner">
        <Link href="/" className="brand" aria-label="Nelvo Peptide home" onClick={closeMenu}>
          <Image src="/image1.png" alt="Nelvo Peptide" className="brand-logo" width={220} height={70} priority />
        </Link>
        <nav id="main-navigation" className={`main-nav ${menuOpen ? 'is-open' : ''}`} aria-label="Main navigation">
          {links.map(([label, href]) => (
            <Link key={href} href={href} onClick={closeMenu} className={pathname === href ? 'active' : ''} aria-current={pathname === href ? 'page' : undefined}>{label}</Link>
          ))}
          <div className="mobile-extra-links">
            <Link href="/products" onClick={closeMenu}><Search size={18} />Search Products</Link>
            <Link href="/wishlist" onClick={closeMenu}><Heart size={18} />Wishlist</Link>
            <Link href="/account" onClick={closeMenu}><UserRound size={18} />Sign in</Link>
          </div>
        </nav>
        <div className="header-actions">
          <Link href="/products" className="icon-link" aria-label="Search products" onClick={closeMenu}><Search size={18} /><span>Search</span></Link>
          <Link href="/wishlist" className="icon-link" aria-label="Wishlist" onClick={closeMenu}><Heart size={18} /></Link>
          <Link href="/account" className="icon-link" aria-label="Account" onClick={closeMenu}><UserRound size={18} /><span>Sign in</span></Link>
          <Link href="/cart" className="cart-link" aria-label={`Cart, ${count} items`} onClick={closeMenu}><ShoppingBag size={17} /><span>Cart</span><b>{count}</b></Link>
        </div>
        <button type="button" className="mobile-menu" aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen} aria-controls="main-navigation" onClick={() => setMenuOpen(prev => !prev)}>{menuOpen ? <X size={24} /> : <Menu size={24} />}</button>
      </div>
      <style jsx>{`
        .site-header {
          position: sticky !important; top: 0; left: 0; right: 0;
          width: 100%; height: 68px; min-height: 68px; z-index: 1000;
          margin: 0; padding: 0; box-sizing: border-box; isolation: isolate;
          background: transparent !important; border-bottom: 1px solid transparent;
          box-shadow: none; backdrop-filter: none; -webkit-backdrop-filter: none;
          transition: border-color .35s ease, backdrop-filter .35s ease, box-shadow .35s ease;
        }
        .site-header::before {
          content: ''; position: absolute; inset: 0; z-index: -1;
          background: linear-gradient(110deg, rgba(22, 89, 233, 0.97), rgba(31,94,234,.95));
          opacity: 0; pointer-events: none; transition: opacity .35s ease;
        }
        .site-header.is-scrolled { backdrop-filter: blur(18px); -webkit-backdrop-filter: blur(18px); border-bottom-color: rgba(255,255,255,.12); box-shadow: 0 5px 25px rgba(0,0,0,.15); }
        .site-header.is-scrolled::before { opacity: 1; }
        .header-inner { position: relative; width: 100%; max-width: 1440px; height: 100%; margin: 0 auto; padding: 0 32px; box-sizing: border-box; display: flex; align-items: center; justify-content: space-between; gap: 28px; }
        .header-inner :global(.brand) { position: static !important; display: flex; align-items: center; justify-content: flex-start; flex: 0 0 auto; width: auto; height: 100%; margin: 0; padding: 0; text-decoration: none; transform: none !important; }
        .header-inner :global(.brand-logo) { position: static !important; display: block; width: 145px !important; height: 46px !important; max-width: 100%; margin: 0; padding: 0; object-fit: contain; object-position: left center; transform: none !important; }
        .main-nav { display: flex; align-items: center; justify-content: center; flex: 1; min-width: 0; gap: clamp(12px, 1.5vw, 26px); }
        .main-nav :global(a) { position: relative; color: rgba(255,255,255,.85); font-size: 13px; font-weight: 500; line-height: 1.5; white-space: nowrap; text-decoration: none; transition: color .25s ease; }
        .main-nav :global(a:hover), .main-nav :global(a.active) { color: #fff; }
        .main-nav :global(a::after) { content: ''; position: absolute; left: 0; bottom: -6px; width: 0; height: 2px; border-radius: 5px; background: #8dc7ff; transition: width .25s ease; }
        .main-nav :global(a:hover::after), .main-nav :global(a.active::after) { width: 100%; }
        .header-actions { display: flex; align-items: center; justify-content: flex-end; gap: 17px; flex-shrink: 0; }
        .header-actions :global(.icon-link) { display: flex; align-items: center; justify-content: center; gap: 6px; color: rgba(255,255,255,.9); font-size: 12px; font-weight: 500; white-space: nowrap; text-decoration: none; transition: color .2s ease, transform .2s ease; }
        .header-actions :global(.icon-link:hover) { color: #fff; transform: translateY(-2px); }
        .header-actions :global(.cart-link) { display: flex; align-items: center; justify-content: center; gap: 7px; padding: 8px 12px; min-height: 38px; box-sizing: border-box; border-radius: 9px; color: #fff; background: rgba(255,255,255,.06); border: 1px solid rgba(255,255,255,.16); font-size: 12px; font-weight: 500; white-space: nowrap; text-decoration: none; transition: background .25s ease, border-color .25s ease; }
        .header-actions :global(.cart-link:hover) { background: rgba(255,255,255,.15); border-color: rgba(255,255,255,.3); }
        .header-actions :global(.cart-link b) { display: grid; place-items: center; min-width: 20px; height: 20px; padding: 0 4px; background: rgba(255,255,255,.18); color: #fff; border-radius: 50px; font-size: 11px; font-weight: 600; }
        .mobile-menu { display: none; align-items: center; justify-content: center; flex-shrink: 0; width: 34px; height: 34px; padding: 4px; background: transparent; border: none; color: #fff; cursor: pointer; }
        .mobile-extra-links { display: none; }
        @media (max-width: 1440px) { .header-inner { padding: 0 28px; gap: 24px; } .main-nav { gap: 20px; } .header-actions { gap: 15px; } }
        @media (max-width: 1280px) { .site-header { height: 64px; min-height: 64px; } .header-inner { padding: 0 22px; gap: 20px; } .header-inner :global(.brand-logo) { width: 135px !important; height: 42px !important; } .main-nav { gap: 15px; } .main-nav :global(a) { font-size: 12px; } .header-actions { gap: 12px; } .header-actions :global(.icon-link span) { display: none; } }
        @media (max-width: 1024px) {
          .header-inner { padding: 0 20px; gap: 16px; }
          .main-nav { position: absolute; top: 100%; left: 0; right: 0; display: none; flex-direction: column; align-items: stretch; justify-content: flex-start; gap: 0; padding: 14px 24px 22px; background: linear-gradient(135deg,#0b1931,#123c94); border-bottom: 1px solid rgba(255,255,255,.12); box-shadow: 0 15px 30px rgba(0,0,0,.2); max-height: calc(100dvh - 64px); overflow-y: auto; }
          .main-nav.is-open { display: flex; animation: menuFade .25s ease; }
          .main-nav :global(a) { display: flex; align-items: center; gap: 10px; width: 100%; padding: 13px 0; font-size: 14px; border-bottom: 1px solid rgba(255,255,255,.08); }
          .main-nav :global(a::after) { display: none; } .header-actions { margin-left: auto; } .mobile-menu { display: flex; }
        }
        @media (max-width: 620px) { .site-header { height: 60px; min-height: 60px; } .header-inner { padding: 0 15px; gap: 12px; } .header-inner :global(.brand-logo) { width: min(125px,36vw) !important; height: 40px !important; } .header-actions { gap: 8px; } .header-actions :global(.icon-link) { display: none; } .header-actions :global(.cart-link) { padding: 7px 9px; gap: 6px; min-height: 34px; font-size: 11px; } .header-actions :global(.cart-link b) { min-width: 18px; height: 18px; font-size: 10px; } .main-nav { max-height: calc(100dvh - 60px); } .mobile-extra-links { display: flex; flex-direction: column; width: 100%; margin-top: 8px; } }
        @keyframes menuFade { from { opacity: 0; transform: translateY(-6px); } to { opacity: 1; transform: translateY(0); } }
        @media (prefers-reduced-motion: reduce) { .site-header, .site-header::before { transition: none; } .main-nav.is-open { animation: none; } }
      `}</style>
    </header>
  );
}