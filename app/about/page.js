import Link from 'next/link';
import { ArrowUpRight, Heart, Leaf, PackageCheck } from 'lucide-react';

export const metadata = { title: 'Our story' };

export default function AboutPage() {
  return (
    <main className="about-page">
      <section className="about-hero page-shell">
        <div className="about-hero__copy">
          <p className="eyebrow">A NOTE FROM OUR LITTLE CORNER</p>
          <h1>Small things.<br /><em>Good feelings.</em></h1>
          <p className="about-hero__lead">Mini Store is about the everyday things that make life feel a bit more considered, a bit more useful, and a lot more you.</p>
          <Link className="button button--dark" href="/products">Find your next favourite <ArrowUpRight size={17} /></Link>
        </div>
        <div className="about-hero__image">
          <img src="/about-studio.svg" alt="Illustration of a thoughtfully arranged everyday objects collection" />
          <span className="about-hero__image-caption">A PLACE FOR THE GOOD STUFF / EST. 2026</span>
        </div>
      </section>

      <section className="about-note page-shell">
        <div className="about-note__side"><span>01</span><p>THE IDEA</p></div>
        <div className="about-note__main">
          <h2>It starts with the little things.</h2>
          <p>Not every good day needs a big occasion. Sometimes it is a detail on your desk, something you use without thinking, or a small find that makes you smile. We bring a mix of everyday categories together in one simple place, so the next good find is never far away.</p>
        </div>
      </section>

      <section className="about-values">
        <div className="page-shell">
          <p className="eyebrow">WHAT WE LIKE TO KEEP CLOSE</p>
          <div className="about-values__grid">
            <article><span><Heart size={21} strokeWidth={1.5} /></span><h3>Thoughtful finds</h3><p>A collection made to be explored, with a little something for different tastes and routines.</p></article>
            <article><span><Leaf size={21} strokeWidth={1.5} /></span><h3>Everyday simplicity</h3><p>Clear pages, straightforward details, and a calm way to find what you came for.</p></article>
            <article><span><PackageCheck size={21} strokeWidth={1.5} /></span><h3>Useful by design</h3><p>Products are easy to browse, compare, and revisit when a detail catches your eye.</p></article>
          </div>
        </div>
      </section>
    </main>
  );
}
