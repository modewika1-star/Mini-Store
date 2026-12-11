import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import AddToCartButton from '@/components/AddToCartButton';
import ProductImage from '@/components/ProductImage';
import { getProductImageFallback } from '@/lib/fallback-products';
import { getProduct } from '@/lib/store-api';
import { formatPrice, slugifyCategory } from '@/lib/store-utils';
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

  return (
    <main className="detail-page page-shell">
      <Link className="back-link" href="/products">
        <ArrowLeft size={16} aria-hidden="true" />
        Back to products
      </Link>

      <section className="product-detail__layout" aria-label="Product details">
        <div className="product-detail__visual">
          <div className="product-detail__image-frame">
            <ProductImage
              className="product-detail__image"
              src={product.image}
              fallbackSrc={getProductImageFallback(product.id)}
              alt={product.title}
              loading="eager"
            />
          </div>
        </div>

        <div className="product-detail__info">
          <p className="product-detail__category">{product.category}</p>
          <h1>{product.title}</h1>
          <p className="product-detail__price">{formatPrice(product.price)}</p>
          <p className="product-detail__description">{product.description}</p>

          <div className="product-detail__actions">
            <AddToCartButton product={product} />
            <span className="in-stock"><span aria-hidden="true" /> In stock</span>
          </div>

          <dl className="product-detail__facts">
            <div>
              <dt>SKU</dt>
              <dd>MS-{String(product.id).padStart(4, '0')}</dd>
            </div>
            <div>
              <dt>Category</dt>
              <dd>
                <Link href={'/category/' + slugifyCategory(product.category)}>
                  {product.category}
                </Link>
              </dd>
            </div>
          </dl>
        </div>
      </section>
    </main>
  );
}
