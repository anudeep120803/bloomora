export const DELIVERY_SLOTS = [
  {
    value: 'morning',
    label: '9:00 AM - 12:00 PM',
  },
  {
    value: 'afternoon',
    label: '12:00 PM - 3:00 PM',
  },
  {
    value: 'evening',
    label: '3:00 PM - 6:00 PM',
  },
];

export const PAYMENT_METHODS = [
  {
    value: 'demo-upi',
    label: 'UPI',
    description: 'Simulated UPI payment',
  },
  {
    value: 'demo-card',
    label: 'Credit / Debit Card',
    description: 'Simulated card payment',
  },
  {
    value: 'demo-cod',
    label: 'Cash on Delivery',
    description: 'Demo payment on delivery',
  },
];

function formatLocalDate(date) {
  const year = date.getFullYear();

  const month = String(
    date.getMonth() + 1
  ).padStart(2, '0');

  const day = String(
    date.getDate()
  ).padStart(2, '0');

  return `${year}-${month}-${day}`;
}

export function getDeliveryDates(
  referenceDate = new Date()
) {
  const dates = [];

  for (let offset = 1; offset <= 7; offset += 1) {
    const date = new Date(referenceDate);

    date.setDate(date.getDate() + offset);

    dates.push({
      value: formatLocalDate(date),

      label: new Intl.DateTimeFormat('en-IN', {
        weekday: 'short',
        day: 'numeric',
        month: 'short',
      }).format(date),
    });
  }

  return dates;
}

export function isValidIndianPhone(value) {
  const phone = String(value ?? '')
    .trim()
    .replace(/[\s()-]/g, '');

  return /^(?:\+91|91)?[6-9]\d{9}$/.test(phone);
}

export function isValidIndianPinCode(value) {
  return /^[1-9]\d{5}$/.test(
    String(value ?? '').trim()
  );
}

export function isValidEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(
    String(value ?? '').trim()
  );
}

export function validateCheckout(
  values,
  referenceDate = new Date()
) {
  const errors = {};

  const fullName = String(
    values.fullName ?? ''
  ).trim();

  const address = String(
    values.address ?? ''
  ).trim();

  const city = String(
    values.city ?? ''
  ).trim();

  const state = String(
    values.state ?? ''
  ).trim();

  if (fullName.length < 2) {
    errors.fullName = 'Enter your full name.';
  }

  if (!isValidEmail(values.email)) {
    errors.email = 'Enter a valid email address.';
  }

  if (!isValidIndianPhone(values.phone)) {
    errors.phone = 'Enter a valid Indian mobile number.';
  }

  if (address.length < 8) {
    errors.address = 'Enter a complete delivery address.';
  }

  if (city.length < 2) {
    errors.city = 'Enter your city or town.';
  }

  if (state.length < 2) {
    errors.state = 'Enter your state or union territory.';
  }

  if (!isValidIndianPinCode(values.pinCode)) {
    errors.pinCode = 'Enter a valid six-digit PIN code.';
  }

  const availableDates = getDeliveryDates(
    referenceDate
  ).map((date) => date.value);

  if (!availableDates.includes(values.deliveryDate)) {
    errors.deliveryDate = 'Select an available delivery date.';
  }

  const validSlots = DELIVERY_SLOTS.map(
    (slot) => slot.value
  );

  if (!validSlots.includes(values.deliverySlot)) {
    errors.deliverySlot = 'Select a delivery time slot.';
  }

  const validPaymentMethods = PAYMENT_METHODS.map(
    (method) => method.value
  );

  if (!validPaymentMethods.includes(values.paymentMethod)) {
    errors.paymentMethod = 'Select a demo payment method.';
  }

  return errors;
}