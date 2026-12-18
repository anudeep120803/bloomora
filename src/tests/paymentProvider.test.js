import test from 'node:test';
import assert from 'node:assert/strict';

import {
  getRazorpayPaymentUrl,
} from '../utils/paymentProvider.js';

test('accepts a valid Razorpay short link', () => {
  assert.equal(
    getRazorpayPaymentUrl(
      'https://rzp.io/rzp/example',
    ),
    'https://rzp.io/rzp/example',
  );
});

test('accepts an allowed Razorpay payment domain', () => {
  assert.equal(
    getRazorpayPaymentUrl(
      'https://pay.razorpay.com/example',
    ),
    'https://pay.razorpay.com/example',
  );
});

test('rejects an insecure HTTP payment link', () => {
  assert.equal(
    getRazorpayPaymentUrl(
      'http://rzp.io/example',
    ),
    null,
  );
});

test('rejects an unknown payment domain', () => {
  assert.equal(
    getRazorpayPaymentUrl(
      'https://example.com/payment',
    ),
    null,
  );
});

test('rejects a misleading Razorpay domain', () => {
  assert.equal(
    getRazorpayPaymentUrl(
      'https://rzp.io.example.com/payment',
    ),
    null,
  );
});

test('rejects invalid and empty URLs', () => {
  assert.equal(getRazorpayPaymentUrl(''), null);
  assert.equal(getRazorpayPaymentUrl(undefined), null);
  assert.equal(getRazorpayPaymentUrl('invalid'), null);
});

test('rejects URLs containing embedded credentials', () => {
  assert.equal(
    getRazorpayPaymentUrl(
      'https://user:password@rzp.io/example',
    ),
    null,
  );
});