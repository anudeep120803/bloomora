import {
  ArrowLeft,
  CreditCard,
  ShieldCheck,
  FlaskConical,
  Server,
} from 'lucide-react';

import { Link } from 'react-router-dom';
import RazorpayTestPanel from '../components/cart/RazorpayTestPanel';
import './PaymentSandboxPage.css';

function PaymentSandboxPage() {
  return (
    <main className="payment-sandbox-page">
      <div className="payment-sandbox-container">

        <Link
          to="/"
          className="payment-sandbox-back"
        >
          <ArrowLeft size={18} aria-hidden="true" />
          Back to Home
        </Link>

        <header className="payment-sandbox-header">
          <span className="payment-sandbox-eyebrow">
            <FlaskConical size={17} aria-hidden="true" />
            PAYMENT SANDBOX
          </span>

          <h1>Explore our payment experience.</h1>

          <p>
            A demonstration of third-party payment
            integration using Razorpay's test environment.
            No commercial transactions take place here.
          </p>
        </header>

        <div className="payment-sandbox-grid">

          <section
            className="payment-sandbox-card"
            aria-labelledby="provider-checkout-heading"
          >
            <div className="payment-sandbox-icon">
              <CreditCard size={28} aria-hidden="true" />
            </div>

            <h2 id="provider-checkout-heading">
              Hosted payment checkout
            </h2>

            <p>
              Explore the Razorpay checkout using a
              separately configured sandbox payment link.
            </p>

            <RazorpayTestPanel />
          </section>

          <section
            className="payment-sandbox-information"
            aria-labelledby="sandbox-information-heading"
          >
            <h2 id="sandbox-information-heading">
              How it works
            </h2>

            <article className="payment-sandbox-feature">
              <FlaskConical size={24} aria-hidden="true" />

              <div>
                <h3>Test environment</h3>
                <p>
                  The hosted checkout uses a fixed
                  ₹100 test payment request.
                </p>
              </div>
            </article>

            <article className="payment-sandbox-feature">
              <ShieldCheck size={24} aria-hidden="true" />

              <div>
                <h3>No real transactions</h3>
                <p>
                  Use fictional test credentials only.
                  This demonstration does not charge
                  customers or create Bloomora orders.
                </p>
              </div>
            </article>

            <article className="payment-sandbox-feature">
              <Server size={24} aria-hidden="true" />

              <div>
                <h3>Frontend architecture</h3>
                <p>
                  Production payments would require
                  backend order creation, secure signature
                  verification and payment status validation.
                </p>
              </div>
            </article>

            <div className="payment-sandbox-footer">
              <p>
                To experience Bloomora's complete shopping
                workflow, use our simulated customer checkout.
              </p>

              <Link
                to="/shop"
                className="payment-sandbox-shop-link"
              >
                Explore Collection
              </Link>
            </div>

          </section>

        </div>
      </div>
    </main>
  );
}

export default PaymentSandboxPage;