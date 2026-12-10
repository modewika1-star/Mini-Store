import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default function NotFound() {
  return (
    <main className="message-page page-shell">
      <div className="message-page__number">404</div>
      <p className="eyebrow">A LITTLE DETOUR</p>
      <h1>This page took a <em>wrong turn.</em></h1>
      <p>Let's get you back to the good finds.</p>
      <Link className="button button--dark" href="/"><ArrowLeft size={16} /> Back to home</Link>
    </main>
  );
}
