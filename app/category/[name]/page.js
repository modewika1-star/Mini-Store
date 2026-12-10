import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import ProductGrid from '@/components/ProductGrid';
import Breadcrumbs from '@/components/Breadcrumbs';
import SectionHeading from '@/components/SectionHeading';
import { getCategories, getProductsByCategory } from '@/lib/store-api';
import { findCategoryBySlug } from '@/lib/store-utils';
import { notFound } from 'next/navigation';

export async function generateMetadata({ params }) {
  const { name } = await params;
  return { title: name.replaceAll('-', ' ') };
}

export default async function CategoryPage({ params }) {
  const { name } = await params;
  const categories = await getCategories();
  const category = findCategoryBySlug(categories, name);

  if (!category) notFound();

  const products = await getProductsByCategory(category);

  return (
    <main className="inner-page page-shell">
      <Breadcrumbs items={[{ label: 'Shop', href: '/products' }, { label: category }]} />
      <div className="page-intro page-intro--category">
        <p className="eyebrow">A LITTLE SOMETHING FOR EVERY INTEREST</p>
        <h1>{category}<em>, well chosen.</em></h1>
        <p>Explore the pieces in this part of the collection. Good things have a way of finding their people.</p>
      </div>
      <SectionHeading
        eyebrow="THE CATEGORY EDIT"
        title={`${products.length} finds to explore.`}
        description={`Everything currently listed under ${category}.`}
        action={<Link className="text-link" href="/products"><ArrowLeft size={15} /> All products</Link>}
      />
      <ProductGrid products={products} />
    </main>
  );
}
