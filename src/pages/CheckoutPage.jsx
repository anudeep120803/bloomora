import { useState, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';

import {
  ArrowLeft,
  ArrowRight,
  ShoppingBag,
  Truck,
  CreditCard,
  Smartphone,
  Banknote,
  CircleCheck,
  ShieldCheck,
} from 'lucide-react';

import { useCart } from '../hooks/useCart';

import { getProductById } from '../services/productService';

import {
  simulateDemoPayment,
  createDemoOrder,
  saveDemoOrder,
} from '../services/orderService';

import { formatCurrency } from '../utils/formatCurrency';

import {
  DELIVERY_SLOTS,
  PAYMENT_METHODS,
  getDeliveryDates,
  validateCheckout,
} from '../utils/checkoutValidation';

import DemoPaymentDialog from '../components/cart/DemoPaymentDialog';

import './CheckoutPage.css';

const initialValues = {
  fullName: '',
  email: '',
  phone: '',
  address: '',
  city: '',
  state: '',
  pinCode: '',
  deliveryDate: '',
  deliverySlot: '',
  paymentMethod: '',
};

const paymentIcons = {
  'demo-upi': Smartphone,
  'demo-card': CreditCard,
  'demo-cod': Banknote,
};

function CheckoutField({
  name,
  label,
  value,
  onChange,
  error,
  type = 'text',
  placeholder,
  autoComplete,
  inputMode,
  maxLength,
  options,
  multiline = false,
}) {
  const fieldId = `checkout-${name}`;
  const errorId = `${fieldId}-error`;

  const fieldProps = {
    id: fieldId,
    name,
    value,
    required: true,

    onChange: (event) =>
      onChange(name, event.target.value),

    'aria-invalid': Boolean(error),

    'aria-describedby': error
      ? errorId
      : undefined,
  };

  return (
    <div className="checkout-field">
      <label htmlFor={fieldId}>
        {label}
        <span aria-hidden="true"> *</span>
      </label>

      {options ? (
        <select {...fieldProps}>
          <option value="">
            {placeholder || 'Select an option'}
          </option>

          {options.map((option) => (
            <option
              key={option.value}
              value={option.value}
            >
              {option.label}
            </option>
          ))}
        </select>
      ) : multiline ? (
        <textarea
          {...fieldProps}
          placeholder={placeholder}
          autoComplete={autoComplete}
          maxLength={maxLength}
          rows={3}
        />
      ) : (
        <input
          {...fieldProps}
          type={type}
          placeholder={placeholder}
          autoComplete={autoComplete}
          inputMode={inputMode}
          maxLength={maxLength}
        />
      )}

      {error && (
        <span
          id={errorId}
          className="checkout-field-error"
        >
          {error}
        </span>
      )}
    </div>
  );
}

export default function CheckoutPage() {
  const navigate = useNavigate();

  const {
    cart,
    totalQuantity,
    totalSavings,
    pricing,
    couponCode,
    clearCart,
  } = useCart();

  const [values, setValues] = useState(initialValues);

  const [errors, setErrors] = useState({});

  const [reviewedCartKey, setReviewedCartKey] =
    useState(null);

  const [paymentError, setPaymentError] =
    useState('');

  const paymentDialogRef = useRef(null);

  const processingRef = useRef(false);

  const deliveryDates = getDeliveryDates();

  const cartKey = JSON.stringify({
    cart,
    couponCode,
    total: pricing.total,
  });

  const isReviewed =
    reviewedCartKey === cartKey;

  const checkoutItems = cart
    .map((item) => {
      const product = getProductById(item.productId);

      if (!product) {
        return null;
      }

      return {
        ...product,
        quantity: item.quantity,
        lineTotal: product.price * item.quantity,
      };
    })
    .filter(Boolean);

  function updateField(name, value) {
    setValues((currentValues) => ({
      ...currentValues,
      [name]: value,
    }));

    setErrors((currentErrors) => ({
      ...currentErrors,
      [name]: '',
    }));

    setReviewedCartKey(null);
    setPaymentError('');
  }

  function validateCurrentCheckout() {
    const validationErrors = validateCheckout(values);

    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      setReviewedCartKey(null);
      return false;
    }

    if (
      totalQuantity === 0 ||
      checkoutItems.length !== cart.length ||
      checkoutItems.some(
        (item) =>
          !Number.isSafeInteger(item.quantity) ||
          item.quantity < 1 ||
          item.quantity > item.stock
      )
    ) {
      setReviewedCartKey(null);

      setPaymentError(
        'Some cart items are unavailable. Please review your cart.'
      );

      return false;
    }

    return true;
  }

  function handleReviewOrder(event) {
    event.preventDefault();

    setPaymentError('');

    if (validateCurrentCheckout()) {
      setReviewedCartKey(cartKey);
    }
  }

  function openPaymentDialog() {
    if (!isReviewed || processingRef.current) {
      return;
    }

    setPaymentError('');

    if (!validateCurrentCheckout()) {
      return;
    }

    const dialog = paymentDialogRef.current;

    if (dialog && !dialog.open) {
      dialog.showModal();
    }
  }

  function closePaymentDialog() {
    const dialog = paymentDialogRef.current;

    if (dialog?.open) {
      dialog.close();
    }
  }

  function handleCancelPayment() {
    if (processingRef.current) {
      return;
    }

    closePaymentDialog();

    setPaymentError(
      'Demo payment cancelled. Your shopping cart is unchanged.'
    );
  }

  function handlePayment(outcome) {
    if (processingRef.current) {
      return;
    }

    if (!isReviewed) {
      closePaymentDialog();

      setPaymentError(
        'Your cart has changed. Please review your order again.'
      );

      return;
    }

    if (!validateCurrentCheckout()) {
      closePaymentDialog();
      return;
    }

    const paymentResult = simulateDemoPayment(
      values.paymentMethod,
      outcome
    );

    if (!paymentResult.successful) {
      closePaymentDialog();

      setPaymentError(paymentResult.message);

      return;
    }

    // Prevent repeated order submission.
    processingRef.current = true;

    setPaymentError('');

    let order;

    try {
      const orderId =
        `BLM-${crypto.randomUUID()}`;

      order = createDemoOrder({
        orderId,
        checkoutValues: values,
        items: checkoutItems,
        couponCode,
        paymentOutcome: outcome,
      });

      if (order.total !== pricing.total) {
        setReviewedCartKey(null);

        throw new Error(
          'Order pricing changed. Please review your order again.'
        );
      }

      // Save the order before clearing the shopping cart.
      saveDemoOrder(order);

    } catch (error) {
      processingRef.current = false;

      closePaymentDialog();

      setPaymentError(
        error instanceof Error
          ? error.message
          : 'Unable to save the order. Please try again.'
      );

      return;
    }

    closePaymentDialog();

    clearCart();

    navigate(
      `/orders/${encodeURIComponent(order.id)}`,
      { replace: true }
    );
  }

  const hasErrors =
    Object.values(errors).some(Boolean);

  if (totalQuantity === 0) {
    return (
      <main className="checkout-page">
        <div className="container">
          <section className="checkout-empty">
            <ShoppingBag
              size={48}
              strokeWidth={1.4}
              aria-hidden="true"
            />

            <h1>Your shopping bag is empty</h1>

            <p>
              Add your favourite flowers and plants
              before proceeding to checkout.
            </p>

            <Link
              to="/shop"
              className="checkout-primary-button"
            >
              Explore Collection
              <ArrowRight size={18} />
            </Link>
          </section>
        </div>
      </main>
    );
  }

  return (
    <main className="checkout-page">
      <div className="container">
        <Link
          to="/cart"
          className="checkout-back-link"
        >
          <ArrowLeft size={17} />
          Back to shopping cart
        </Link>

        <header className="checkout-header">
          <h1>Checkout</h1>

          <p>
            Enter your delivery details and review
            your order.
          </p>
        </header>

        <div className="checkout-layout">
          <form
            className="checkout-form"
            onSubmit={handleReviewOrder}
            noValidate
          >
            {/* Contact information */}
            <section className="checkout-section">
              <h2>Contact information</h2>

              <div className="checkout-field-grid">
                <div className="checkout-field-full">
                  <CheckoutField
                    name="fullName"
                    label="Full name"
                    value={values.fullName}
                    onChange={updateField}
                    error={errors.fullName}
                    placeholder="Enter your full name"
                    autoComplete="name"
                    maxLength={100}
                  />
                </div>

                <CheckoutField
                  name="email"
                  label="Email address"
                  value={values.email}
                  onChange={updateField}
                  error={errors.email}
                  type="email"
                  placeholder="name@example.com"
                  autoComplete="email"
                  maxLength={254}
                />

                <CheckoutField
                  name="phone"
                  label="Mobile number"
                  value={values.phone}
                  onChange={updateField}
                  error={errors.phone}
                  type="tel"
                  placeholder="+91 9000000000"
                  autoComplete="tel"
                  inputMode="tel"
                  maxLength={20}
                />
              </div>
            </section>

            {/* Delivery address */}
            <section className="checkout-section">
              <h2>Delivery address</h2>

              <div className="checkout-field-grid">
                <div className="checkout-field-full">
                  <CheckoutField
                    name="address"
                    label="Street address"
                    value={values.address}
                    onChange={updateField}
                    error={errors.address}
                    placeholder="House number, street, area"
                    autoComplete="street-address"
                    maxLength={300}
                    multiline
                  />
                </div>

                <CheckoutField
                  name="city"
                  label="City or town"
                  value={values.city}
                  onChange={updateField}
                  error={errors.city}
                  placeholder="Enter city"
                  autoComplete="address-level2"
                  maxLength={100}
                />

                <CheckoutField
                  name="state"
                  label="State or union territory"
                  value={values.state}
                  onChange={updateField}
                  error={errors.state}
                  placeholder="Enter state"
                  autoComplete="address-level1"
                  maxLength={100}
                />

                <CheckoutField
                  name="pinCode"
                  label="PIN code"
                  value={values.pinCode}
                  onChange={updateField}
                  error={errors.pinCode}
                  placeholder="Six-digit PIN code"
                  autoComplete="postal-code"
                  inputMode="numeric"
                  maxLength={6}
                />

                <div className="checkout-field">
                  <label htmlFor="checkout-country">
                    Country
                  </label>

                  <input
                    id="checkout-country"
                    value="India"
                    autoComplete="country-name"
                    readOnly
                  />
                </div>
              </div>
            </section>

            {/* Delivery preferences */}
            <section className="checkout-section">
              <div className="checkout-section-heading">
                <Truck
                  size={22}
                  strokeWidth={1.6}
                  aria-hidden="true"
                />

                <h2>Delivery preferences</h2>
              </div>

              <div className="checkout-field-grid">
                <CheckoutField
                  name="deliveryDate"
                  label="Delivery date"
                  value={values.deliveryDate}
                  onChange={updateField}
                  error={errors.deliveryDate}
                  options={deliveryDates}
                  placeholder="Choose a date"
                />

                <CheckoutField
                  name="deliverySlot"
                  label="Preferred time slot"
                  value={values.deliverySlot}
                  onChange={updateField}
                  error={errors.deliverySlot}
                  options={DELIVERY_SLOTS}
                  placeholder="Choose a time slot"
                />
              </div>

              <p className="checkout-helper">
                Delivery dates and slots are simulated
                for this portfolio demonstration.
              </p>
            </section>

            {/* Payment methods */}
            <fieldset className="checkout-section checkout-payment">
              <legend>Payment method</legend>

              <p className="checkout-helper">
                Select a simulated payment option.
                No banking or card details are required.
              </p>

              <div className="checkout-payment-options">
                {PAYMENT_METHODS.map((method) => {
                  const Icon = paymentIcons[method.value];

                  const selected =
                    values.paymentMethod === method.value;

                  return (
                    <label
                      key={method.value}
                      className={
                        `checkout-payment-option ${
                          selected
                            ? 'checkout-payment-selected'
                            : ''
                        }`
                      }
                    >
                      <input
                        type="radio"
                        name="paymentMethod"
                        value={method.value}
                        checked={selected}
                        onChange={() =>
                          updateField(
                            'paymentMethod',
                            method.value
                          )
                        }
                        aria-invalid={
                          Boolean(errors.paymentMethod)
                        }
                        aria-describedby={
                          errors.paymentMethod
                            ? 'checkout-payment-error'
                            : undefined
                        }
                        required
                      />

                      <Icon
                        size={23}
                        strokeWidth={1.6}
                        aria-hidden="true"
                      />

                      <span>
                        <strong>{method.label}</strong>

                        <small>
                          {method.description}
                        </small>
                      </span>
                    </label>
                  );
                })}
              </div>

              {errors.paymentMethod && (
                <p
                  id="checkout-payment-error"
                  className="checkout-field-error"
                >
                  {errors.paymentMethod}
                </p>
              )}
            </fieldset>

            {hasErrors && (
              <p
                className="checkout-error-summary"
                role="alert"
              >
                Please correct the highlighted fields
                before continuing.
              </p>
            )}

            <button
              type="submit"
              className="checkout-primary-button checkout-review-button"
            >
              Review Order
              <ArrowRight size={19} />
            </button>

            <div
              className="checkout-review-feedback"
              role="status"
              aria-live="polite"
            >
              {isReviewed && (
                <div className="checkout-review-success">
                  <CircleCheck
                    size={24}
                    aria-hidden="true"
                  />

                  <div>
                    <strong>
                      Checkout details validated
                    </strong>

                    <p>
                      Your order is ready for the
                      demo payment step.
                    </p>
                  </div>
                </div>
              )}
            </div>

            {paymentError && (
              <p
                className="checkout-error-summary"
                role="alert"
                style={{ marginTop: 20 }}
              >
                {paymentError}
              </p>
            )}

            {isReviewed && (
              <button
                type="button"
                className="checkout-primary-button checkout-review-button"
                style={{ marginTop: 20 }}
                onClick={openPaymentDialog}
              >
                {values.paymentMethod === 'demo-cod'
                  ? 'Continue to Demo Order'
                  : 'Continue to Demo Payment'}

                <ArrowRight size={19} />
              </button>
            )}
          </form>

          {/* Order summary */}
          <aside
            className="checkout-summary"
            aria-labelledby="checkout-summary-title"
          >
            <h2 id="checkout-summary-title">
              Order summary
            </h2>

            <p className="checkout-summary-count">
              {totalQuantity}{' '}
              {totalQuantity === 1 ? 'item' : 'items'}
            </p>

            <div className="checkout-summary-items">
              {checkoutItems.map((item) => (
                <div
                  key={item.id}
                  className="checkout-summary-item"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    loading="lazy"
                    decoding="async"
                  />

                  <div className="checkout-summary-item-info">
                    <h3>{item.name}</h3>

                    <span>
                      Qty: {item.quantity}
                    </span>

                    <strong>
                      {formatCurrency(item.lineTotal)}
                    </strong>
                  </div>
                </div>
              ))}
            </div>

            <dl className="checkout-price-breakdown">
              <div>
                <dt>Subtotal</dt>
                <dd>
                  {formatCurrency(pricing.subtotal)}
                </dd>
              </div>

              <div className="checkout-discount">
                <dt>Coupon discount</dt>

                <dd>
                  -{formatCurrency(pricing.couponDiscount)}
                </dd>
              </div>

              <div>
                <dt>Delivery</dt>

                <dd>
                  {pricing.deliveryCharge === 0
                    ? 'FREE'
                    : formatCurrency(pricing.deliveryCharge)}
                </dd>
              </div>
            </dl>

            <div className="checkout-total">
              <strong>Order total</strong>

              <strong>
                {formatCurrency(pricing.total)}
              </strong>
            </div>

            {totalSavings + pricing.couponDiscount > 0 && (
              <p className="checkout-total-savings">
                You save{' '}
                {formatCurrency(
                  totalSavings + pricing.couponDiscount
                )}{' '}
                on this order.
              </p>
            )}

            <div className="checkout-demo-note">
              <ShieldCheck
                size={20}
                strokeWidth={1.7}
                aria-hidden="true"
              />

              <p>
                Portfolio demo only. No money is charged.
                Please use fictional contact and address details.
              </p>
            </div>

            <Link
              to="/cart"
              className="checkout-edit-cart"
            >
              Edit shopping cart
              <ArrowRight size={16} />
            </Link>
          </aside>
        </div>
      </div>

      <DemoPaymentDialog
        dialogRef={paymentDialogRef}
        paymentMethod={values.paymentMethod}
        total={pricing.total}
        onOutcome={handlePayment}
        onCancel={handleCancelPayment}
      />
    </main>
  );
}