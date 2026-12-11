import test from 'node:test';
import assert from 'node:assert/strict';
import {
  FALLBACK_PRODUCTS,
  getFallbackCategories,
  getFallbackProduct,
  getFallbackProductsByCategory,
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
    assert.match(product.image, /^https:\/\/fakestoreapi\.com\/img\//);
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
