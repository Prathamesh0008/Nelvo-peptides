'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import {
  Heart,
  Menu,
  Search,
  ShoppingBag,
  UserRound,
  X,
} from 'lucide-react';
import { readCart } from '@/lib/store';

const links = [
  ['Home', '/'],
  ['Products', '/products'],
  ['Collections', '/collections'],
  ['Blog', '/blog'],
  ['About', '/about'],
  ['Shipping', '/shipping'],
  ['Contact', '/contact'],
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [count, setCount] = useState(0);

  useEffect(() => {
    const update = () => {
      setCount(
        readCart().reduce((sum, item) => sum + item.quantity, 0)
      );
    };

    update();
    window.addEventListener('cartchange', update);

    window.addEventListener('storage', update);
    return () => {
      window.removeEventListener('cartchange', update);
      window.removeEventListener('storage', update);
    };
  }, []);

  return (
    <header className="site-header">
      <div className="header-inner">
        <Link
          className="brand"
          href="/"
          aria-label="Nelvo Peptide home"
        >
          <Image
            className="brand-logo"
            src="/image1.png"
            alt="Nelvo Peptide"
            width={220}
            height={70}
            priority
          />
        </Link>

        <nav
          className={menuOpen ? 'main-nav is-open' : 'main-nav'}
          aria-label="Main navigation"
        >
          {links.map(([label, href]) => (
            <Link
              onClick={() => setMenuOpen(false)}
              key={href}
              href={href}
            >
              {label}
            </Link>
          ))}
        </nav>

        <div className="header-actions">
          <Link
            aria-label="Search products"
            href="/products"
            className="icon-link"
          >
            <Search size={19} />
            <span>Search</span>
          </Link>

          <Link
            aria-label="Wishlist"
            href="/wishlist"
            className="icon-link"
          >
            <Heart size={19} />
          </Link>

          <Link
            aria-label="Account"
            href="/account"
            className="icon-link"
          >
            <UserRound size={18} />
            <span>Sign in</span>
          </Link>

          <Link className="cart-link" href="/cart">
            <ShoppingBag size={17} />
            <span>Cart</span>
            <b>{count}</b>
          </Link>
        </div>

        <button
          className="mobile-menu"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X /> : <Menu />}
        </button>
      </div>

      <style jsx>{`
        .site-header {
          height: 74px;
          background: rgba(8, 11, 20, 0.86);
          backdrop-filter: blur(18px);
          border-bottom: 1px solid rgba(255, 255, 255, 0.055);
          position: sticky;
          top: 0;
          z-index: 20;
        }

        .header-inner {
          height: 100%;
          max-width: 1280px;
          padding: 0 30px;
          margin: auto;
          display: flex;
          align-items: center;
          gap: 48px;
        }

        .brand {
          display: flex;
          align-items: center;
          flex: none;
        }

        .brand-logo {
          display: block;
          width: 180px;
          height: 56px;
          object-fit: contain;
        }

        .main-nav {
          display: flex;
          align-items: center;
          gap: 29px;
          flex: 1;
        }

        .main-nav a {
          color: #aab2c5;
          font-size: 13px;
          transition: color 0.2s;
        }

        .main-nav a:hover,
        .main-nav a:first-child {
          color: #fff;
        }

        .header-actions {
          display: flex;
          align-items: center;
          gap: 22px;
        }

        .icon-link {
          display: flex;
          align-items: center;
          gap: 7px;
          color: #b1b7c6;
          font-size: 12px;
        }

        .icon-link:hover,
        .cart-link:hover {
          color: white;
        }

        .cart-link {
          display: flex;
          align-items: center;
          gap: 8px;
          background: rgba(255, 255, 255, 0.07);
          border: 1px solid rgba(255, 255, 255, 0.08);
          padding: 10px 13px;
          border-radius: 9px;
          font-size: 12px;
        }

        .cart-link b {
          font-weight: 500;
          color: #a6b9ff;
        }

        .mobile-menu {
          display: none;
          background: none;
          border: 0;
        }

        @media (max-width: 1100px) {
          .header-inner {
            gap: 28px;
          }

          .main-nav {
            gap: 18px;
          }

          .header-actions {
            gap: 13px;
          }

          .brand-logo {
            width: 160px;
          }
        }

        @media (max-width: 850px) {
          .header-inner {
            padding: 0 20px;
            gap: 16px;
          }

          .main-nav {
            position: absolute;
            top: 73px;
            left: 0;
            right: 0;
            padding: 16px 22px 23px;
            display: none;
            flex-direction: column;
            align-items: flex-start;
            gap: 0;
            background: #0c1120;
            border-bottom: 1px solid var(--line);
          }

          .main-nav.is-open {
            display: flex;
          }

          .main-nav a {
            width: 100%;
            padding: 10px 0;
            border-bottom: 1px solid rgba(255, 255, 255, 0.05);
          }

          .header-actions {
            margin-left: auto;
          }

          .header-actions .icon-link span {
            display: none;
          }

          .mobile-menu {
            display: grid;
            place-items: center;
            color: #d9e5fb;
            cursor: pointer;
          }
        }

        @media (max-width: 620px) {
          .site-header {
            height: 65px;
          }

          .header-inner {
            padding: 0 15px;
          }

          .header-inner :global(.brand-logo) {
            width: min(145px, 42vw);
            height: 46px;
            object-fit: contain;
          }

          .header-actions {
            gap: 12px;
          }

          .header-actions .icon-link {
            display: none;
          }

          .cart-link {
            padding: 8px 10px;
            font-size: 10px;
          }

          .main-nav {
            top: 64px;
          }
        }
      `}</style>
    </header>
  );
}
