import { Link } from 'react-router-dom';

import {
  X,
  ShoppingBag,
  Truck,
  ArrowRight,
} from 'lucide-react';

import CartItem from './CartItem';

import { useCart } from '../../hooks/useCart';
import { formatCurrency } from '../../utils/formatCurrency';

import {
  getDeliveryProgress,
} from '../../utils/delivery';

import './CartDrawer.css';

function CartDrawer({ dialogRef }) {
  const {
    items,
    totalQuantity,
    subtotal,
    totalSavings,
  } = useCart();

  const {
    amountRemaining,
    progress,
    qualifiesForFreeDelivery,
  } = getDeliveryProgress(subtotal);

  function closeDrawer() {
    dialogRef.current?.close();
  }

  function handleBackdropClick(event) {
    if (event.target === event.currentTarget) {
      closeDrawer();
    }
  }

  return (
    <dialog
      ref={dialogRef}
      id="shopping-cart-drawer"
      className="cart-drawer"
      aria-labelledby="cart-drawer-heading"
      onClick={handleBackdropClick}
    >
      <div className="cart-drawer-content">
        {/* Drawer header */}
        <header className="cart-drawer-header">
          <div>
            <h2 id="cart-drawer-heading">
              Your bag ({totalQuantity})
            </h2>

            <p>
              Your little collection of nature.
            </p>
          </div>

          <button
            type="button"
            className="cart-drawer-close"
            aria-label="Close shopping cart"
            onClick={closeDrawer}
          >
            <X size={24} aria-hidden="true" />
          </button>
        </header>

        {items.length === 0 ? (
          /* Empty cart */
          <div className="cart-drawer-empty">
            <div className="cart-empty-icon">
              <ShoppingBag
                size={40}
                strokeWidth={1.3}
                aria-hidden="true"
              />
            </div>

            <h3>Your bag is empty.</h3>

            <p>
              Discover fresh flowers and beautiful
              plants for your favourite spaces.
            </p>

            <Link
              to="/shop"
              className="drawer-primary-button"
              onClick={closeDrawer}
            >
              Explore Collection

              <ArrowRight
                size={18}
                aria-hidden="true"
              />
            </Link>
          </div>
        ) : (
          <>
            {/* Free delivery progress */}
            <div className="drawer-delivery">
              <div className="drawer-delivery-message">
                <Truck size={21} aria-hidden="true" />

                <p aria-live="polite">
                  {qualifiesForFreeDelivery
                    ? "You've unlocked free delivery!"
                    : `Add ${formatCurrency(amountRemaining)} more to unlock free delivery.`}
                </p>
              </div>

              <progress
                className="drawer-delivery-progress"
                value={progress}
                max={100}
                aria-label="Progress towards free delivery"
              />
            </div>

            {/* Scrollable product list */}
            <div className="cart-drawer-items">
              {items.map((item) => (
                <CartItem
                  key={item.productId}
                  item={item}
                  onNavigate={closeDrawer}
                />
              ))}
            </div>

            {/* Cart summary */}
            <footer className="cart-drawer-summary">
              {totalSavings > 0 && (
                <div className="drawer-savings-row">
                  <span>Your savings</span>

                  <strong>
                    {formatCurrency(totalSavings)}
                  </strong>
                </div>
              )}

              <div
                className="drawer-subtotal-row"
                aria-live="polite"
              >
                <span>Subtotal</span>

                <strong>
                  {formatCurrency(subtotal)}
                </strong>
              </div>

              <p className="drawer-summary-note">
                Delivery charges are calculated at checkout.
              </p>

              <Link
                to="/cart"
                className="drawer-primary-button"
                onClick={closeDrawer}
              >
                View Shopping Cart

                <ArrowRight
                  size={18}
                  aria-hidden="true"
                />
              </Link>

              <button
                type="button"
                className="drawer-continue-button"
                onClick={closeDrawer}
              >
                Continue Shopping
              </button>
            </footer>
          </>
        )}
      </div>
    </dialog>
  );
}

export default CartDrawer;