import test from 'node:test';
import assert from 'node:assert/strict';
import { formatPrice, slugifyCategory, findCategoryBySlug, getProductRating } from '../lib/store-utils.js';

test('formatPrice formats a valid USD amount', () => {
  assert.equal(formatPrice(19.99), '$19.99');
});

test('formatPrice safely handles missing and invalid values', () => {
  for (const value of [Number.NaN, null, undefined, '', '   ', 'not-a-price']) {
    assert.equal(formatPrice(value), 'Price unavailable');
  }
});

test('slugifyCategory creates stable route slugs', () => {
  assert.equal(slugifyCategory("men's clothing"), 'mens-clothing');
  assert.equal(slugifyCategory('electronics'), 'electronics');
  assert.equal(slugifyCategory('  Café & kitchen  '), 'cafe-kitchen');
});

test('findCategoryBySlug resolves a category without losing its API value', () => {
  const categories = ["men's clothing", 'jewelery', 'electronics'];
  assert.equal(findCategoryBySlug(categories, 'mens-clothing'), "men's clothing");
  assert.equal(findCategoryBySlug(categories, 'unknown'), null);
  assert.equal(findCategoryBySlug(null, 'electronics'), null);
});

test('getProductRating clamps ratings to the valid range', () => {
  assert.equal(getProductRating({ rating: { rate: 4.2 } }), 4.2);
  assert.equal(getProductRating({ rating: { rate: 8 } }), 5);
  assert.equal(getProductRating({ rating: { rate: -1 } }), 0);
  assert.equal(getProductRating({}), null);
});

test('getProductRating treats missing, empty, and invalid values as unavailable', () => {
  for (const rate of [null, undefined, '', '   ', 'not-a-rating', Number.NaN]) {
    assert.equal(getProductRating({ rating: { rate } }), null);
  }
});
