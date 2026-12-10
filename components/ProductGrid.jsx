import ProductCard from '@/components/ProductCard';

export default function ProductGrid({ products }) {
  if (!products?.length) {
    return (
      <div className="empty-state">
        <span className="empty-state__symbol">✳</span>
        <h3>No products to show yet.</h3>
        <p>Try another category or come back in a little while.</p>
      </div>
    );
  }

  return (
    <div className="product-grid">
      {products.map((product, index) => (
        <ProductCard product={product} index={index} key={product.id} />
      ))}
    </div>
  );
}
