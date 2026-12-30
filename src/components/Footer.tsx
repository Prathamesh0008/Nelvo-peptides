'use client';

import type { FormEvent } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  ChevronUp,
  Facebook,
  Instagram,
  Linkedin,
  Mail,
  Twitter,
  UserRound,
} from 'lucide-react';

// Replace these with your real social profile URLs.
const socialLinks = [
  { label: 'Instagram', href: '#', icon: Instagram },
  { label: 'Facebook', href: '#', icon: Facebook },
  { label: 'Twitter', href: '#', icon: Twitter },
  { label: 'LinkedIn', href: '#', icon: Linkedin },
];

export default function Footer() {
  const handleSubscribe = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    // Connect your newsletter API here.
  };

  const scrollToTop = () => {
    const reduceMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    window.scrollTo({
      top: 0,
      behavior: reduceMotion ? 'auto' : 'smooth',
    });
  };

  return (
    <footer className="site-footer">
      <div className="footer-main">
        {/* Brand Section */}
        <div className="footer-brand-section">
          <Link className="footer-brand" href="/" aria-label="Nelvo Peptide home">
            <Image src="/image1.png" alt="Nelvo Peptide" width={215} height={73} />
          </Link>

          <div className="footer-about">
            <h3>About Us</h3>
            <p>
              Research supply information for qualified laboratory settings.
            </p>
          </div>

          <div className="footer-contact" role="group" aria-label="Contact Us">

            <Link href="/contact">
              <Mail size={17} aria-hidden="true" />
              Contact
            </Link>

            <Link href="/account">
              <UserRound size={17} aria-hidden="true" />
              Account
            </Link>
          </div>
        </div>

        {/* Information Section */}
        <div className="footer-column">
          <h3>Information</h3>
          <Link href="/products">Products</Link>
          <Link href="/collections">Collections</Link>
          <Link href="/quality">Quality protocol</Link>
          <Link href="/blog">Research notes</Link>
        </div>

        {/* Helpful Links Section */}
        <div className="footer-column">
          <h3>Helpful Links</h3>
          <Link href="/shipping">Shipping</Link>
          <Link href="/terms">Terms</Link>
          <Link href="/disclaimer">Disclaimer</Link>
          <Link href="/research-use">Research use</Link>
        </div>

        {/* Subscribe Section */}
        <div className="footer-subscribe">
          <h3>Subscribe for updates</h3>

          <form className="footer-subscribe-form" onSubmit={handleSubscribe}>
            <div className="footer-email-field">
              <Mail size={17} aria-hidden="true" />
              <input
                type="email"
                name="email"
                placeholder="Enter your email"
                aria-label="Email address"
                autoComplete="email"
                required
              />
            </div>

            <button type="submit">Subscribe</button>
          </form>
        </div>
      </div>

      {/* Footer Bottom */}
      <div className="footer-bottom">
        <div className="footer-socials">
          {socialLinks.map(({ label, href, icon: Icon }) => (
            <a key={label} href={href} aria-label={label}>
              <Icon size={18} aria-hidden="true" />
            </a>
          ))}
        </div>

        <div className="footer-legal">
          <span>© {new Date().getFullYear()} Nelvo Peptides</span>
          <span>
            Laboratory research only · Not for human or animal consumption
          </span>
        </div>

        <button
          type="button"
          className="footer-top-btn"
          onClick={scrollToTop}
          aria-label="Back to top"
        >
          <ChevronUp size={20} aria-hidden="true" />
        </button>
      </div>

      <style>{`
        .site-footer {
          width: 100%;
          box-sizing: border-box;
          border-top: 1px solid rgba(255, 255, 255, 0.08);
          background: #080b13;
          padding: 32px max(calc((100% - 1134px) / 2), 28px) 16px;
        }

        .site-footer *,
        .site-footer *::before,
        .site-footer *::after {
          box-sizing: border-box;
        }

        .site-footer .footer-main {
          display: grid;
          grid-template-columns: 1.45fr 0.9fr 1fr 1.25fr;
          gap: clamp(24px, 4vw, 48px);
          align-items: start;
          padding-bottom: 24px;
        }

        /* Brand */

        .site-footer .footer-brand {
          display: block;
          width: 166px;
          height: 52px;
          overflow: hidden;
        }

        /* Align the visible logo by excluding the PNG's transparent padding. */
        .site-footer .footer-brand img {
          display: block;
          max-width: none;
          transform: translate(-31px, -11px);
        }

        .site-footer .footer-about {
          margin-top: 10px;
        }

        .site-footer .footer-about h3,
        .site-footer .footer-column h3,
        .site-footer .footer-subscribe h3 {
          font-family: var(--font-head);
          font-size: 16px;
          font-weight: 600;
          line-height: 1.4;
          color: #c4a5ff;
          margin: 0 0 4px;
        }

        .site-footer .footer-about p {
          max-width: 295px;
          font-size: 14px;
          font-weight: 400;
          line-height: 1.5;
          color: #9ba6ba;
          margin: 0;
        }

        .site-footer .footer-contact {
          display: flex;
          flex-wrap: wrap;
          gap: 6px 20px;
          margin-top: 12px;
        }

        .site-footer .footer-contact a {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          font-size: 14px;
          font-weight: 400;
          line-height: 1.6;
          color: #a0aabd;
          text-decoration: none;
          transition: color 0.25s ease;
        }

        .site-footer .footer-contact a svg {
          color: #c4a5ff;
          flex-shrink: 0;
        }

        .site-footer .footer-contact a:hover {
          color: #c4a5ff;
        }

        /* Footer Columns */

        .site-footer .footer-column,
        .site-footer .footer-subscribe {
          padding-top: 2px;
        }

        .site-footer .footer-column {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          gap: 8px;
        }

        .site-footer .footer-column h3 {
          margin-bottom: 5px;
        }

        .site-footer .footer-column a {
          display: inline-block;
          font-size: 15px;
          font-weight: 400;
          line-height: 1.6;
          color: #a0aabd;
          text-decoration: none;
          transition:
            color 0.25s ease,
            transform 0.25s ease;
        }

        .site-footer .footer-column a:hover {
          color: #c4a5ff;
          transform: translateX(4px);
        }

        /* Subscribe */

        .site-footer .footer-subscribe h3 {
          color: #f4f4f8;
          margin-bottom: 13px;
        }

        .site-footer .footer-subscribe-form {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          gap: 12px;
          margin-top: 0;
        }

        .site-footer .footer-email-field {
          position: relative;
          width: 100%;
        }

        .site-footer .footer-email-field svg {
          position: absolute;
          left: 14px;
          top: 50%;
          transform: translateY(-50%);
          color: #c4a5ff;
          pointer-events: none;
        }

        .site-footer .footer-email-field input {
          width: 100%;
          height: 44px;
          padding: 0 14px 0 42px;
          border: 1px solid rgba(255, 255, 255, 0.12);
          border-radius: 6px;
          background: rgba(255, 255, 255, 0.04);
          color: #f4f4f8;
          font: inherit;
          font-size: 14px;
          outline: none;
          transition:
            border-color 0.25s ease,
            box-shadow 0.25s ease;
        }

        .site-footer .footer-email-field input::placeholder {
          color: #8995aa;
          opacity: 1;
        }

        .site-footer .footer-email-field input:focus {
          border-color: #c4a5ff;
          box-shadow: 0 0 0 3px rgba(196, 165, 255, 0.14);
        }

        .site-footer .footer-subscribe-form button {
          width: 100%;
          height: 40px;
          padding: 0 22px;
          border: 0;
          border-radius: 6px;
          background: #c4a5ff;
          color: #080b13;
          font-family: var(--font-head);
          font-size: 14px;
          font-weight: 600;
          letter-spacing: 0.02em;
          cursor: pointer;
          transition:
            background-color 0.25s ease,
            transform 0.25s ease;
        }

        .site-footer .footer-subscribe-form button:hover {
          background: #f4f4f8;
          transform: translateY(-1px);
        }

        .site-footer .footer-subscribe-form button:active {
          transform: none;
        }

        /* Back To Top */

        .site-footer .footer-top-btn {
          width: 40px;
          height: 40px;
          display: grid;
          place-items: center;
          border: 0;
          border-radius: 6px;
          background: #c4a5ff;
          color: #080b13;
          cursor: pointer;
          transition:
            background-color 0.25s ease,
            transform 0.25s ease;
        }

        .site-footer .footer-top-btn:hover {
          background: #f4f4f8;
          transform: translateY(-2px);
        }

        /* Footer Bottom */

        .site-footer .footer-bottom {
          border-top: 1px solid rgba(255, 255, 255, 0.09);
          padding-top: 16px;
          display: grid;
          grid-template-columns: auto 1fr auto;
          align-items: center;
          gap: 20px;
          color: #8995aa;
          font-size: 13px;
          line-height: 1.5;
        }

        .site-footer .footer-socials {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 12px;
        }

        .site-footer .footer-socials a {
          width: 36px;
          height: 36px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          border-radius: 999px;
          background: #c4a5ff;
          color: #080b13;
          text-decoration: none;
          transition:
            background-color 0.25s ease,
            transform 0.25s ease;
        }

        .site-footer .footer-socials a:hover {
          background: #f4f4f8;
          transform: translateY(-2px);
        }

        .site-footer .footer-legal {
          display: flex;
          flex-direction: column;
          align-items: flex-end;
          gap: 2px;
          justify-self: end;
          text-align: right;
        }

        /* Focus Styles */

        .site-footer a:focus-visible,
        .site-footer button:focus-visible {
          outline: 2px solid #c4a5ff;
          outline-offset: 4px;
          border-radius: 2px;
        }

        .site-footer .footer-subscribe-form button:focus-visible,
        .site-footer .footer-top-btn:focus-visible,
        .site-footer .footer-socials a:focus-visible {
          outline-color: #f4f4f8;
          border-radius: 6px;
        }

        .site-footer .footer-socials a:focus-visible {
          border-radius: 999px;
        }

        @media (max-width: 900px) {
          .site-footer {
            padding: 26px 24px 16px;
          }

          .site-footer .footer-main {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 24px;
          }

          .site-footer .footer-subscribe {
            grid-area: 1 / 2;
          }

          .site-footer .footer-bottom {
            gap: 16px;
            font-size: 12px;
          }
        }

        @media (max-width: 620px) {
          .site-footer {
            padding: 24px 18px 16px;
          }

          .site-footer .footer-main {
            gap: 20px 12px;
            padding-bottom: 20px;
          }

          .site-footer .footer-brand-section,
          .site-footer .footer-subscribe {
            grid-area: auto / 1 / auto / -1;
          }

          .site-footer .footer-about p {
            max-width: none;
          }

          .site-footer .footer-column a {
            font-size: 14px;
          }

          .site-footer .footer-email-field input {
            font-size: 16px;
          }

          .site-footer .footer-bottom {
            grid-template-columns: 1fr auto;
            gap: 12px;
          }

          .site-footer .footer-socials {
            justify-content: flex-start;
          }

          .site-footer .footer-legal {
            grid-area: 2 / 1 / auto / -1;
            align-items: flex-start;
            justify-self: start;
            text-align: left;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .site-footer .footer-column a,
          .site-footer .footer-contact a,
          .site-footer .footer-socials a,
          .site-footer .footer-subscribe-form button,
          .site-footer .footer-top-btn,
          .site-footer .footer-email-field input {
            transition: none;
          }

          .site-footer .footer-column a:hover,
          .site-footer .footer-socials a:hover,
          .site-footer .footer-subscribe-form button:hover,
          .site-footer .footer-top-btn:hover {
            transform: none;
          }
        }
      `}</style>
    </footer>
  );
}