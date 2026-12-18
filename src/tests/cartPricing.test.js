import test from 'node:test';
import assert from 'node:assert/strict';

import {
  evaluateCoupon,
  getCartPricing,
} from '../utils/cartPricing.js';

test('accepts case-insensitive coupon codes', () => {
  const result = evaluateCoupon(
    '  bloom10  ',
    699
  );

  assert.equal(result.valid, true);
  assert.equal(result.code, 'BLOOM10');
  assert.equal(result.discount, 70);
});

test('enforces the maximum percentage discount', () => {
  const result = evaluateCoupon(
    'BLOOM10',
    4393
  );

  assert.equal(result.valid, true);
  assert.equal(result.discount, 150);
});

test('calculates fixed coupon discounts', () => {
  const result = evaluateCoupon(
    'GROW100',
    1000
  );

  assert.equal(result.valid, true);
  assert.equal(result.discount, 100);
});

test('rejects invalid coupon codes', () => {
  const result = evaluateCoupon(
    'INVALID123',
    2000
  );

  assert.equal(result.valid, false);
  assert.equal(result.discount, 0);
});

test('enforces minimum purchase requirements', () => {
  assert.equal(
    evaluateCoupon('BLOOM10', 499).valid,
    false
  );

  assert.equal(
    evaluateCoupon('GROW100', 999).valid,
    false
  );
});

test('does not charge delivery for an empty cart', () => {
  const pricing = getCartPricing(0);

  assert.equal(pricing.deliveryCharge, 0);
  assert.equal(pricing.total, 0);
});

test('applies the correct free delivery threshold', () => {
  assert.equal(
    getCartPricing(999).deliveryCharge,
    79
  );

  assert.equal(
    getCartPricing(1000).deliveryCharge,
    0
  );
});

test('calculates the final total with a coupon', () => {
  const pricing = getCartPricing(
    4393,
    'BLOOM10'
  );

  assert.equal(pricing.couponDiscount, 150);
  assert.equal(pricing.deliveryCharge, 0);
  assert.equal(pricing.total, 4243);
});

test('combines coupon discounts and delivery charges', () => {
  const pricing = getCartPricing(
    898,
    'BLOOM10'
  );

  assert.equal(pricing.couponDiscount, 90);
  assert.equal(pricing.deliveryCharge, 79);
  assert.equal(pricing.total, 887);
});

test('recalculates coupon eligibility after quantity changes', () => {
  const before = getCartPricing(
    1000,
    'GROW100'
  );

  const after = getCartPricing(
    898,
    'GROW100'
  );

  assert.equal(before.couponDiscount, 100);
  assert.equal(after.couponDiscount, 0);
  assert.equal(after.couponResult.valid, false);
  assert.equal(after.total, 977);
});