import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

import {
  Flower2,
  Minus,
  Plus,
  ShoppingBag,
  RotateCcw,
  ArrowRight,
} from 'lucide-react';

import { useCart } from '../hooks/useCart';

import {
  getProductsByCategory,
} from '../services/productService';

import {
  getBouquetSummary,
} from '../utils/bouquetBuilder';

import {
  formatCurrency,
} from '../utils/formatCurrency';

import './BouquetBuilderPage.css';

const flowerProducts =
  getProductsByCategory('fresh-flowers');

export default function BouquetBuilderPage() {
  const navigate = useNavigate();

  const { cart, addToCart } = useCart();

  const [selection, setSelection] = useState({});

  const summary = getBouquetSummary(
    flowerProducts,
    selection,
    cart
  );

  function getRemainingStock(product) {
    const quantityInCart =
      cart.find(
        (item) => item.productId === product.id
      )?.quantity || 0;

    return Math.max(
      0,
      product.stock - quantityInCart
    );
  }

  function changeQuantity(product, change) {
    setSelection((currentSelection) => {
      const currentQuantity =
        currentSelection[product.id] || 0;

      const nextQuantity = Math.max(
        0,
        Math.min(
          currentQuantity + change,
          getRemainingStock(product)
        )
      );

      return {
        ...currentSelection,
        [product.id]: nextQuantity,
      };
    });
  }

  function handleAddBouquet() {
    if (!summary.canAddToCart) {
      return;
    }

    summary.lines.forEach((line) => {
      addToCart(
        line.product.id,
        line.quantity
      );
    });

    setSelection({});

    navigate('/cart');
  }

  return (
    <main className="bouquet-page">
      <div className="container">
        <header className="bouquet-header">
          <div className="bouquet-header-icon">
            <Flower2
              size={32}
              strokeWidth={1.5}
            />
          </div>

          <h1>Build your own bouquet.</h1>

          <p>
            Choose your favourite flower arrangements
            and create a combination that feels
            uniquely yours.
          </p>
        </header>

        <div className="bouquet-layout">
          <section
            className="bouquet-flower-section"
            aria-labelledby="bouquet-flower-heading"
          >
            <h2 id="bouquet-flower-heading">
              Choose your flowers
            </h2>

            <div className="bouquet-flower-grid">
              {flowerProducts.map((product) => {
                const quantity =
                  selection[product.id] || 0;

                const remainingStock =
                  getRemainingStock(product);

                return (
                  <article
                    key={product.id}
                    className={
                      `bouquet-flower-card ${
                        quantity > 0
                          ? 'bouquet-flower-selected'
                          : ''
                      }`
                    }
                  >
                    <Link
                      to={`/products/${product.slug}`}
                      className="bouquet-flower-image-link"
                    >
                      <img
                        src={product.image}
                        alt={product.name}
                        loading="lazy"
                        decoding="async"
                      />
                    </Link>

                    <div className="bouquet-flower-info">
                      <h3>{product.name}</h3>

                      <strong>
                        {formatCurrency(product.price)}
                      </strong>

                      <p
                        className={
                          remainingStock === 0
                            ? 'bouquet-unavailable'
                            : ''
                        }
                      >
                        {remainingStock === 0
                          ? 'Currently unavailable'
                          : `${remainingStock} additional units available`}
                      </p>

                      <div
                        className="bouquet-quantity-control"
                        aria-label={`Quantity of ${product.name}`}
                        role="group"
                      >
                        <button
                          type="button"
                          disabled={quantity === 0}
                          aria-label={`Remove one ${product.name}`}
                          onClick={() =>
                            changeQuantity(product, -1)
                          }
                        >
                          <Minus size={17} />
                        </button>

                        <output aria-live="polite">
                          {quantity}
                        </output>

                        <button
                          type="button"
                          disabled={
                            quantity >= remainingStock
                          }
                          aria-label={`Add one ${product.name}`}
                          onClick={() =>
                            changeQuantity(product, 1)
                          }
                        >
                          <Plus size={17} />
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </section>

          <aside
            className="bouquet-summary"
            aria-labelledby="bouquet-summary-title"
          >
            <h2 id="bouquet-summary-title">
              Your bouquet
            </h2>

            {summary.lines.length === 0 ? (
              <div className="bouquet-empty">
                <Flower2
                  size={44}
                  strokeWidth={1.3}
                />

                <p>
                  Select your favourite flowers
                  to start building your bouquet.
                </p>
              </div>
            ) : (
              <div className="bouquet-summary-items">
                {summary.lines.map((line) => (
                  <div
                    key={line.product.id}
                    className="bouquet-summary-item"
                  >
                    <img
                      src={line.product.image}
                      alt={line.product.name}
                    />

                    <div>
                      <h3>{line.product.name}</h3>

                      <span>
                        Quantity: {line.quantity}
                      </span>

                      <strong>
                        {formatCurrency(line.lineTotal)}
                      </strong>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {summary.errors.length > 0 && (
              <div
                className="bouquet-errors"
                role="alert"
              >
                {summary.errors.map((error, index) => (
                  <p key={`${error}-${index}`}>
                    {error}
                  </p>
                ))}
              </div>
            )}

            <div
              className="bouquet-total"
              aria-live="polite"
            >
              <div>
                <span>Bouquet subtotal</span>

                <small>
                  {summary.totalQuantity}{' '}
                  {summary.totalQuantity === 1
                    ? 'item'
                    : 'items'}
                </small>
              </div>

              <strong>
                {formatCurrency(summary.subtotal)}
              </strong>
            </div>

            <button
              type="button"
              className="bouquet-add-button"
              disabled={!summary.canAddToCart}
              onClick={handleAddBouquet}
            >
              <ShoppingBag size={19} />

              Add Bouquet to Cart
            </button>

            <button
              type="button"
              className="bouquet-reset-button"
              onClick={() => setSelection({})}
            >
              <RotateCcw size={16} />
              Start Again
            </button>

            <p className="bouquet-note">
              Your selection will be added as individual
              flower products. Coupons and delivery
              charges are calculated in the cart.
            </p>

            <Link
              to="/shop/flowers"
              className="bouquet-shop-link"
            >
              Explore all flowers

              <ArrowRight size={16} />
            </Link>
          </aside>
        </div>
      </div>
    </main>
  );
}