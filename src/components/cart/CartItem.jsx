import { Link } from 'react-router-dom';
import { Minus, Plus, Trash2 } from 'lucide-react';

import { useCart } from '../../hooks/useCart';
import { formatCurrency } from '../../utils/formatCurrency';

import './CartItem.css';

function CartItem({ item, onNavigate }) {
  const { updateQuantity, removeFromCart } = useCart();

  const {
    product,
    productId,
    quantity,
    lineTotal,
  } = item;

  const productPath = `/products/${product.slug}`;

  return (
    <article className="cart-item">
      <Link
        to={productPath}
        className="cart-item-image"
        aria-label={`View ${product.name}`}
        onClick={onNavigate}
      >
        <img
          src={product.image}
          alt={product.name}
        />
      </Link>

      <div className="cart-item-content">
        <span className="cart-item-category">
          {product.categoryName}
        </span>

        <Link
          to={productPath}
          className="cart-item-name"
          onClick={onNavigate}
        >
          {product.name}
        </Link>

        <p className="cart-item-unit-price">
          {formatCurrency(product.price)} each
        </p>

        <div className="cart-item-controls">
          <div
            className="cart-item-quantity"
            role="group"
            aria-label={`Quantity for ${product.name}`}
          >
            <button
              type="button"
              aria-label={`Decrease ${product.name} quantity`}
              disabled={quantity <= 1}
              onClick={() =>
                updateQuantity(productId, quantity - 1)
              }
            >
              <Minus size={15} aria-hidden="true" />
            </button>

            <output aria-live="polite">
              {quantity}
            </output>

            <button
              type="button"
              aria-label={`Increase ${product.name} quantity`}
              disabled={quantity >= product.stock}
              onClick={() =>
                updateQuantity(productId, quantity + 1)
              }
            >
              <Plus size={15} aria-hidden="true" />
            </button>
          </div>

          <button
            type="button"
            className="cart-item-remove"
            aria-label={`Remove ${product.name}`}
            onClick={() => removeFromCart(productId)}
          >
            <Trash2 size={17} aria-hidden="true" />
          </button>
        </div>

        {quantity >= product.stock && (
          <p className="cart-item-stock-note">
            Stock limit reached
          </p>
        )}

        <strong className="cart-item-total">
          {formatCurrency(lineTotal)}
        </strong>
      </div>
    </article>
  );
}

export default CartItem;