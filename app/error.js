'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { RefreshCw } from 'lucide-react';

export default function GlobalError({ error, reset }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="message-page page-shell">
      <div className="message-page__number">OOPS</div>
      <p className="eyebrow">A SMALL TECHNICAL HICCUP</p>
      <h1>That didn't go <em>to plan.</em></h1>
      <p>The page could not be loaded right now. Give it another try.</p>
      <button className="button button--dark" onClick={() => reset()} type="button"><RefreshCw size={16} /> Try again</button>
      <Link className="message-page__secondary" href="/">Or head back home</Link>
    </main>
  );
}
