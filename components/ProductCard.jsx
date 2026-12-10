import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { formatPrice } from '@/lib/store-utils';

export default function ProductCard({ product, index = 0 }) {
  return (
    <article className="product-card" style={{ '--card-index': index }}>
      <Link className="product-card__image-link" href={`/products/${product.id}`} aria-label={`View ${product.title}`}>
        <div className="product-card__image-wrap">
          <img
            className="product-card__image"
            src={product.image}
            alt={product.title}
            loading="lazy"
          />
          <span className="product-card__image-action" aria-hidden="true">
            <ArrowUpRight size={18} strokeWidth={1.8} />
          </span>
        </div>
      </Link>
      <div className="product-card__meta">
        <span className="product-card__category">{product.category}</span>
        <span className="product-card__price">{formatPrice(product.price)}</span>
      </div>
      <h3 className="product-card__title">
        <Link href={`/products/${product.id}`}>{product.title}</Link>
      </h3>
      <Link className="product-card__details" href={`/products/${product.id}`}>
        View details <ArrowUpRight size={14} strokeWidth={1.8} aria-hidden="true" />
      </Link>
    </article>
  );
}
