import { CreditCard, X } from 'lucide-react';
import { formatCurrency } from '../../utils/formatCurrency';
import { PAYMENT_METHODS } from '../../utils/checkoutValidation';
import RazorpayTestPanel from './RazorpayTestPanel';
import './DemoPaymentDialog.css';

function DemoPaymentDialog({
  dialogRef,
  paymentMethod,
  total,
  onOutcome,
  onCancel,
}) {
  const method = PAYMENT_METHODS.find(
    (item) => item.value === paymentMethod,
  );

  const isCOD = paymentMethod === 'demo-cod';

  function handleCancel(event) {
    event.preventDefault();
    onCancel();
  }

  return (
    <dialog
      ref={dialogRef}
      className="demo-payment-dialog"
      aria-labelledby="demo-payment-title"
      aria-describedby="demo-payment-note"
      onCancel={handleCancel}
    >
      <div className="demo-payment-content">
        <button
          type="button"
          className="demo-payment-close"
          aria-label="Close payment dialog"
          onClick={onCancel}
        >
          <X size={22} aria-hidden="true" />
        </button>

        <div className="demo-payment-icon">
          <CreditCard size={30} aria-hidden="true" />
        </div>

        <h2 id="demo-payment-title">
          Demo Payment
        </h2>

        <p id="demo-payment-note">
          This is a payment simulation for Bloomora.
          No money will be charged.
        </p>

        <div className="demo-payment-details">
          <p>
            {method?.label || 'Demo Payment'}
          </p>

          <strong>
            {formatCurrency(total)}
          </strong>
        </div>

        <div className="demo-payment-actions">
          <button
            type="button"
            className="demo-payment-success-button"
            onClick={() => onOutcome('success')}
          >
            {isCOD
              ? 'Confirm Demo Order'
              : 'Simulate Successful Payment'}
          </button>

          {!isCOD && (
            <button
              type="button"
              className="demo-payment-failure-button"
              onClick={() => onOutcome('failed')}
            >
              Simulate Failed Payment
            </button>
          )}

          <button
            type="button"
            className="demo-payment-cancel-button"
            onClick={onCancel}
          >
            Cancel
          </button>
        </div>

        {!isCOD && <RazorpayTestPanel />}
      </div>
    </dialog>
  );
}

export default DemoPaymentDialog;