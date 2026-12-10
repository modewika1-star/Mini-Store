'use client';

import RouteError from '@/components/RouteError';

export default function ProductsError({ reset }) {
  return (
    <RouteError
      eyebrow="THE COLLECTION IS TAKING A BREAK"
      title={<>The good finds are <em>just out of reach.</em></>}
      description="We could not load the product catalogue. Check your connection and give it another try."
      backHref="/"
      backLabel="Back to home"
      reset={reset}
    />
  );
}
