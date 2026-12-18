import test from 'node:test';
import assert from 'node:assert/strict';

import {
  getDeliveryDates,
  isValidIndianPhone,
  isValidIndianPinCode,
  isValidEmail,
  validateCheckout,
} from '../utils/checkoutValidation.js';

const referenceDate = new Date(2026, 11, 18, 12);

const validCheckout = {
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

test('accepts a valid Indian mobile number format', () => {
  assert.equal(
    isValidIndianPhone('9000000000'),
    true
  );

  assert.equal(
    isValidIndianPhone('+91 9000000000'),
    true
  );
});

test('rejects invalid mobile number formats', () => {
  assert.equal(
    isValidIndianPhone('12345'),
    false
  );

  assert.equal(
    isValidIndianPhone('5000000000'),
    false
  );
});

test('validates six-digit PIN code formats', () => {
  assert.equal(
    isValidIndianPinCode('500001'),
    true
  );

  assert.equal(
    isValidIndianPinCode('50001'),
    false
  );

  assert.equal(
    isValidIndianPinCode('000001'),
    false
  );
});

test('validates email formats', () => {
  assert.equal(
    isValidEmail('customer@example.com'),
    true
  );

  assert.equal(
    isValidEmail('invalid-email'),
    false
  );
});

test('generates seven future delivery dates', () => {
  const dates = getDeliveryDates(referenceDate);

  assert.equal(dates.length, 7);

  assert.equal(
    dates[0].value,
    '2026-12-19'
  );

  assert.equal(
    dates[6].value,
    '2026-12-25'
  );
});

test('accepts valid checkout information', () => {
  const errors = validateCheckout(
    validCheckout,
    referenceDate
  );

  assert.deepEqual(errors, {});
});

test('rejects missing required checkout information', () => {
  const errors = validateCheckout(
    {},
    referenceDate
  );

  assert.equal(
    Object.keys(errors).length,
    10
  );
});

test('rejects invalid delivery dates and time slots', () => {
  const errors = validateCheckout(
    {
      ...validCheckout,
      deliveryDate: '2026-12-18',
      deliverySlot: 'midnight',
    },
    referenceDate
  );

  assert.ok(errors.deliveryDate);
  assert.ok(errors.deliverySlot);
});

test('rejects unsupported payment methods', () => {
  const errors = validateCheckout(
    {
      ...validCheckout,
      paymentMethod: 'unknown',
    },
    referenceDate
  );

  assert.ok(errors.paymentMethod);
});