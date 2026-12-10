import test from 'node:test';
import assert from 'node:assert/strict';
import { StoreApiError, getProducts, getProduct, getCategories, getProductsByCategory } from '../lib/store-api.js';

const originalFetch = globalThis.fetch;

function mockFetch(handler) {
  globalThis.fetch = async (url, options) => handler(String(url), options);
}

function jsonResponse(data, status = 200) {
  return {
    ok: status >= 200 && status < 300,
    status,
    json: async () => data,
  };
}

test.afterEach(() => {
  globalThis.fetch = originalFetch;
});

test('getProducts requests the catalogue and returns an array', async () => {
  let requestedUrl = '';
  let requestOptions;
  mockFetch((url, options) => {
    requestedUrl = url;
    requestOptions = options;
    return jsonResponse([{ id: 1, title: 'Test item' }]);
  });

  const products = await getProducts();
  assert.equal(requestedUrl, 'https://fakestoreapi.com/products');
  assert.deepEqual(products, [{ id: 1, title: 'Test item' }]);
  assert.equal(requestOptions.next.revalidate, 300);
});

test('getProduct returns null for an invalid id without making a request', async () => {
  let called = false;
  mockFetch(() => {
    called = true;
    return jsonResponse({});
  });

  assert.equal(await getProduct('not-a-number'), null);
  assert.equal(called, false);
});

test('getProduct returns the requested item and treats a 404 as not found', async () => {
  mockFetch((url) => url.endsWith('/products/7')
    ? jsonResponse({ id: 7, title: 'Test item' })
    : jsonResponse(null, 404));

  assert.deepEqual(await getProduct('7'), { id: 7, title: 'Test item' });
  assert.equal(await getProduct('999'), null);
});

test('getCategories and getProductsByCategory encode dynamic category names', async () => {
  const urls = [];
  mockFetch((url) => {
    urls.push(url);
    return jsonResponse(url.endsWith('/products/categories') ? ['men\'s clothing'] : []);
  });

  assert.deepEqual(await getCategories(), ["men's clothing"]);
  assert.deepEqual(await getProductsByCategory("men's clothing"), []);
  assert.equal(urls[0], 'https://fakestoreapi.com/products/categories');
  assert.equal(urls[1], "https://fakestoreapi.com/products/category/men's%20clothing");
});

test('API errors are reported with a useful message', async () => {
  mockFetch(() => jsonResponse({ message: 'Unavailable' }, 503));
  await assert.rejects(getProducts(), (error) => {
    assert.ok(error instanceof StoreApiError);
    assert.match(error.message, /503/);
    return true;
  });
});

test('network failures are wrapped as StoreApiError', async () => {
  mockFetch(() => {
    throw new TypeError('Network down');
  });
  await assert.rejects(getProducts(), (error) => {
    assert.ok(error instanceof StoreApiError);
    assert.match(error.message, /could not be reached/i);
    return true;
  });
});

test('unexpected API response shapes are rejected', async () => {
  mockFetch(() => jsonResponse({ products: [] }));
  await assert.rejects(getProducts(), /expected format/i);
});
