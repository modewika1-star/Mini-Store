'use client';

import RouteError from '@/components/RouteError';

export default function ProductDetailsError({ reset }) {
  return (
    <RouteError
      eyebrow="A CLOSER LOOK IS NOT AVAILABLE YET"
      title={<>This detail needs <em>another moment.</em></>}
      description="We could not load this product right now. Your place in the shop is still here."
      backHref="/products"
      backLabel="Back to the shop"
      reset={reset}
    />
  );
}
