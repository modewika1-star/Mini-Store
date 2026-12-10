export function formatPrice(value, locale = 'en-US', currency = 'USD') {
  if (value === null || value === undefined || (typeof value === 'string' && value.trim() === '')) {
    return 'Price unavailable';
  }

  const amount = Number(value);

  if (!Number.isFinite(amount)) {
    return 'Price unavailable';
  }

  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency,
    maximumFractionDigits: 2,
  }).format(amount);
}

export function slugifyCategory(value) {
  return String(value ?? '')
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/['’]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export function findCategoryBySlug(categories, slug) {
  if (!Array.isArray(categories)) return null;

  return categories.find((category) => slugifyCategory(category) === slug) ?? null;
}

export function getProductRating(product) {
  const rawRating = product?.rating?.rate;

  if (
    rawRating === null
    || rawRating === undefined
    || (typeof rawRating === 'string' && rawRating.trim() === '')
  ) {
    return null;
  }

  const rating = Number(rawRating);
  return Number.isFinite(rating) ? Math.min(5, Math.max(0, rating)) : null;
}
