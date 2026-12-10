'use client';

import Link from 'next/link';
import { ArrowLeft, RefreshCw, WifiOff } from 'lucide-react';

export default function RouteError({
  eyebrow = 'A SMALL TECHNICAL HICCUP',
  title = 'This page needs a moment.',
  description = 'We could not load this part of the store. Check your connection and try again.',
  backHref = '/',
  backLabel = 'Back to home',
  reset,
}) {
  return (
    <main className="message-page page-shell" role="alert">
      <div className="message-page__icon"><WifiOff size={25} strokeWidth={1.5} aria-hidden="true" /></div>
      <p className="eyebrow">{eyebrow}</p>
      <h1>{title}</h1>
      <p>{description}</p>
      <div className="message-page__actions">
        <button className="button button--dark" onClick={() => reset()} type="button">
          <RefreshCw size={16} aria-hidden="true" /> Try again
        </button>
        <Link className="text-link" href={backHref}>
          <ArrowLeft size={15} aria-hidden="true" /> {backLabel}
        </Link>
      </div>
    </main>
  );
}
