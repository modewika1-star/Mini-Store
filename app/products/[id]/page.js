import Link from 'next/link';
import { ArrowLeft, ArrowUpRight, Star } from 'lucide-react';
import Breadcrumbs from '@/components/Breadcrumbs';
import { getProduct } from '@/lib/store-api';
import { formatPrice, getProductRating, slugifyCategory } from '@/lib/store-utils';
import { notFound } from 'next/navigation';

export async function generateMetadata({ params }) {
  const { id } = await params;
  const product = await getProduct(id).catch(() => null);
  return { title: product?.title ?? 'Product details' };
}

export default async function ProductDetailsPage({ params }) {
  const { id } = await params;
  const product = await getProduct(id);

  if (!product) notFound();

  const rating = getProductRating(product);

  return (
    <main className="product-detail page-shell">
      <Breadcrumbs items={[
        { label: 'Shop', href: '/products' },
        { label: product.title },
      ]} />

      <div className="product-detail__layout">
        <div className="product-detail__visual">
          <span className="product-detail__visual-label">A CLOSER LOOK</span>
          <div className="product-detail__image-frame">
            <img src={product.image} alt={product.title} />
          </div>
          <span className="product-detail__visual-index">MINI STORE / OBJECT NO. {String(product.id).padStart(2, '0')}</span>
        </div>

        <div className="product-detail__info">
          <p className="eyebrow">{product.category}</p>
          <h1>{product.title}</h1>
          <p className="product-detail__price">{formatPrice(product.price)}</p>
          <div className="product-detail__rule" />
          <h2>Meet your new favourite.</h2>
          <p className="product-detail__description">{product.description}</p>

          <div className="product-detail__facts">
            <div>
              <span>Category</span>
              <Link href={`/category/${slugifyCategory(product.category)}`}>{product.category} <ArrowUpRight size={13} aria-hidden="true" /></Link>
            </div>
            <div>
              <span>Store reference</span>
              <strong>MS-{String(product.id).padStart(4, '0')}</strong>
            </div>
            {rating !== null ? (
              <div>
                <span>Customer rating</span>
                <strong className="rating-value"><Star size={14} fill="currentColor" /> {rating.toFixed(1)} / 5</strong>
              </div>
            ) : null}
          </div>

          <Link className="button button--dark product-detail__back" href="/products"><ArrowLeft size={16} aria-hidden="true" /> Back to all products</Link>
          <Link className="product-detail__home-link" href="/">Back to home</Link>
        </div>
      </div>
    </main>
  );
}
