export default function Loading() {
  return (
    <main className="catalog-page page-shell" aria-label="Loading products">
      <header className="catalog-heading">
        <span className="skeleton-line skeleton-line--title" />
        <span className="skeleton-line skeleton-line--subtitle" />
      </header>
      <div className="product-grid product-grid--skeleton">
        {Array.from({ length: 6 }, (_, index) => (
          <div className="product-skeleton" key={index}>
            <span className="product-skeleton__image" />
            <span className="skeleton-line skeleton-line--category" />
            <span className="skeleton-line skeleton-line--product-title" />
            <span className="skeleton-line skeleton-line--price" />
          </div>
        ))}
      </div>
    </main>
  );
}
