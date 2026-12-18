import { ExternalLink, ShieldCheck } from 'lucide-react';
import { getRazorpayPaymentUrl } from '../../utils/paymentProvider';
import './RazorpayTestPanel.css';

function RazorpayTestPanel() {
  const paymentUrl = getRazorpayPaymentUrl(
    import.meta.env.VITE_RAZORPAY_TEST_URL,
  );

  return (
    <section
      className="razorpay-test-panel"
      aria-labelledby="razorpay-test-title"
    >
      <div className="razorpay-test-heading">
        <h3 id="razorpay-test-title">
          Razorpay
        </h3>

        <span className="razorpay-test-badge">
          Test Mode
        </span>
      </div>

      <p className="razorpay-test-description">
        Explore a payment experience hosted by Razorpay.
      </p>

      <div className="razorpay-test-amount">
        <span>Sandbox payment amount</span>
        <strong>₹100</strong>
      </div>

      {paymentUrl ? (
        <a
          className="razorpay-test-button"
          href={paymentUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          Open Razorpay Test Checkout
          <ExternalLink size={17} aria-hidden="true" />
        </a>
      ) : (
        <div className="razorpay-test-unavailable">
          Hosted test checkout is not currently configured.
          You can still use Bloomora's demo payment options.
        </div>
      )}

      <div className="razorpay-test-notice">
        <ShieldCheck size={18} aria-hidden="true" />

        <p>
          Use fictional payment details only. This separate
          demonstration does not place a Bloomora order,
          change your cart or verify a payment.
        </p>
      </div>
    </section>
  );
}

export default RazorpayTestPanel;