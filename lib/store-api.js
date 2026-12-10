const API_BASE_URL = (process.env.STORE_API_URL || 'https://fakestoreapi.com').replace(/\/$/, '');

export class StoreApiError extends Error {
  constructor(message, options) {
    super(message, options);
    this.name = 'StoreApiError';
  }
}

async function request(path) {
  let response;

  try {
    response = await fetch(`${API_BASE_URL}${path}`, {
      next: { revalidate: 300 },
      headers: { Accept: 'application/json' },
    });
  } catch (error) {
    throw new StoreApiError('The store service could not be reached. Check your connection and try again.', {
      cause: error,
    });
  }

  if (response.status === 404) return null;

  if (!response.ok) {
    throw new StoreApiError(`The store service returned an error (${response.status}).`);
  }

  try {
    return await response.json();
  } catch (error) {
    throw new StoreApiError('The store service returned an unreadable response.', { cause: error });
  }
}

export async function getProducts() {
  const data = await request('/products');
  if (!Array.isArray(data)) {
    throw new StoreApiError('The products response was not in the expected format.');
  }
  return data;
}

export async function getProduct(id) {
  if (!/^\d+$/.test(String(id))) return null;
  const data = await request(`/products/${encodeURIComponent(id)}`);
  return data && typeof data === 'object' && Number.isFinite(Number(data.id)) ? data : null;
}

export async function getCategories() {
  const data = await request('/products/categories');
  if (!Array.isArray(data)) {
    throw new StoreApiError('The categories response was not in the expected format.');
  }
  return data;
}

export async function getProductsByCategory(category) {
  const data = await request(`/products/category/${encodeURIComponent(category)}`);
  if (!Array.isArray(data)) {
    throw new StoreApiError('The category products response was not in the expected format.');
  }
  return data;
}
