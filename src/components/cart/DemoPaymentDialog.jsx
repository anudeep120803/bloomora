import { CreditCard, X } from 'lucide-react';

import { formatCurrency } from '../../utils/formatCurrency';

import {
  PAYMENT_METHODS,
} from '../../utils/checkoutValidation';

import './DemoPaymentDialog.css';

export default function DemoPaymentDialog({
  dialogRef,
  paymentMethod,
  total,
  onOutcome,
  onCancel,
}) {
  const method = PAYMENT_METHODS.find(
    (item) => item.value === paymentMethod
  );

  const isCashOnDelivery =
    paymentMethod === 'demo-cod';

  return (
    <dialog
      ref={dialogRef}
      className="demo-payment-dialog"
      aria-labelledby="demo-payment-title"
      aria-describedby="demo-payment-note"
      onCancel={(event) => {
        event.preventDefault();
        onCancel();
      }}
    >
      <div className="demo-payment-content">
        <button
          type="button"
          className="demo-payment-close"
          aria-label="Cancel demo payment"
          onClick={onCancel}
        >
          <X size={22} />
        </button>

        <div className="demo-payment-icon">
          <CreditCard
            size={30}
            strokeWidth={1.5}
            aria-hidden="true"
          />
        </div>

        <h2 id="demo-payment-title">
          Demo Payment
        </h2>

        <p id="demo-payment-note">
          This is a payment simulation for Bloomora.
          No money will be charged.
        </p>

        <div className="demo-payment-details">
          <span>{method?.label}</span>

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
            {isCashOnDelivery
              ? 'Confirm Demo Order'
              : 'Simulate Successful Payment'}
          </button>

          {!isCashOnDelivery && (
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
      </div>
    </dialog>
  );
}