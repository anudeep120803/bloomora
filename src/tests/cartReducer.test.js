
import test from 'node:test';
import assert from 'node:assert/strict';

import {
  cartReducer,
  CART_ACTIONS,
  getCartSummary,
} from '../reducers/cartReducer.js';

import {
  parseStoredCart,
} from '../utils/cartStorage.js';

function addItem(state, productId, quantity) {
  return cartReducer(state, {
    type: CART_ACTIONS.ADD_ITEM,
    payload: {
      productId,
      quantity,
    },
  });
}

test('adds a new product to the cart', () => {
  const cart = addItem([], 'PRD-001', 2);

  assert.deepEqual(cart, [
    {
      productId: 'PRD-001',
      quantity: 2,
    },
  ]);
});

test('combines duplicate products', () => {
  const firstCart = addItem([], 'PRD-001', 2);

  const updatedCart = addItem(
    firstCart,
    'PRD-001',
    3
  );

  assert.equal(updatedCart.length, 1);
  assert.equal(updatedCart[0].quantity, 5);
});

test('prevents quantity exceeding available stock', () => {
  const cart = addItem([], 'PRD-001', 100);

  assert.equal(cart[0].quantity, 18);
});

test('rejects out-of-stock and unknown products', () => {
  assert.deepEqual(
    addItem([], 'PRD-010', 1),
    []
  );

  assert.deepEqual(
    addItem([], 'UNKNOWN', 1),
    []
  );
});

test('rejects invalid quantities', () => {
  for (const quantity of [-1, 0, 1.5, NaN, '2']) {
    assert.deepEqual(
      addItem([], 'PRD-001', quantity),
      []
    );
  }
});

test('updates an existing product quantity', () => {
  const cart = addItem([], 'PRD-001', 2);

  const updatedCart = cartReducer(cart, {
    type: CART_ACTIONS.SET_QUANTITY,
    payload: {
      productId: 'PRD-001',
      quantity: 5,
    },
  });

  assert.equal(updatedCart[0].quantity, 5);
});

test('removes a product when quantity becomes zero', () => {
  const cart = addItem([], 'PRD-001', 2);

  const updatedCart = cartReducer(cart, {
    type: CART_ACTIONS.SET_QUANTITY,
    payload: {
      productId: 'PRD-001',
      quantity: 0,
    },
  });

  assert.deepEqual(updatedCart, []);
});

test('removes a product from the cart', () => {
  const cart = addItem([], 'PRD-001', 2);

  const updatedCart = cartReducer(cart, {
    type: CART_ACTIONS.REMOVE_ITEM,
    payload: {
      productId: 'PRD-001',
    },
  });

  assert.deepEqual(updatedCart, []);
});

test('clears all cart items', () => {
  const cart = addItem([], 'PRD-001', 2);

  const updatedCart = cartReducer(cart, {
    type: CART_ACTIONS.CLEAR_CART,
  });

  assert.deepEqual(updatedCart, []);
});

test('does not mutate the original cart state', () => {
  const originalCart = Object.freeze([
    Object.freeze({
      productId: 'PRD-001',
      quantity: 2,
    }),
  ]);

  const updatedCart = addItem(
    originalCart,
    'PRD-001',
    3
  );

  assert.equal(originalCart[0].quantity, 2);
  assert.equal(updatedCart[0].quantity, 5);
  assert.notEqual(originalCart, updatedCart);
});

test('calculates cart totals and savings correctly', () => {
  let cart = addItem([], 'PRD-001', 2);

  cart = addItem(cart, 'PRD-003', 1);

  const summary = getCartSummary(cart);

  assert.equal(summary.totalQuantity, 3);
  assert.equal(summary.uniqueItemCount, 2);
  assert.equal(summary.subtotal, 1847);
  assert.equal(summary.totalSavings, 400);
});

test('handles corrupted browser storage', () => {
  assert.deepEqual(
    parseStoredCart('invalid JSON'),
    []
  );

  assert.deepEqual(
    parseStoredCart('{"quantity":2}'),
    []
  );
});

test('validates restored cart data', () => {
  const storedCart = JSON.stringify([
    {
      productId: 'PRD-001',
      quantity: 999,
    },
    {
      productId: 'UNKNOWN',
      quantity: 2,
    },
    {
      productId: 'PRD-010',
      quantity: 1,
    },
  ]);

  assert.deepEqual(
    parseStoredCart(storedCart),
    [
      {
        productId: 'PRD-001',
        quantity: 18,
      },
    ]
  );
});
