import { useState } from 'react';
import { Link } from 'react-router-dom';

import {
  Package,
  ArrowRight,
  ShoppingBag,
} from 'lucide-react';

import { readDemoOrders } from '../services/orderService';

import { formatCurrency } from '../utils/formatCurrency';

import { PAYMENT_METHODS } from '../utils/checkoutValidation';

import './OrdersPage.css';

export default function OrderHistoryPage() {
  const [orders] = useState(() => readDemoOrders());

  const totalOrders = orders.length;

  return (
    <main className="orders-page">
      <div className="container">
        <header className="orders-header">
          <h1>My Orders</h1>

          <p>
            Review your previous Bloomora demo purchases.
            Order history is stored locally in this browser.
          </p>
        </header>

        {totalOrders === 0 ? (
          <section className="orders-empty">
            <Package
              size={48}
              strokeWidth={1.3}
            />

            <h2>No orders yet</h2>

            <p>
              Your completed demo orders will appear here.
            </p>

            <Link
              to="/shop"
              className="orders-primary-button"
            >
              Explore Collection
              <ArrowRight size={18} />
            </Link>
          </section>
        ) : (
          <>
            <div className="orders-history-heading">
              <h2>Order history</h2>

              <span>
                {totalOrders}{' '}
                {totalOrders === 1 ? 'order' : 'orders'}
              </span>
            </div>

            <section
              className="orders-history-list"
              aria-label="Previous demo orders"
            >
              {orders.map((order) => {
                const paymentMethod = PAYMENT_METHODS.find(
                  (method) =>
                    method.value === order.paymentMethod
                )?.label;

                return (
                  <article
                    className="order-history-card"
                    key={order.id}
                  >
                    <div className="order-history-top">
                      <div className="order-history-reference">
                        <span>Order reference</span>

                        <strong>{order.id}</strong>
                      </div>

                      <span className="order-confirmed-badge">
                        Demo confirmed
                      </span>
                    </div>

                    <div className="order-history-meta">
                      <span>
                        {new Date(order.createdAt)
                          .toLocaleDateString('en-IN', {
                            day: 'numeric',
                            month: 'short',
                            year: 'numeric',
                          })}
                      </span>

                      <span>{paymentMethod}</span>

                      <span>
                        {order.totalQuantity}{' '}
                        {order.totalQuantity === 1
                          ? 'item'
                          : 'items'}
                      </span>
                    </div>

                    <div className="order-history-products">
                      {order.items.map((item) => (
                        <div key={item.productId}>
                          <ShoppingBag
                            size={17}
                            strokeWidth={1.5}
                            aria-hidden="true"
                          />

                          <span>
                            {item.name} × {item.quantity}
                          </span>
                        </div>
                      ))}
                    </div>

                    <div className="order-history-bottom">
                      <div>
                        <span>Order total</span>

                        <h3>
                          {formatCurrency(order.total)}
                        </h3>
                      </div>

                      <Link
                        to={`/orders/${encodeURIComponent(order.id)}`}
                        className="orders-secondary-button"
                        aria-label={`View order ${order.id}`}
                      >
                        View Order

                        <ArrowRight size={17} />
                      </Link>
                    </div>
                  </article>
                );
              })}
            </section>
          </>
        )}
      </div>
    </main>
  );
}