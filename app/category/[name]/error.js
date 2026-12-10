'use client';

import RouteError from '@/components/RouteError';

export default function CategoryError({ reset }) {
  return (
    <RouteError
      eyebrow="THIS CATEGORY IS TAKING A BREATHER"
      title={<>The collection will be <em>back shortly.</em></>}
      description="We could not load this category. Try again, or browse the complete collection instead."
      backHref="/products"
      backLabel="All products"
      reset={reset}
    />
  );
}
