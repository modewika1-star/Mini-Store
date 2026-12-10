export default function ProductDetailsLoading() {
  return (
    <main className="product-detail page-shell">
      <div className="skeleton-line skeleton-line--short" />
      <div className="product-detail__layout product-detail__layout--loading">
        <div className="product-detail__image-frame product-detail__image-frame--skeleton" />
        <div className="product-detail__info">
          <span className="skeleton-line skeleton-line--short" />
          <span className="skeleton-line skeleton-line--title" />
          <span className="skeleton-line skeleton-line--medium" />
          <span className="skeleton-line" />
          <span className="skeleton-line" />
          <span className="skeleton-line skeleton-line--medium" />
        </div>
      </div>
    </main>
  );
}
