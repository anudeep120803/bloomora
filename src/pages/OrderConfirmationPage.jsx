import { Link, useParams } from 'react-router-dom';

import {
  CircleCheck,
  ArrowRight,
  ShoppingBag,
  Truck,
} from 'lucide-react';

import { getDemoOrderById } from '../services/orderService';

import { formatCurrency } from '../utils/formatCurrency';

import {
  PAYMENT_METHODS,
  DELIVERY_SLOTS,
} from '../utils/checkoutValidation';

import './OrdersPage.css';

export default function OrderConfirmationPage() {
  const { orderId } = useParams();

  const order = getDemoOrderById(orderId);

  if (!order) {
    return (
      <main className="orders-page">
        <div className="container">
          <section className="orders-empty">
            <ShoppingBag
              size={44}
              strokeWidth={1.4}
            />

            <h1>Order not found</h1>

            <p>
              This demo order is not available in
              your current browser.
            </p>

            <Link
              to="/account"
              className="orders-primary-button"
            >
              View My Orders
              <ArrowRight size={18} />
            </Link>
          </section>
        </div>
      </main>
    );
  }

  const paymentMethod = PAYMENT_METHODS.find(
    (method) => method.value === order.paymentMethod
  )?.label;

  const deliverySlot = DELIVERY_SLOTS.find(
    (slot) => slot.value === order.deliverySlot
  )?.label;

  const deliveryDate = new Date(
    `${order.deliveryDate}T00:00:00`
  ).toLocaleDateString('en-IN', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

  const isCashOnDelivery =
    order.paymentStatus === 'payment-due';

  return (
    <main className="orders-page">
      <div className="container">
        <section className="order-confirmation-header">
          <div className="order-confirmation-icon">
            <CircleCheck
              size={48}
              strokeWidth={1.4}
              aria-hidden="true"
            />
          </div>

          <h1>Your demo order is confirmed!</h1>

          <p>
            Thank you for shopping with Bloomora.
            Your order record has been saved in this browser.
          </p>

          <span className="order-confirmed-badge">
            Demo order confirmed
          </span>
        </section>

        <div className="order-details-panel">
          <div className="order-details-heading">
            <div>
              <span>Order reference</span>

              <h2>{order.id}</h2>
            </div>

            <span className="order-confirmed-badge">
              {isCashOnDelivery
                ? 'Demo COD'
                : 'Demo payment successful'}
            </span>
          </div>

          <div className="order-information-grid">
            <div className="order-information">
              <span>Order date</span>

              <strong>
                {new Date(order.createdAt)
                  .toLocaleDateString('en-IN')}
              </strong>
            </div>

            <div className="order-information">
              <span>Payment method</span>

              <strong>{paymentMethod}</strong>
            </div>

            <div className="order-information">
              <span>Demo delivery date</span>

              <strong>{deliveryDate}</strong>
            </div>

            <div className="order-information">
              <span>Preferred delivery slot</span>

              <strong>{deliverySlot}</strong>
            </div>
          </div>

          <section className="order-products">
            <h3>Order items</h3>

            {order.items.map((item) => (
              <div
                key={item.productId}
                className="order-product-row"
              >
                <div>
                  <strong>{item.name}</strong>

                  <span>
                    {item.quantity} ×{' '}
                    {formatCurrency(item.unitPrice)}
                  </span>
                </div>

                <strong>
                  {formatCurrency(item.lineTotal)}
                </strong>
              </div>
            ))}
          </section>

          <dl className="order-price-breakdown">
            <div>
              <dt>Subtotal</dt>

              <dd>
                {formatCurrency(order.subtotal)}
              </dd>
            </div>

            <div>
              <dt>Coupon discount</dt>

              <dd>
                -{formatCurrency(order.couponDiscount)}
              </dd>
            </div>

            <div>
              <dt>Delivery</dt>

              <dd>
                {order.deliveryCharge === 0
                  ? 'FREE'
                  : formatCurrency(order.deliveryCharge)}
              </dd>
            </div>
          </dl>

          <div className="order-total-row">
            <strong>Order total</strong>

            <strong>
              {formatCurrency(order.total)}
            </strong>
          </div>

          <div className="order-demo-notice">
            <Truck
              size={22}
              strokeWidth={1.6}
              aria-hidden="true"
            />

            <p>
              This is a portfolio demonstration.
              No actual payment, shipment or delivery
              will take place.
            </p>
          </div>
        </div>

        <div className="order-confirmation-actions">
          <Link
            to="/account"
            className="orders-primary-button"
          >
            View My Orders

            <ArrowRight size={18} />
          </Link>

          <Link
            to="/shop"
            className="orders-secondary-button"
          >
            Continue Shopping
          </Link>
        </div>
      </div>
    </main>
  );
}