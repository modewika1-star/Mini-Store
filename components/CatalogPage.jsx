import ProductGrid from '@/components/ProductGrid';
import { getProducts } from '@/lib/store-api';

export default async function CatalogPage() {
  let products = [];
  let apiUnavailable = false;

  try {
    products = await getProducts();
  } catch {
    apiUnavailable = true;
  }

  return (
    <main className="catalog-page page-shell">
      <header className="catalog-heading">
        <h1>All Products</h1>
        <p>Browse the full catalog, pulled live from the store&apos;s API.</p>
      </header>

      {apiUnavailable ? (
        <div className="api-notice" role="status">
          The product catalogue is temporarily unavailable. Please try again in a moment.
        </div>
      ) : null}

      <ProductGrid products={products} />
    </main>
  );
}
