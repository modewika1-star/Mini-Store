import {
  FALLBACK_PRODUCTS,
  getFallbackCategories,
  getFallbackProduct,
  getFallbackProductsByCategory,
} from '@/lib/fallback-products';

const API_BASE_URL = (process.env.STORE_API_URL || 'https://fakestoreapi.com').replace(/\/$/, '');
const REQUEST_TIMEOUT_MS = 8000;
let fallbackNoticeShown = false;

export class StoreApiError extends Error {
  constructor(message, options) {
    super(message, options);
    this.name = 'StoreApiError';
  }
}

function useFallback(error) {
  if (!fallbackNoticeShown) {
    console.warn(
      '[Mini Store] The remote product API is unavailable. Using the bundled catalog.',
      error?.message || error,
    );
    fallbackNoticeShown = true;
  }
}

async function request(path) {
  let response;

  try {
    response = await fetch(API_BASE_URL + path, {
      next: { revalidate: 300 },
      signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
      headers: { Accept: 'application/json' },
    });
  } catch (error) {
    throw new StoreApiError('The store service could not be reached. Check your connection and try again.', {
      cause: error,
    });
  }

  if (response.status === 404) return null;

  if (!response.ok) {
    throw new StoreApiError('The store service returned an error (' + response.status + ').');
  }

  try {
    const body = await response.text();
    if (!body.trim()) return null;
    return JSON.parse(body);
  } catch (error) {
    throw new StoreApiError('The store service returned an unreadable response.', { cause: error });
  }
}

function isProduct(value) {
  return Boolean(
    value
    && typeof value === 'object'
    && Number.isFinite(Number(value.id))
    && typeof value.title === 'string'
    && typeof value.category === 'string'
    && typeof value.image === 'string'
  );
}

export async function getProducts() {
  try {
    const data = await request('/products');
    if (!Array.isArray(data) || !data.every(isProduct)) {
      throw new StoreApiError('The products response was not in the expected format.');
    }
    return data;
  } catch (error) {
    useFallback(error);
    return FALLBACK_PRODUCTS;
  }
}

export async function getProduct(id) {
  if (!/^\d+$/.test(String(id))) return null;

  try {
    const data = await request('/products/' + encodeURIComponent(id));
    if (isProduct(data)) return data;
    return getFallbackProduct(id);
  } catch (error) {
    useFallback(error);
    return getFallbackProduct(id);
  }
}

export async function getCategories() {
  try {
    const data = await request('/products/categories');
    if (!Array.isArray(data)) {
      throw new StoreApiError('The categories response was not in the expected format.');
    }
    return data;
  } catch (error) {
    useFallback(error);
    return getFallbackCategories();
  }
}

export async function getProductsByCategory(category) {
  try {
    const data = await request('/products/category/' + encodeURIComponent(category));
    if (!Array.isArray(data) || !data.every(isProduct)) {
      throw new StoreApiError('The category products response was not in the expected format.');
    }
    return data;
  } catch (error) {
    useFallback(error);
    return getFallbackProductsByCategory(category);
  }
}
