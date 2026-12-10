import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="page-shell">
        <div className="footer-top">
          <div>
            <Link className="brand brand--footer" href="/">
              <span className="brand__mark" aria-hidden="true">m.</span>
              <span className="brand__name">mini<span>store</span></span>
            </Link>
            <p className="footer-note">Good finds. Good days. Everyday.</p>
          </div>
          <div className="footer-links">
            <Link href="/products">Shop all</Link>
            <Link href="/about">Our story</Link>
            <a href="https://fakestoreapi.com/" target="_blank" rel="noreferrer">
              Store API <ArrowUpRight size={13} aria-hidden="true" />
            </a>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Mini Store. All rights reserved.</span>
          <span>Made for everyday moments.</span>
        </div>
      </div>
    </footer>
  );
}
