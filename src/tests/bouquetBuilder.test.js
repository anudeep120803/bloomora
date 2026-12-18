import test from 'node:test';
import assert from 'node:assert/strict';

import {
  getBouquetSummary,
} from '../utils/bouquetBuilder.js';

const flowers = [
  {
    id: 'ROSE',
    name: 'Rose Arrangement',
    stock: 10,
    price: 549,
  },
  {
    id: 'SUNFLOWER',
    name: 'Sunflower Bouquet',
    stock: 5,
    price: 649,
  },
  {
    id: 'TULIP',
    name: 'Pink Tulips',
    stock: 0,
    price: 899,
  },
];

test('calculates custom bouquet totals', () => {
  const result = getBouquetSummary(
    flowers,
    {
      ROSE: 2,
      SUNFLOWER: 1,
    }
  );

  assert.equal(result.totalQuantity, 3);
  assert.equal(result.subtotal, 1747);
  assert.equal(result.canAddToCart, true);
});

test('rejects an empty bouquet', () => {
  const result = getBouquetSummary(
    flowers,
    {}
  );

  assert.equal(result.canAddToCart, false);
  assert.equal(result.subtotal, 0);
});

test('rejects quantities exceeding stock', () => {
  const result = getBouquetSummary(
    flowers,
    {
      ROSE: 11,
    }
  );

  assert.equal(result.canAddToCart, false);
  assert.ok(result.errors.length > 0);
});

test('accounts for quantities already in cart', () => {
  const result = getBouquetSummary(
    flowers,
    {
      ROSE: 5,
    },
    [
      {
        productId: 'ROSE',
        quantity: 8,
      },
    ]
  );

  assert.equal(result.canAddToCart, false);
});

test('rejects out-of-stock flowers', () => {
  const result = getBouquetSummary(
    flowers,
    {
      TULIP: 1,
    }
  );

  assert.equal(result.canAddToCart, false);
});

test('rejects unknown products and invalid quantities', () => {
  const result = getBouquetSummary(
    flowers,
    {
      UNKNOWN: 1,
      ROSE: -2,
      SUNFLOWER: 1.5,
    }
  );

  assert.equal(result.canAddToCart, false);
  assert.equal(result.errors.length, 3);
});