import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';

import {
  ChevronRight,
  Star,
  Minus,
  Plus,
  Sun,
  Droplets,
  Sprout,
  Ruler,
  ArrowRight,
  Leaf,
  ShoppingBag,
  CircleCheck,
} from 'lucide-react';

import ProductCard from '../components/product/ProductCard';
import WishlistButton from '../components/product/WishlistButton';

import {
  getProductBySlug,
  getProductsByCategory,
} from '../services/productService';

import {
  lightOptions,
  careOptions,
  sizeOptions,
} from '../data/filterOptions';

import { spaces } from '../data/spaces';
import { formatCurrency } from '../utils/formatCurrency';
import { useCart } from '../hooks/useCart';

import './ProductDetailsPage.css';
import './ProductPurchase.css';
import './ProductWishlist.css';

function getLabel(options, value) {
  return options.find(
    (option) => option.value === value
  )?.label || value;
}

function CareCard({ icon: Icon, title, description }) {
  return (
    <div className="product-care-card">
      <Icon
        size={28}
        strokeWidth={1.5}
        aria-hidden="true"
      />

      <h3>{title}</h3>
      <p>{description}</p>
    </div>
  );
}

function ProductDetails({ product }) {
  const {
    id,
    name,
    category,
    categoryName,
    image,
    description,
    price,
    originalPrice,
    rating,
    reviewCount,
    stock,
    badge,
    isPlant,
    lightLevels,
    careLevel,
    size,
    watering,
  } = product;

  // Read shared shopping cart information.
  const { cart, addToCart } = useCart();

  const quantityInCart =
    cart.find(
      (item) => item.productId === id
    )?.quantity || 0;

  const remainingStock = Math.max(
    0,
    stock - quantityInCart
  );

  const isAvailable = stock > 0;
  const canAddToCart = remainingStock > 0;

  const [selectedQuantity, setSelectedQuantity] =
    useState(1);

  const [feedback, setFeedback] = useState('');

  // Keep the displayed quantity within available limits.
  const quantity = Math.min(
    selectedQuantity,
    remainingStock
  );

  const hasDiscount = originalPrice > price;

  const savings = hasDiscount
    ? originalPrice - price
    : 0;

  const discountPercentage = hasDiscount
    ? Math.round((savings / originalPrice) * 100)
    : 0;

  const subtotal = price * quantity;

  const categoryPath = `/shop?category=${category}`;

  const relatedProducts = getProductsByCategory(category)
    .filter((item) => item.id !== id)
    .slice(0, 3);

  const suitableSpaces = product.spaces.map(
    (spaceSlug) =>
      spaces.find(
        (space) => space.slug === spaceSlug
      )?.name || spaceSlug
  );

  function increaseQuantity() {
    setSelectedQuantity((previous) =>
      Math.min(previous + 1, remainingStock)
    );

    setFeedback('');
  }

  function decreaseQuantity() {
    setSelectedQuantity((previous) =>
      Math.max(
        Math.min(previous, remainingStock) - 1,
        1
      )
    );

    setFeedback('');
  }

  function handleAddToCart() {
    if (
      !canAddToCart ||
      quantity < 1 ||
      quantity > remainingStock
    ) {
      return;
    }

    addToCart(id, quantity);

    setFeedback(
      `${quantity} ${
        quantity === 1 ? 'item' : 'items'
      } added to your cart.`
    );

    setSelectedQuantity(1);
  }

  return (
    <main className="product-details-page">
      <div className="container">

        {/* Breadcrumb navigation */}
        <nav
          className="product-breadcrumb"
          aria-label="Breadcrumb"
        >
          <Link to="/">Home</Link>

          <ChevronRight
            size={14}
            aria-hidden="true"
          />

          <Link to="/shop">Shop All</Link>

          <ChevronRight
            size={14}
            aria-hidden="true"
          />

          <Link to={categoryPath}>
            {categoryName}
          </Link>

          <ChevronRight
            size={14}
            aria-hidden="true"
          />

          <span aria-current="page">{name}</span>
        </nav>

        {/* Main product layout */}
        <section
          className="product-details-layout"
          aria-labelledby="product-name"
        >
          <div className="product-detail-visual">
            <div className="product-detail-image-wrap">
              <img
                src={image}
                alt={name}
                className="product-detail-image"
                fetchPriority="high"
                decoding="async"
              />

              {/* Reusable Wishlist Button */}
              <WishlistButton product={product} />

              {(!isAvailable || badge) && (
                <span className="product-detail-badge">
                  {isAvailable ? badge : 'Out of Stock'}
                </span>
              )}
            </div>

            <p className="product-image-note">
              Product photography is illustrative.
              Actual appearance may vary.
            </p>
          </div>

          <div className="product-detail-info">
            <Link
              to={categoryPath}
              className="product-detail-category"
            >
              {categoryName}
            </Link>

            <h1 id="product-name">{name}</h1>

            {/* Rating */}
            <div className="product-detail-rating">
              <Star
                size={17}
                fill="currentColor"
                aria-hidden="true"
              />

              <strong>{rating.toFixed(1)}</strong>

              <span>({reviewCount} demo reviews)</span>
            </div>

            {/* Pricing */}
            <div className="product-detail-pricing">
              <span className="detail-current-price">
                {formatCurrency(price)}
              </span>

              {hasDiscount && (
                <>
                  <s className="detail-original-price">
                    {formatCurrency(originalPrice)}
                  </s>

                  <span className="detail-discount">
                    {discountPercentage}% off
                  </span>
                </>
              )}
            </div>

            {hasDiscount && (
              <p className="product-savings">
                You save {formatCurrency(savings)}
                {' '}per item.
              </p>
            )}

            {/* Stock availability */}
            <div
              className={
                `product-stock-status ${
                  isAvailable
                    ? 'stock-available'
                    : 'stock-unavailable'
                }`
              }
            >
              <span
                className="stock-status-dot"
                aria-hidden="true"
              />

              {isAvailable
                ? `In stock — ${stock} available`
                : 'Currently out of stock'}
            </div>

            <p className="product-detail-description">
              {description}
            </p>

            {/* Shopping controls */}
            {isAvailable ? (
              <div className="product-purchase-panel">

                {quantityInCart > 0 && (
                  <div className="product-in-cart-note">
                    <ShoppingBag
                      size={17}
                      aria-hidden="true"
                    />

                    <span>
                      {quantityInCart}{' '}
                      {quantityInCart === 1
                        ? 'item'
                        : 'items'} already in your cart
                    </span>
                  </div>
                )}

                <div className="quantity-heading">
                  <h2>Quantity</h2>

                  <span>
                    {remainingStock} additional
                    units available
                  </span>
                </div>

                <div
                  className="product-quantity-control"
                  role="group"
                  aria-label="Product quantity"
                >
                  <button
                    type="button"
                    aria-label="Decrease quantity"
                    onClick={decreaseQuantity}
                    disabled={
                      quantity <= 1 || !canAddToCart
                    }
                  >
                    <Minus
                      size={18}
                      aria-hidden="true"
                    />
                  </button>

                  <output aria-live="polite">
                    {quantity}
                  </output>

                  <button
                    type="button"
                    aria-label="Increase quantity"
                    onClick={increaseQuantity}
                    disabled={
                      quantity >= remainingStock
                    }
                  >
                    <Plus
                      size={18}
                      aria-hidden="true"
                    />
                  </button>
                </div>

                {/* Selected subtotal */}
                <div
                  className="product-subtotal"
                  aria-live="polite"
                >
                  <div>
                    <span>Subtotal</span>

                    <small>
                      {quantity}{' '}
                      {quantity === 1
                        ? 'item'
                        : 'items'}
                    </small>
                  </div>

                  <strong>
                    {formatCurrency(subtotal)}
                  </strong>
                </div>

                {/* Add to Cart */}
                <button
                  type="button"
                  className="product-add-to-cart"
                  onClick={handleAddToCart}
                  disabled={!canAddToCart}
                >
                  <ShoppingBag
                    size={20}
                    strokeWidth={1.7}
                    aria-hidden="true"
                  />

                  {canAddToCart
                    ? 'Add to Cart'
                    : 'Stock Limit Reached'}
                </button>

                {!canAddToCart && (
                  <p className="product-stock-limit">
                    All available units of this product
                    are already in your cart.
                  </p>
                )}

                {/* Purchase feedback */}
                <div
                  className="product-cart-feedback"
                  role="status"
                  aria-atomic="true"
                >
                  {feedback && (
                    <div className="product-success-message">
                      <CircleCheck
                        size={19}
                        aria-hidden="true"
                      />

                      <span>{feedback}</span>
                    </div>
                  )}
                </div>

                {quantityInCart > 0 && (
                  <Link
                    to="/cart"
                    className="product-view-cart"
                  >
                    View Shopping Cart

                    <ArrowRight
                      size={17}
                      aria-hidden="true"
                    />
                  </Link>
                )}

                <p className="product-cart-note">
                  Demo shopping experience.
                  No real transactions are processed.
                </p>
              </div>
            ) : (
              <div className="product-unavailable-panel">
                <h2>Temporarily unavailable</h2>

                <p>
                  Explore other products in this collection
                  while this item is unavailable.
                </p>

                <button
                  type="button"
                  className="product-add-to-cart"
                  disabled
                >
                  <ShoppingBag
                    size={20}
                    aria-hidden="true"
                  />

                  Out of Stock
                </button>
              </div>
            )}

            <Link
              to={categoryPath}
              className="product-continue-shopping"
            >
              Explore this collection

              <ArrowRight
                size={18}
                aria-hidden="true"
              />
            </Link>

            {/* Expandable information */}
            <div className="product-information-list">
              <details>
                <summary>Product information</summary>

                <dl className="product-specifications">
                  <div>
                    <dt>Product ID</dt>
                    <dd>{id}</dd>
                  </div>

                  <div>
                    <dt>Category</dt>
                    <dd>{categoryName}</dd>
                  </div>

                  <div>
                    <dt>Product type</dt>

                    <dd>
                      {isPlant ? 'Living plant' : categoryName}
                    </dd>
                  </div>

                  {isPlant && size && (
                    <div>
                      <dt>Plant size</dt>

                      <dd>
                        {getLabel(sizeOptions, size)}
                      </dd>
                    </div>
                  )}
                </dl>
              </details>

              {isPlant && (
                <details>
                  <summary>Suitable spaces</summary>

                  <p>
                    {suitableSpaces.length > 0
                      ? suitableSpaces.join(', ')
                      : 'See the plant care guidance.'}
                  </p>
                </details>
              )}

              <details>
                <summary>Delivery and ordering</summary>

                <p>
                  Bloomora is a frontend portfolio
                  demonstration. Delivery, stock and
                  pricing are simulated.
                  No real orders are processed.
                </p>
              </details>
            </div>
          </div>
        </section>

        {/* Plant care information */}
        {isPlant && (
          <section
            className="product-care-section"
            aria-labelledby="product-care-heading"
          >
            <span className="eyebrow">
              A LITTLE LOVE GOES A LONG WAY
            </span>

            <h2 id="product-care-heading">
              Help your plant thrive.
            </h2>

            <p className="product-care-intro">
              Get to know the basic needs of
              your new green companion.
            </p>

            <div className="product-care-grid">
              <CareCard
                icon={Sun}
                title="Sunlight"
                description={lightLevels
                  .map((level) =>
                    getLabel(lightOptions, level)
                  )
                  .join(' / ')}
              />

              <CareCard
                icon={Droplets}
                title="Watering"
                description={watering}
              />

              <CareCard
                icon={Sprout}
                title="Care Level"
                description={
                  getLabel(careOptions, careLevel)
                }
              />

              <CareCard
                icon={Ruler}
                title="Plant Size"
                description={
                  getLabel(sizeOptions, size)
                }
              />
            </div>

            <div className="product-care-note">
              <Leaf
                size={17}
                aria-hidden="true"
              />

              <p>
                Care requirements can vary with
                climate, lighting and growing conditions.
              </p>
            </div>
          </section>
        )}

        {/* Related products */}
        {relatedProducts.length > 0 && (
          <section
            className="related-products-section"
            aria-labelledby="related-products-heading"
          >
            <div className="related-products-header">
              <div>
                <span className="eyebrow">
                  MORE TO DISCOVER
                </span>

                <h2 id="related-products-heading">
                  You might also love.
                </h2>

                <p>Explore more from this collection.</p>
              </div>

              <Link
                to={categoryPath}
                className="related-view-all"
              >
                View collection

                <ArrowRight
                  size={17}
                  aria-hidden="true"
                />
              </Link>
            </div>

            <div className="related-products-grid">
              {relatedProducts.map((item) => (
                <ProductCard
                  key={item.id}
                  product={item}
                />
              ))}
            </div>
          </section>
        )}
      </div>
    </main>
  );
}

function ProductPreviewPage() {
  const { slug } = useParams();

  const product = getProductBySlug(slug);

  if (!product) {
    return (
      <main className="placeholder-page">
        <div className="container placeholder-content">
          <span className="eyebrow">BLOOMORA</span>

          <h1>Product not found</h1>

          <p>
            The product you are looking for does not exist.
          </p>

          <Link
            to="/shop"
            className="primary-button"
          >
            Explore Products
          </Link>
        </div>
      </main>
    );
  }

  return (
    <ProductDetails
      key={product.id}
      product={product}
    />
  );
}

export default ProductPreviewPage;