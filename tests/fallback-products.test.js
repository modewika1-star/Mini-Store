import test from 'node:test';
import assert from 'node:assert/strict';
import {
  FALLBACK_PRODUCTS,
  getFallbackCategories,
  getFallbackProduct,
  getFallbackProductsByCategory,
  getProductImageFallback,
} from '../lib/fallback-products.js';

test('the bundled catalog contains all 20 Fake Store products', () => {
  assert.equal(FALLBACK_PRODUCTS.length, 20);
  assert.deepEqual(
    FALLBACK_PRODUCTS.map((product) => product.id),
    Array.from({ length: 20 }, (_, index) => index + 1),
  );
});

test('every fallback product has the fields required by the store UI', () => {
  for (const product of FALLBACK_PRODUCTS) {
    assert.equal(typeof product.title, 'string');
    assert.ok(product.title.length > 0);
    assert.ok(Number.isFinite(product.price));
    assert.equal(typeof product.description, 'string');
    assert.equal(typeof product.category, 'string');
    assert.equal(product.image, getProductImageFallback(product.id));
    assert.match(product.image, /^\/products\/product-\d{2}\.jpg$/);
  }
});

test('fallback product lookup returns a product by its numeric ID', () => {
  assert.equal(getFallbackProduct('1').id, 1);
  assert.equal(getFallbackProduct(20).id, 20);
  assert.equal(getFallbackProduct(999), null);
});

test('category helpers return the expected four categories and matching products', () => {
  assert.deepEqual(getFallbackCategories(), [
    "men's clothing",
    'jewelery',
    'electronics',
    "women's clothing",
  ]);
  assert.ok(getFallbackProductsByCategory('electronics').every(
    (product) => product.category === 'electronics',
  ));
});

test('every product maps to a locally hosted image and invalid IDs have no image', () => {
  for (let id = 1; id <= 20; id += 1) {
    assert.equal(
      getProductImageFallback(id),
      "/products/product-" + String(id).padStart(2, "0") + ".jpg",
    );
  }
  assert.equal(getProductImageFallback(0), null);
  assert.equal(getProductImageFallback(21), null);
  assert.equal(getProductImageFallback("not-a-number"), null);
});
