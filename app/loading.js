export default function HomeLoading() {
  return (
    <main>
      <section className="hero page-shell">
        <div className="hero__copy skeleton-block">
          <span className="skeleton-line skeleton-line--short" />
          <span className="skeleton-line skeleton-line--title" />
          <span className="skeleton-line skeleton-line--medium" />
        </div>
        <div className="hero__art"><div className="product-detail__image-frame product-detail__image-frame--skeleton" /></div>
      </section>
    </main>
  );
}
