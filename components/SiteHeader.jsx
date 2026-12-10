import Link from 'next/link';
import { ArrowUpRight, ShoppingBag } from 'lucide-react';

const navigation = [
  { href: '/', label: 'Home' },
  { href: '/products', label: 'Shop all' },
  { href: '/about', label: 'Our story' },
];

export default function SiteHeader() {
  return (
    <header className="site-header">
      <div className="site-header__inner page-shell">
        <Link className="brand" href="/" aria-label="Mini Store home">
          <span className="brand__mark" aria-hidden="true">m.</span>
          <span className="brand__name">mini<span>store</span></span>
        </Link>

        <nav className="main-nav" aria-label="Main navigation">
          {navigation.map((item) => (
            <Link className="main-nav__link" href={item.href} key={item.href}>
              {item.label}
            </Link>
          ))}
        </nav>

        <Link className="header-cta" href="/products">
          <span>Discover the edit</span>
          <ArrowUpRight size={16} strokeWidth={1.8} aria-hidden="true" />
        </Link>
        <Link className="header-bag" href="/products" aria-label="Browse products">
          <ShoppingBag size={19} strokeWidth={1.7} aria-hidden="true" />
        </Link>
      </div>
    </header>
  );
}
