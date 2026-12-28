
import Link from 'next/link';
import { Dna } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-grid">

        {/* Brand Section */}
        <div className="footer-brand-section">
          <Link className="brand footer-brand" href="/">
            <span className="brand-mark">
              <Dna size={34} />
            </span>

            <span>
              Nelvo
              <strong>PEPTIDES</strong>
            </span>
          </Link>

          <p>
            Research supply information for qualified
            laboratory settings.
          </p>
        </div>

        {/* Explore Section */}
        <div className="footer-column">
          <h3>Explore</h3>
          <Link href="/products">Products</Link>
          <Link href="/collections">Collections</Link>
          <Link href="/quality">Quality protocol</Link>
          <Link href="/blog">Research notes</Link>
        </div>

        {/* Support Section */}
        <div className="footer-column">
          <h3>Support</h3>
          <Link href="/shipping">Shipping</Link>
          <Link href="/contact">Contact</Link>
          <Link href="/account">Account</Link>
        </div>

        {/* Policies Section */}
        <div className="footer-column">
          <h3>Policies</h3>
          <Link href="/terms">Terms</Link>
          <Link href="/disclaimer">Disclaimer</Link>
          <Link href="/research-use">Research use</Link>
        </div>

      </div>

      {/* Footer Bottom */}
      <div className="footer-bottom">
        <span>
          © {new Date().getFullYear()} Nelvo Peptides
        </span>

        <span>
          Laboratory research only · Not for human or animal consumption
        </span>
      </div>

      <style>{`
        .site-footer {
          width: 100%;
          box-sizing: border-box;
          border-top: 1px solid rgba(255, 255, 255, 0.08);
          background: #080b13;
          padding: 55px max(calc((100vw - 1134px) / 2), 28px) 24px;
        }

        .site-footer .footer-grid {
          display: grid;
          grid-template-columns: 1.8fr 1fr 1fr 1fr;
          gap: 45px;
          padding-bottom: 40px;
        }

        /* Brand */

        .site-footer .footer-brand {
          display: inline-flex;
          align-items: center;
          gap: 15px;
          color: #c4a5ff;
          font-family: var(--font-head);
          font-size: 15px;
          font-weight: 600;
          line-height: 1.3;
          letter-spacing: 0.22em;
          text-decoration: none;
        }

        .site-footer .footer-brand strong {
          display: block;
          font-weight: 600;
        }

        .site-footer .brand-mark {
          width: 52px;
          height: 52px;
          padding-right: 13px;
          border-right: 1px solid rgba(193, 160, 255, 0.45);
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .site-footer .footer-brand-section p {
          max-width: 290px;
          font-size: 14px;
          font-weight: 400;
          line-height: 1.8;
          color: #9ba6ba;
          margin: 20px 0 0;
        }

        /* Footer Columns */

        .site-footer .footer-column {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          gap: 12px;
        }

        .site-footer .footer-column h3 {
          font-family: var(--font-head);
          font-size: 18px;
          font-weight: 600;
          color: #f4f4f8;
          line-height: 1.4;
          margin: 0 0 8px;
        }

        .site-footer .footer-column a {
          display: inline-block;
          font-size: 16px;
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

        .site-footer .footer-column a:focus-visible {
          outline: 2px solid #c4a5ff;
          outline-offset: 4px;
          border-radius: 2px;
        }

        /* Footer Bottom */

        .site-footer .footer-bottom {
          border-top: 1px solid rgba(255, 255, 255, 0.09);
          padding-top: 22px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 20px;
          color: #8995aa;
          font-size: 13px;
          line-height: 1.7;
        }

        /* Tablet Responsive */

        @media (max-width: 900px) {
          .site-footer {
            padding: 45px 30px 24px;
          }

          .site-footer .footer-grid {
            grid-template-columns: repeat(3, minmax(0, 1fr));
            gap: 35px;
          }

          .site-footer .footer-brand-section {
            grid-column: 1 / -1;
          }

          .site-footer .footer-bottom {
            flex-wrap: wrap;
          }
        }

        /* Mobile Responsive */

        @media (max-width: 620px) {
          .site-footer {
            padding: 35px 22px 22px;
          }

          .site-footer .footer-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 30px 20px;
            padding-bottom: 30px;
          }

          .site-footer .footer-brand-section {
            grid-column: 1 / -1;
          }

          .site-footer .footer-column h3 {
            font-size: 17px;
          }

          .site-footer .footer-column a {
            font-size: 15px;
          }

          .site-footer .footer-brand {
            font-size: 14px;
          }

          .site-footer .brand-mark {
            width: 44px;
            height: 44px;
          }

          .site-footer .brand-mark svg {
            width: 30px;
            height: 30px;
          }

          .site-footer .footer-bottom {
            flex-direction: column;
            align-items: flex-start;
            gap: 10px;
            font-size: 12px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .site-footer .footer-column a {
            transition: none;
          }

          .site-footer .footer-column a:hover {
            transform: none;
          }
        }
      `}</style>
    </footer>
  );
}
