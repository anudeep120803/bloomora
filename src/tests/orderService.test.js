import test from 'node:test';
import assert from 'node:assert/strict';

import {
  simulateDemoPayment,
  createDemoOrder,
  parseStoredOrders,
  readDemoOrders,
  saveDemoOrder,
  getDemoOrderById,
} from '../services/orderService.js';

const referenceDate = new Date(2026, 11, 18, 12);

const checkoutValues = {
  fullName: 'Demo Customer',
  email: 'customer@example.com',
  phone: '9000000000',
  address: '12 Example Street',
  city: 'Hyderabad',
  state: 'Telangana',
  pinCode: '500001',
  deliveryDate: '2026-12-19',
  deliverySlot: 'morning',
  paymentMethod: 'demo-upi',
};

const products = [
  {
    id: 'PRD-001',
    name: 'Monstera Deliciosa',
    price: 699,
    quantity: 5,
  },
  {
    id: 'PRD-003',
    name: 'Snake Plant',
    price: 449,
    quantity: 2,
  },
];

function makeOrder(overrides = {}) {
  return createDemoOrder({
    orderId: 'BLM-TEST-001',
    checkoutValues,
    items: products,
    couponCode: 'BLOOM10',
    referenceDate,
    ...overrides,
  });
}

function createMemoryStorage() {
  const values = new Map();

  return {
    getItem(key) {
      return values.get(key) ?? null;
    },

    setItem(key, value) {
      values.set(key, String(value));
    },
  };
}

test('simulates a successful UPI payment', () => {
  const result = simulateDemoPayment('demo-upi');

  assert.equal(result.successful, true);
  assert.equal(result.status, 'demo-paid');
});

test('handles failed demo payments', () => {
  const result = simulateDemoPayment(
    'demo-card',
    'failed'
  );

  assert.equal(result.successful, false);
  assert.equal(result.status, 'failed');
});

test('handles cancelled demo payments', () => {
  const result = simulateDemoPayment(
    'demo-upi',
    'cancelled'
  );

  assert.equal(result.successful, false);
  assert.equal(result.status, 'cancelled');
});

test('supports demo cash on delivery', () => {
  const result = simulateDemoPayment('demo-cod');

  assert.equal(result.successful, true);
  assert.equal(result.status, 'payment-due');

  const order = makeOrder({
    checkoutValues: {
      ...checkoutValues,
      paymentMethod: 'demo-cod',
    },
  });

  assert.equal(order.paymentStatus, 'payment-due');
});

test('creates an order with correct pricing', () => {
  const order = makeOrder();

  assert.equal(order.totalQuantity, 7);
  assert.equal(order.subtotal, 4393);
  assert.equal(order.couponDiscount, 150);
  assert.equal(order.deliveryCharge, 0);
  assert.equal(order.total, 4243);
  assert.equal(order.orderStatus, 'demo-confirmed');
});

test('preserves historical product prices', () => {
  const mutableItems = products.map((product) => ({
    ...product,
  }));

  const order = makeOrder({
    items: mutableItems,
  });

  mutableItems[0].price = 799;

  assert.equal(
    order.items[0].unitPrice,
    699
  );

  assert.equal(
    order.items[0].lineTotal,
    3495
  );
});

test('does not store private contact information', () => {
  const order = makeOrder();

  assert.equal('fullName' in order, false);
  assert.equal('email' in order, false);
  assert.equal('phone' in order, false);
  assert.equal('address' in order, false);
  assert.equal('checkoutValues' in order, false);
});

test('rejects an order after a failed payment', () => {
  assert.throws(
    () =>
      makeOrder({
        paymentOutcome: 'failed',
      }),
    /payment failed/i
  );
});

test('rejects empty and invalid orders', () => {
  assert.throws(
    () =>
      makeOrder({
        items: [],
      }),
    /empty order/i
  );

  assert.throws(
    () =>
      makeOrder({
        checkoutValues: {},
      }),
    /checkout information/i
  );
});

test('rejects invalid quantities and duplicate products', () => {
  assert.throws(
    () =>
      makeOrder({
        items: [
          {
            ...products[0],
            quantity: 0,
          },
        ],
      }),
    /invalid product/i
  );

  assert.throws(
    () =>
      makeOrder({
        items: [
          products[0],
          products[0],
        ],
      }),
    /duplicate products/i
  );
});

test('persists and restores orders without duplicates', () => {
  const storage = createMemoryStorage();

  const order = makeOrder();

  saveDemoOrder(order, storage);

  assert.deepEqual(
    readDemoOrders(storage),
    [order]
  );

  assert.deepEqual(
    getDemoOrderById(order.id, storage),
    order
  );

  assert.throws(
    () => saveDemoOrder(order, storage),
    /already exists/i
  );
});

test('handles corrupted and inconsistent stored orders', () => {
  assert.deepEqual(
    parseStoredOrders('invalid-json'),
    []
  );

  const order = makeOrder();

  const invalidOrder = {
    ...order,
    id: 'INVALID',
    total: 1,
  };

  const result = parseStoredOrders(
    JSON.stringify([
      order,
      order,
      invalidOrder,
    ])
  );

  assert.deepEqual(result, [order]);
});