import Link from 'next/link';

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="site-footer__inner page-shell">
        <Link
          className="footer-credit"
          href="https://7ijazi.vercel.app/"
          target="_blank"
          rel="noopener noreferrer"
        >
          Created by 7ijazi
        </Link>
        <div className="footer-center">
          <p className="footer-copy">© 2026 Mini Store — built with Next.js</p>
          <nav className="footer-nav" aria-label="Footer navigation">
            <Link href="/">Home</Link>
            <Link href="/products">Products</Link>
            <Link href="/about">About</Link>
          </nav>
        </div>
        <span className="footer-made">Made in 2026</span>
      </div>
    </footer>
  );
}
