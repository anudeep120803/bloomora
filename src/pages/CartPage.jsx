import { useState } from 'react';
import { Link } from 'react-router-dom';

import {
  ChevronRight,
  ShoppingBag,
  ArrowLeft,
  ArrowRight,
  Truck,
  Tag,
  X,
  CircleCheck,
} from 'lucide-react';

import CartItem from '../components/cart/CartItem';

import { useCart } from '../hooks/useCart';

import {
  formatCurrency,
} from '../utils/formatCurrency';

import { coupons } from '../utils/cartPricing';

import './CartPage.css';
import './CartCheckout.css';

function CartPage() {
  const {
    items,
    totalQuantity,
    totalSavings,
    pricing,
    couponCode,
    applyCoupon,
    removeCoupon,
    clearCart,
  } = useCart();

  const [couponInput, setCouponInput] =
    useState('');

  const [couponError, setCouponError] =
    useState('');

  const {
    subtotal,
    couponDiscount,
    deliveryCharge,
    total,
    couponResult,
    progress,
    amountRemaining,
    qualifiesForFreeDelivery,
  } = pricing;

  const combinedSavings =
    totalSavings + couponDiscount;

  function handleApplyCoupon(event) {
    event.preventDefault();

    const result = applyCoupon(couponInput);

    if (result.valid) {
      setCouponError('');
      setCouponInput('');
    } else {
      setCouponError(result.message);
    }
  }

  function handleRemoveCoupon() {
    removeCoupon();
    setCouponInput('');
    setCouponError('');
  }

  function handleClearCart() {
    clearCart();
    setCouponInput('');
    setCouponError('');
  }

  return (
    <main className="shopping-cart-page">
      <div className="container">

        {/* Breadcrumbs */}
        <nav
          className="cart-breadcrumb"
          aria-label="Breadcrumb"
        >
          <Link to="/">Home</Link>

          <ChevronRight
            size={14}
            aria-hidden="true"
          />

          <span aria-current="page">
            Shopping Cart
          </span>
        </nav>

        <header className="cart-page-header">
          <h1>Your shopping bag.</h1>

          <p aria-live="polite">
            {totalQuantity}{' '}
            {totalQuantity === 1 ? 'item' : 'items'}
            {' '}in your cart
          </p>
        </header>

        {items.length === 0 ? (

          /* Empty cart */
          <section className="cart-page-empty">
            <div className="cart-page-empty-icon">
              <ShoppingBag
                size={44}
                strokeWidth={1.3}
                aria-hidden="true"
              />
            </div>

            <h2>Your bag is waiting to bloom.</h2>

            <p>
              Discover beautiful flowers, happy
              plants and thoughtful essentials
              for your home.
            </p>

            <Link
              to="/shop"
              className="cart-primary-button"
            >
              Explore Collection

              <ArrowRight
                size={18}
                aria-hidden="true"
              />
            </Link>
          </section>

        ) : (

          <div className="cart-page-layout">

            {/* Main cart area */}
            <section
              className="cart-page-main"
              aria-label="Shopping cart products"
            >

              {/* Delivery progress */}
              <div className="cart-delivery-banner">
                <div className="cart-delivery-message">
                  <Truck
                    size={24}
                    strokeWidth={1.6}
                    aria-hidden="true"
                  />

                  <span aria-live="polite">
                    {qualifiesForFreeDelivery
                      ? "You've unlocked free delivery!"
                      : `Add ${formatCurrency(amountRemaining)} more to unlock free delivery.`}
                  </span>
                </div>

                <progress
                  className="cart-delivery-progress"
                  value={progress}
                  max={100}
                  aria-label="Progress towards free delivery"
                />
              </div>

              {/* Products */}
              <div className="cart-page-item-heading">
                <h2>Your items</h2>

                <span>
                  {items.length}{' '}
                  {items.length === 1
                    ? 'product'
                    : 'products'}
                </span>
              </div>

              <div className="cart-page-items">
                {items.map((item) => (
                  <CartItem
                    key={item.productId}
                    item={item}
                  />
                ))}
              </div>

              {/* Cart actions */}
              <div className="cart-page-actions">
                <Link
                  to="/shop"
                  className="cart-continue-shopping"
                >
                  <ArrowLeft
                    size={18}
                    aria-hidden="true"
                  />

                  Continue Shopping
                </Link>

                <button
                  type="button"
                  className="cart-clear-button"
                  onClick={handleClearCart}
                >
                  Clear Cart
                </button>
              </div>
            </section>

            {/* Order summary */}
            <aside
              className="cart-order-summary"
              aria-labelledby="order-summary-heading"
            >
              <h2 id="order-summary-heading">
                Order summary
              </h2>

              {/* Coupon form */}
              <form
                className="cart-coupon-form"
                onSubmit={handleApplyCoupon}
              >
                <label htmlFor="cart-coupon-code">
                  <Tag
                    size={17}
                    aria-hidden="true"
                  />

                  Coupon code
                </label>

                <div className="cart-coupon-input-row">
                  <input
                    id="cart-coupon-code"
                    type="text"
                    value={couponInput}
                    maxLength={30}
                    placeholder="Enter coupon code"
                    autoComplete="off"
                    aria-invalid={Boolean(couponError)}
                    onChange={(event) => {
                      setCouponInput(event.target.value);
                      setCouponError('');
                    }}
                  />

                  <button type="submit">
                    Apply
                  </button>
                </div>

                {couponError && (
                  <p
                    className="cart-coupon-error"
                    role="alert"
                  >
                    {couponError}
                  </p>
                )}
              </form>

              {/* Applied coupon */}
              {couponCode && (
                <div
                  className={
                    `cart-applied-coupon ${
                      couponResult.valid
                        ? 'coupon-success'
                        : 'coupon-inactive'
                    }`
                  }
                >
                  <div className="cart-applied-coupon-info">
                    <span>
                      {couponResult.valid && (
                        <CircleCheck
                          size={17}
                          aria-hidden="true"
                        />
                      )}

                      <strong>{couponCode}</strong>
                    </span>

                    <p role="status">
                      {couponResult.valid
                        ? `${formatCurrency(couponDiscount)} coupon discount applied`
                        : couponResult.message}
                    </p>
                  </div>

                  <button
                    type="button"
                    aria-label="Remove applied coupon"
                    onClick={handleRemoveCoupon}
                  >
                    <X
                      size={18}
                      aria-hidden="true"
                    />
                  </button>
                </div>
              )}

              {/* Available demonstration coupons */}
              <details className="cart-available-coupons">
                <summary>
                  Available demo offers
                </summary>

                <div className="cart-coupon-list">
                  {coupons.map((coupon) => (
                    <div
                      className="cart-offer"
                      key={coupon.code}
                    >
                      <div>
                        <strong>{coupon.code}</strong>

                        <p>{coupon.description}</p>

                        <small>
                          Minimum purchase:{' '}
                          {formatCurrency(
                            coupon.minimumSubtotal
                          )}
                        </small>
                      </div>

                      <button
                        type="button"
                        onClick={() => {
                          setCouponInput(coupon.code);
                          setCouponError('');
                        }}
                      >
                        Use code
                      </button>
                    </div>
                  ))}
                </div>
              </details>

              {/* Price breakdown */}
              <dl className="cart-price-breakdown">
                <div>
                  <dt>Subtotal</dt>

                  <dd>
                    {formatCurrency(subtotal)}
                  </dd>
                </div>

                {couponDiscount > 0 && (
                  <div className="cart-discount-row">
                    <dt>Coupon discount</dt>

                    <dd>
                      −{formatCurrency(couponDiscount)}
                    </dd>
                  </div>
                )}

                <div>
                  <dt>Delivery</dt>

                  <dd
                    className={
                      deliveryCharge === 0
                        ? 'cart-free-delivery'
                        : ''
                    }
                  >
                    {deliveryCharge === 0
                      ? 'FREE'
                      : formatCurrency(deliveryCharge)}
                  </dd>
                </div>
              </dl>

              {/* Final total */}
              <div
                className="cart-final-total"
                aria-live="polite"
              >
                <span>Estimated total</span>

                <strong>
                  {formatCurrency(total)}
                </strong>
              </div>

              {combinedSavings > 0 && (
                <p className="cart-total-savings">
                  You're saving{' '}
                  <strong>
                    {formatCurrency(combinedSavings)}
                  </strong>
                  {' '}on this order.
                </p>
              )}

              {/* Proceed to Checkout */}
              <Link
                to="/checkout"
                className="cart-primary-button cart-proceed-checkout"
              >
                Proceed to Checkout

                <ArrowRight
                  size={19}
                  aria-hidden="true"
                />
              </Link>

              <p className="cart-checkout-note">
                Review your delivery information and
                choose a demo payment method.
              </p>

              <p className="cart-demo-disclaimer">
                Demo store. No real payments or
                commercial transactions.
              </p>
            </aside>
          </div>
        )}
      </div>
    </main>
  );
}

export default CartPage;