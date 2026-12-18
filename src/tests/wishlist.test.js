import test from 'node:test';
import assert from 'node:assert/strict';

import {
  normaliseWishlist,
  parseStoredWishlist,
  toggleWishlistItem,
  removeWishlistItem,
} from '../utils/wishlist.js';

const knownProducts = ['PRD-001', 'PRD-003', 'PRD-004'];

const isKnownProduct = (id) => knownProducts.includes(id);

test('adds a product to the wishlist', () => {
  const result = toggleWishlistItem(
    [],
    'PRD-001',
    isKnownProduct
  );

  assert.deepEqual(result, ['PRD-001']);
});

test('removes an already saved product', () => {
  const result = toggleWishlistItem(
    ['PRD-001', 'PRD-003'],
    'PRD-001',
    isKnownProduct
  );

  assert.deepEqual(result, ['PRD-003']);
});

test('rejects an unknown product', () => {
  const result = toggleWishlistItem(
    ['PRD-001'],
    'INVALID-ID',
    isKnownProduct
  );

  assert.deepEqual(result, ['PRD-001']);
});

test('does not mutate the original wishlist', () => {
  const original = Object.freeze(['PRD-001']);

  const result = toggleWishlistItem(
    original,
    'PRD-003',
    isKnownProduct
  );

  assert.deepEqual(original, ['PRD-001']);

  assert.deepEqual(result, ['PRD-001', 'PRD-003']);
});

test('removes duplicate and invalid product IDs', () => {
  const result = normaliseWishlist(
    ['PRD-001', 'PRD-001', 'PRD-003', 'INVALID', null],
    isKnownProduct
  );

  assert.deepEqual(result, ['PRD-001', 'PRD-003']);
});

test('handles corrupted browser storage', () => {
  const result = parseStoredWishlist(
    'invalid-json',
    isKnownProduct
  );

  assert.deepEqual(result, []);
});

test('restores valid wishlist data', () => {
  const result = parseStoredWishlist(
    '["PRD-001","PRD-004"]',
    isKnownProduct
  );

  assert.deepEqual(result, ['PRD-001', 'PRD-004']);
});

test('removes a specific product from the wishlist', () => {
  const result = removeWishlistItem(
    ['PRD-001', 'PRD-003'],
    'PRD-003'
  );

  assert.deepEqual(result, ['PRD-001']);
});