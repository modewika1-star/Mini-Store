export default function ProductsLoading() {
  return (
    <main className="inner-page page-shell">
      <div className="page-intro page-intro--shop skeleton-block">
        <span className="skeleton-line skeleton-line--short" />
        <span className="skeleton-line skeleton-line--title" />
        <span className="skeleton-line skeleton-line--medium" />
      </div>
      <div className="product-grid product-grid--skeleton" aria-label="Loading products">
        {Array.from({ length: 6 }).map((_, index) => <div className="product-skeleton" key={index}><span /><i /><b /></div>)}
      </div>
    </main>
  );
}
