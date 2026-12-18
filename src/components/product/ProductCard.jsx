import { Link } from 'react-router-dom';
import { Star, ArrowUpRight } from 'lucide-react';

import { formatCurrency } from '../../utils/formatCurrency';

import WishlistButton from './WishlistButton';

import './ProductCard.css';

export default function ProductCard({ product }) {
  const {
    slug,
    name,
    categoryName,
    price,
    originalPrice,
    rating,
    reviewCount,
    image,
    badge,
    stock,
  } = product;

  const isOutOfStock = stock <= 0;

  const displayBadge = isOutOfStock
    ? 'Out of Stock'
    : badge;

  const hasDiscount = originalPrice > price;

  const discountPercentage = hasDiscount
    ? Math.round(
        ((originalPrice - price) / originalPrice) * 100
      )
    : 0;

  return (
    <article className="product-card product-card--wishlist">
      <Link
        to={`/products/${slug}`}
        className="product-card-link"
      >
        <div className="product-card-visual">
          <img
            src={image}
            alt={name}
            className="product-card-image"
            loading="lazy"
            decoding="async"
          />

          {displayBadge && (
            <span className="product-card-badge">
              {displayBadge}
            </span>
          )}

          <span
            className="product-card-arrow"
            aria-hidden="true"
          >
            <ArrowUpRight
              size={20}
              strokeWidth={1.6}
            />
          </span>
        </div>

        <div className="product-card-content">
          <span className="product-card-category">
            {categoryName}
          </span>

          <h3 className="product-card-name">
            {name}
          </h3>

          <div className="product-card-rating">
            <Star
              size={14}
              fill="currentColor"
              strokeWidth={1.5}
              aria-hidden="true"
            />

            <span>{rating.toFixed(1)}</span>

            <span className="product-review-count">
              ({reviewCount})
            </span>
          </div>

          <div className="product-card-pricing">
            <span className="product-current-price">
              {formatCurrency(price)}
            </span>

            {hasDiscount && (
              <>
                <s className="product-original-price">
                  {formatCurrency(originalPrice)}
                </s>

                <span className="product-discount">
                  {discountPercentage}% off
                </span>
              </>
            )}
          </div>
        </div>
      </Link>

      <WishlistButton product={product} />
    </article>
  );
}