import Link from 'next/link';
import { ArrowLeft, Search } from 'lucide-react';

export default function ProductNotFound() {
  return (
    <main className="message-page page-shell">
      <div className="message-page__icon"><Search size={25} strokeWidth={1.5} /></div>
      <p className="eyebrow">NOT IN THIS LITTLE STORE</p>
      <h1>We couldn't find that <em>one.</em></h1>
      <p>The product may have moved, or the link may not be quite right.</p>
      <Link className="button button--dark" href="/products"><ArrowLeft size={16} /> Back to the shop</Link>
    </main>
  );
}
