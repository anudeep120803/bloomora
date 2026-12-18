import {
  validateCheckout,
  DELIVERY_SLOTS,
  PAYMENT_METHODS,
} from '../utils/checkoutValidation.js';

import { getCartPricing } from '../utils/cartPricing.js';

export const ORDER_STORAGE_KEY = 'bloomora-orders-v1';

export function simulateDemoPayment(
  paymentMethod,
  outcome = 'success'
) {
  const supportedMethod = PAYMENT_METHODS.some(
    (method) => method.value === paymentMethod
  );

  if (!supportedMethod) {
    return {
      successful: false,
      status: 'failed',
      message: 'Unsupported demo payment method.',
    };
  }

  if (paymentMethod === 'demo-cod') {
    return {
      successful: true,
      status: 'payment-due',
      message: 'Demo cash-on-delivery order accepted.',
    };
  }

  if (outcome === 'success') {
    return {
      successful: true,
      status: 'demo-paid',
      message: 'Simulated payment successful.',
    };
  }

  if (outcome === 'cancelled') {
    return {
      successful: false,
      status: 'cancelled',
      message: 'Demo payment cancelled. Your cart is unchanged.',
    };
  }

  return {
    successful: false,
    status: 'failed',
    message: 'Demo payment failed. Please try again.',
  };
}

function createOrderItem(product) {
  if (
    typeof product.id !== 'string' ||
    !product.id.trim() ||
    typeof product.name !== 'string' ||
    !product.name.trim() ||
    !Number.isSafeInteger(product.price) ||
    product.price < 0 ||
    !Number.isSafeInteger(product.quantity) ||
    product.quantity < 1 ||
    !Number.isSafeInteger(
      product.price * product.quantity
    )
  ) {
    throw new Error('Invalid product in order.');
  }

  return {
    productId: product.id,
    name: product.name,
    unitPrice: product.price,
    quantity: product.quantity,
    lineTotal: product.price * product.quantity,
  };
}

export function createDemoOrder({
  orderId,
  checkoutValues,
  items,
  couponCode = '',
  paymentOutcome = 'success',
  referenceDate = new Date(),
}) {
  if (
    typeof orderId !== 'string' ||
    !orderId.trim()
  ) {
    throw new Error('A valid order ID is required.');
  }

  if (!Array.isArray(items) || items.length === 0) {
    throw new Error('Cannot create an empty order.');
  }

  const validationErrors = validateCheckout(
    checkoutValues,
    referenceDate
  );

  if (Object.keys(validationErrors).length > 0) {
    throw new Error(
      'Checkout information is incomplete or invalid.'
    );
  }

  const paymentResult = simulateDemoPayment(
    checkoutValues.paymentMethod,
    paymentOutcome
  );

  if (!paymentResult.successful) {
    throw new Error(paymentResult.message);
  }

  const orderItems = items.map(createOrderItem);

  const uniqueProductIds = new Set(
    orderItems.map((item) => item.productId)
  );

  if (uniqueProductIds.size !== orderItems.length) {
    throw new Error('Duplicate products found in order.');
  }

  const subtotal = orderItems.reduce(
    (total, item) => total + item.lineTotal,
    0
  );

  const totalQuantity = orderItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  if (
    !Number.isSafeInteger(subtotal) ||
    !Number.isSafeInteger(totalQuantity)
  ) {
    throw new Error('Invalid order totals.');
  }

  const pricing = getCartPricing(
    subtotal,
    couponCode
  );

  return {
    schemaVersion: 1,

    id: orderId,

    createdAt: referenceDate.toISOString(),

    orderStatus: 'demo-confirmed',

    items: orderItems,

    totalQuantity,

    subtotal: pricing.subtotal,

    couponCode: pricing.couponResult.valid
      ? pricing.couponResult.code
      : '',

    couponDiscount: pricing.couponDiscount,

    deliveryCharge: pricing.deliveryCharge,

    total: pricing.total,

    paymentMethod: checkoutValues.paymentMethod,

    paymentStatus: paymentResult.status,

    deliveryDate: checkoutValues.deliveryDate,

    deliverySlot: checkoutValues.deliverySlot,
  };
}

function isValidStoredOrderItem(item) {
  return Boolean(
    item &&
    typeof item.productId === 'string' &&
    item.productId.trim() &&
    typeof item.name === 'string' &&
    item.name.trim() &&
    Number.isSafeInteger(item.unitPrice) &&
    item.unitPrice >= 0 &&
    Number.isSafeInteger(item.quantity) &&
    item.quantity > 0 &&
    Number.isSafeInteger(item.lineTotal) &&
    item.lineTotal === item.unitPrice * item.quantity
  );
}

function isNonNegativeAmount(value) {
  return Number.isSafeInteger(value) && value >= 0;
}

function isValidStoredOrder(order) {
  if (
    !order ||
    order.schemaVersion !== 1 ||
    typeof order.id !== 'string' ||
    !order.id.trim() ||
    typeof order.createdAt !== 'string' ||
    Number.isNaN(Date.parse(order.createdAt)) ||
    order.orderStatus !== 'demo-confirmed' ||
    !Array.isArray(order.items) ||
    order.items.length === 0 ||
    !order.items.every(isValidStoredOrderItem)
  ) {
    return false;
  }

  const productIds = new Set(
    order.items.map((item) => item.productId)
  );

  if (productIds.size !== order.items.length) {
    return false;
  }

  const calculatedSubtotal = order.items.reduce(
    (total, item) => total + item.lineTotal,
    0
  );

  const calculatedQuantity = order.items.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const supportedPayment = PAYMENT_METHODS.some(
    (method) => method.value === order.paymentMethod
  );

  const expectedPaymentStatus =
    order.paymentMethod === 'demo-cod'
      ? 'payment-due'
      : 'demo-paid';

  const supportedSlot = DELIVERY_SLOTS.some(
    (slot) => slot.value === order.deliverySlot
  );

  return (
    supportedPayment &&
    supportedSlot &&
    order.paymentStatus === expectedPaymentStatus &&
    typeof order.deliveryDate === 'string' &&
    /^\d{4}-\d{2}-\d{2}$/.test(order.deliveryDate) &&
    typeof order.couponCode === 'string' &&
    Number.isSafeInteger(order.totalQuantity) &&
    order.totalQuantity === calculatedQuantity &&
    isNonNegativeAmount(order.subtotal) &&
    isNonNegativeAmount(order.couponDiscount) &&
    isNonNegativeAmount(order.deliveryCharge) &&
    isNonNegativeAmount(order.total) &&
    order.subtotal === calculatedSubtotal &&
    order.couponDiscount <= order.subtotal &&
    order.total ===
      order.subtotal -
        order.couponDiscount +
        order.deliveryCharge
  );
}

export function parseStoredOrders(rawValue) {
  try {
    const parsed = JSON.parse(rawValue);

    if (!Array.isArray(parsed)) {
      return [];
    }

    const uniqueIds = new Set();

    return parsed.filter((order) => {
      if (
        !isValidStoredOrder(order) ||
        uniqueIds.has(order.id)
      ) {
        return false;
      }

      uniqueIds.add(order.id);

      return true;
    });
  } catch {
    return [];
  }
}

export function readDemoOrders(storage) {
  try {
    const targetStorage =
      storage ?? globalThis.localStorage;

    return parseStoredOrders(
      targetStorage.getItem(ORDER_STORAGE_KEY)
    );
  } catch {
    return [];
  }
}

export function saveDemoOrder(order, storage) {
  if (!isValidStoredOrder(order)) {
    throw new Error('Cannot save an invalid demo order.');
  }

  const targetStorage =
    storage ?? globalThis.localStorage;

  const existingOrders = parseStoredOrders(
    targetStorage.getItem(ORDER_STORAGE_KEY)
  );

  const alreadyExists = existingOrders.some(
    (existingOrder) => existingOrder.id === order.id
  );

  if (alreadyExists) {
    throw new Error('This order already exists.');
  }

  const updatedOrders = [
    order,
    ...existingOrders,
  ];

  targetStorage.setItem(
    ORDER_STORAGE_KEY,
    JSON.stringify(updatedOrders)
  );

  return order;
}

export function getDemoOrderById(orderId, storage) {
  return readDemoOrders(storage).find(
    (order) => order.id === orderId
  );
}