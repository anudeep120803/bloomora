import { useState } from 'react';
import { Link } from 'react-router-dom';

import {
  Heart,
  ShoppingBag,
  ArrowRight,
  ArrowLeft,
} from 'lucide-react';

import { useWishlist } from '../hooks/useWishlist';
import { useCart } from '../hooks/useCart';

import ProductCard from '../components/product/ProductCard';

import './WishlistPage.css';

export default function WishlistPage() {
  const {
    wishlistProducts,
    wishlistCount,
    removeFromWishlist,
  } = useWishlist();

  const { cart, addToCart } = useCart();

  const [feedback, setFeedback] = useState('');

  function getQuantityInCart(productId) {
    return (
      cart.find((item) => item.productId === productId)
        ?.quantity ?? 0
    );
  }

  function handleMoveToCart(product) {
    const quantityInCart = getQuantityInCart(product.id);

    if (product.stock <= 0) {
      setFeedback(`${product.name} is currently out of stock.`);
      return;
    }

    if (quantityInCart >= product.stock) {
      setFeedback(
        `The available stock of ${product.name} is already in your cart.`
      );
      return;
    }

    addToCart(product.id, 1);

    removeFromWishlist(product.id);

    setFeedback(`${product.name} moved to your shopping cart.`);
  }

  return (
    <main className="wishlist-page">
      <div className="container">
        <header className="wishlist-page-header">
          <h1>Your wishlist</h1>

          <p>
            {wishlistCount === 0
              ? 'Save the flowers and plants you love.'
              : `${wishlistCount} saved ${wishlistCount === 1 ? 'product' : 'products'}`}
          </p>
        </header>

        <div
          className="wishlist-feedback"
          role="status"
          aria-live="polite"
        >
          {feedback && (
            <p>
              <span>{feedback}</span>

              <Link to="/cart">
                View cart
                <ArrowRight size={16} />
              </Link>
            </p>
          )}
        </div>

        {wishlistCount === 0 ? (
          <section className="wishlist-empty">
            <div className="wishlist-empty-icon">
              <Heart size={34} strokeWidth={1.3} />
            </div>

            <h2>Nothing saved yet</h2>

            <p>
              Tap the heart on any flower or plant to save
              it here for later.
            </p>

            <Link
              to="/shop"
              className="wishlist-shop-button"
            >
              Explore Collection
              <ArrowRight size={18} />
            </Link>
          </section>
        ) : (
          <>
            <section
              className="wishlist-products-grid"
              aria-label="Saved products"
            >
              {wishlistProducts.map((product) => {
                const quantityInCart = getQuantityInCart(
                  product.id
                );

                const isOutOfStock = product.stock <= 0;

                const stockLimitReached =
                  quantityInCart >= product.stock;

                const canMoveToCart =
                  !isOutOfStock && !stockLimitReached;

                return (
                  <div
                    key={product.id}
                    className="wishlist-product"
                  >
                    <ProductCard product={product} />

                    <button
                      type="button"
                      className="wishlist-move-button"
                      disabled={!canMoveToCart}
                      aria-label={
                        canMoveToCart
                          ? `Move ${product.name} to cart`
                          : `${product.name}: ${
                              isOutOfStock
                                ? 'Out of Stock'
                                : 'Stock Limit Reached'
                            }`
                      }
                      onClick={() =>
                        handleMoveToCart(product)
                      }
                    >
                      <ShoppingBag
                        size={18}
                        strokeWidth={1.7}
                        aria-hidden="true"
                      />

                      {isOutOfStock
                        ? 'Out of Stock'
                        : stockLimitReached
                          ? 'Stock Limit Reached'
                          : 'Move to Cart'}
                    </button>
                  </div>
                );
              })}
            </section>

            <Link
              to="/shop"
              className="wishlist-continue-link"
            >
              <ArrowLeft size={18} />
              Continue Shopping
            </Link>
          </>
        )}
      </div>
    </main>
  );
}