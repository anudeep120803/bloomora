import { getDeliveryProgress } from './delivery.js';

export const STANDARD_DELIVERY_CHARGE = 79;

export const coupons = [
  {
    code: 'BLOOM10',
    type: 'percentage',
    value: 10,
    minimumSubtotal: 500,
    maximumDiscount: 150,
    description: '10% off, up to ₹150',
  },
  {
    code: 'GROW100',
    type: 'fixed',
    value: 100,
    minimumSubtotal: 1000,
    maximumDiscount: 100,
    description: 'Flat ₹100 off',
  },
];

export function normaliseCouponCode(value) {
  return String(value ?? '')
    .trim()
    .toUpperCase();
}

export function getCoupon(code) {
  const normalisedCode = normaliseCouponCode(code);

  return coupons.find(
    (coupon) => coupon.code === normalisedCode
  );
}

export function evaluateCoupon(code, subtotal) {
  const normalisedCode = normaliseCouponCode(code);

  if (!normalisedCode) {
    return {
      code: '',
      valid: false,
      discount: 0,
      message: 'Enter a coupon code.',
    };
  }

  const coupon = getCoupon(normalisedCode);

  if (!coupon) {
    return {
      code: normalisedCode,
      valid: false,
      discount: 0,
      message: 'This coupon code is invalid.',
    };
  }

  if (subtotal < coupon.minimumSubtotal) {
    return {
      code: coupon.code,
      valid: false,
      discount: 0,
      message:
        `A minimum subtotal of ₹${coupon.minimumSubtotal} is required.`,
    };
  }

  const calculatedDiscount =
    coupon.type === 'percentage'
      ? Math.round(
          (subtotal * coupon.value) / 100
        )
      : coupon.value;

  const discount = Math.min(
    calculatedDiscount,
    coupon.maximumDiscount,
    subtotal
  );

  return {
    code: coupon.code,
    valid: true,
    discount,
    message: `${coupon.code} applied successfully.`,
  };
}

export function getCartPricing(
  subtotal,
  couponCode = ''
) {
  const couponResult = evaluateCoupon(
    couponCode,
    subtotal
  );

  const couponDiscount = couponResult.valid
    ? couponResult.discount
    : 0;

  const deliveryProgress =
    getDeliveryProgress(subtotal);

  const deliveryCharge =
    subtotal === 0 ||
    deliveryProgress.qualifiesForFreeDelivery
      ? 0
      : STANDARD_DELIVERY_CHARGE;

  const total =
    subtotal - couponDiscount + deliveryCharge;

  return {
    subtotal,
    couponDiscount,
    deliveryCharge,
    total,
    couponResult,
    ...deliveryProgress,
  };
}