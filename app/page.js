import Link from 'next/link';
import { ArrowDownRight, ArrowRight, ArrowUpRight, Sparkles } from 'lucide-react';
import ProductGrid from '@/components/ProductGrid';
import SectionHeading from '@/components/SectionHeading';
import { getProducts } from '@/lib/store-api';

export default async function HomePage() {
  let products = [];
  let apiUnavailable = false;

  try {
    products = await getProducts();
  } catch {
    apiUnavailable = true;
  }

  const featuredProducts = products.slice(0, 4);
  const heroProduct = products[4] ?? products[0];

  return (
    <main>
      <section className="hero page-shell">
        <div className="hero__copy">
          <div className="hero__eyebrow"><span className="eyebrow-dot" /> THE EVERYDAY EDITION <span className="hero__eyebrow-index">NO. 001</span></div>
          <h1>A little more joy in the <em>everyday.</em></h1>
          <p className="hero__description">
            Thoughtful finds, useful things, and small details that make the everyday feel a little more yours.
          </p>
          <div className="hero__actions">
            <Link className="button button--dark" href="/products">Explore the collection <ArrowUpRight size={17} aria-hidden="true" /></Link>
            <Link className="text-link" href="/about">Get to know us <ArrowRight size={15} aria-hidden="true" /></Link>
          </div>
          <div className="hero__footnote"><Sparkles size={15} strokeWidth={1.7} /> A good thing is always worth finding.</div>
        </div>

        <div className="hero__art" aria-label="A preview of the Mini Store collection">
          <div className="hero__art-backdrop" />
          <div className="hero__art-stamp">GOOD<br />THINGS<br /><span>INSIDE</span></div>
          <div className="hero__art-card">
            {heroProduct ? (
              <img src={heroProduct.image} alt={heroProduct.title} />
            ) : (
              <div className="hero__art-placeholder"><span>m.</span></div>
            )}
          </div>
          <div className="hero__art-caption">
            <span>THE LITTLE THINGS</span>
            <strong>Made to be kept.</strong>
          </div>
          <span className="hero__art-number">01 / 04</span>
          <ArrowDownRight className="hero__art-arrow" size={33} strokeWidth={1.1} aria-hidden="true" />
        </div>
      </section>

      <section className="benefits page-shell" aria-label="Store highlights">
        <div><span className="benefits__number">01</span><span>Easy to explore</span></div>
        <div><span className="benefits__number">02</span><span>Everyday favourites</span></div>
        <div><span className="benefits__number">03</span><span>Something for everyone</span></div>
      </section>

      <section className="featured-section page-shell">
        <SectionHeading
          eyebrow="A FEW GOOD FINDS"
          title="The latest little favourites."
          description="A hand-picked starting point. There is more where these came from."
          action={<Link className="text-link" href="/products">View all products <ArrowRight size={15} aria-hidden="true" /></Link>}
        />
        {apiUnavailable ? (
          <div className="api-notice"><span className="api-notice__dot" /> We could not reach the product catalogue just now. The rest of the store is still here.</div>
        ) : null}
        <ProductGrid products={featuredProducts} />
      </section>

      <section className="story-strip">
        <div className="page-shell story-strip__inner">
          <p className="eyebrow">A SMALL STORE WITH A BIG SOFT SPOT</p>
          <p className="story-strip__quote">“The best things aren't always the biggest. Sometimes they're just the things you reach for every day.”</p>
          <Link className="text-link text-link--light" href="/about">A little more about us <ArrowUpRight size={15} aria-hidden="true" /></Link>
        </div>
      </section>
    </main>
  );
}
