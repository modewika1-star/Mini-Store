import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import ProductGrid from '@/components/ProductGrid';
import SectionHeading from '@/components/SectionHeading';
import { getCategories, getProducts } from '@/lib/store-api';
import { slugifyCategory } from '@/lib/store-utils';

export const metadata = { title: 'Shop all products' };

export default async function ProductsPage() {
  const [products, categories] = await Promise.all([getProducts(), getCategories()]);

  return (
    <main className="inner-page page-shell">
      <div className="page-intro page-intro--shop">
        <p className="eyebrow">THE FULL COLLECTION</p>
        <h1>Good things, <em>all in one place.</em></h1>
        <p>Take your time. Find something useful, something lovely, or something you didn't know you needed.</p>
      </div>

      <div className="catalog-toolbar">
        <div className="catalog-toolbar__count"><strong>{products.length}</strong> little finds</div>
        <div className="category-pills" aria-label="Browse by category">
          <span className="category-pills__label">EXPLORE:</span>
          {categories.map((category) => (
            <Link href={`/category/${slugifyCategory(category)}`} key={category}>{category}</Link>
          ))}
        </div>
      </div>

      <SectionHeading
        eyebrow="THE SHOP"
        title="The whole collection."
        description="Every item has its own little place. Follow a card to take a closer look."
        action={<span className="catalog-toolbar__note"><ArrowUpRight size={14} /> Select any item for the details</span>}
      />
      <ProductGrid products={products} />
    </main>
  );
}
