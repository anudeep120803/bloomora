import test from 'node:test';
import assert from 'node:assert/strict';

import {
  recommendPlants,
} from '../utils/plantRecommendation.js';

const products = [
  {
    id: 'PLANT-001',
    name: 'Plant A',
    isPlant: true,
    price: 699,
    stock: 18,
    spaces: ['living-room'],
    lightLevels: ['bright', 'medium'],
    careLevel: 'moderate',
  },
  {
    id: 'PLANT-002',
    name: 'Plant B',
    isPlant: true,
    price: 449,
    stock: 32,
    spaces: ['bedroom', 'workspace'],
    lightLevels: ['low', 'medium'],
    careLevel: 'easy',
  },
  {
    id: 'PLANT-003',
    name: 'Plant C',
    isPlant: true,
    price: 299,
    stock: 35,
    spaces: ['workspace'],
    lightLevels: ['bright'],
    careLevel: 'easy',
  },
  {
    id: 'FLOWER-001',
    name: 'Flower Arrangement',
    isPlant: false,
    price: 799,
    stock: 10,
  },
  {
    id: 'PLANT-004',
    name: 'Unavailable Plant',
    isPlant: true,
    price: 399,
    stock: 0,
    spaces: ['bedroom'],
    lightLevels: ['low'],
    careLevel: 'easy',
  },
];

test('recommends only available living plants', () => {
  const results = recommendPlants(products);

  assert.equal(results.length, 3);

  assert.ok(
    results.every(
      (result) =>
        result.product.isPlant &&
        result.product.stock > 0
    )
  );
});

test('respects maximum budget', () => {
  const results = recommendPlants(products, {
    maxBudget: 500,
  });

  assert.equal(results.length, 2);

  assert.ok(
    results.every(
      (result) => result.product.price <= 500
    )
  );
});

test('requires matching sunlight when selected', () => {
  const results = recommendPlants(products, {
    light: 'low',
  });

  assert.equal(results.length, 1);

  assert.equal(
    results[0].product.id,
    'PLANT-002'
  );
});

test('ranks matching room preferences first', () => {
  const results = recommendPlants(products, {
    space: 'bedroom',
  });

  assert.equal(
    results[0].product.id,
    'PLANT-002'
  );
});

test('ranks matches using combined preferences', () => {
  const results = recommendPlants(products, {
    space: 'workspace',
    light: 'medium',
    care: 'easy',
    maxBudget: 1000,
  });

  assert.equal(
    results[0].product.id,
    'PLANT-002'
  );

  assert.equal(
    results[0].matchedPreferences,
    3
  );
});

test('sorts equal scores by lower price', () => {
  const results = recommendPlants(products);

  assert.equal(
    results[0].product.id,
    'PLANT-003'
  );
});

test('handles no matches and invalid budgets', () => {
  assert.deepEqual(
    recommendPlants(products, {
      maxBudget: 100,
    }),
    []
  );

  assert.deepEqual(
    recommendPlants(products, {
      maxBudget: 'invalid',
    }),
    []
  );
});

test('does not mutate the original catalogue', () => {
  const originalIds = products.map(
    (product) => product.id
  );

  recommendPlants(products);

  assert.deepEqual(
    products.map((product) => product.id),
    originalIds
  );
});