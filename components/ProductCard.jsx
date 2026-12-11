import Link from 'next/link';
import { formatPrice } from '@/lib/store-utils';
import ProductImage from '@/components/ProductImage';
import { getProductImageFallback } from '@/lib/fallback-products';

export default function ProductCard({ product, index = 0 }) {
  const productHref = '/products/' + product.id;

  return (
    <article className="product-card" style={{ '--card-index': index }}>
      <Link
        className="product-card__image-link"
        href={productHref}
        aria-label={'View ' + product.title}
      >
        <div className="product-card__image-wrap">
          <ProductImage
            className="product-card__image"
            src={product.image}
            fallbackSrc={getProductImageFallback(product.id)}
            alt={product.title}
            loading={index < 3 ? 'eager' : 'lazy'}
          />
        </div>
      </Link>

      <div className="product-card__body">
        <p className="product-card__category">{product.category}</p>
        <h2 className="product-card__title">
          <Link href={productHref}>{product.title}</Link>
        </h2>
        <div className="product-card__bottom">
          <p className="product-card__price">{formatPrice(product.price)}</p>
          <Link className="product-card__details" href={productHref}>
            View details
          </Link>
        </div>
      </div>
    </article>
  );
}
