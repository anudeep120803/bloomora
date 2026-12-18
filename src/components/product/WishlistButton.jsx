import { Heart } from 'lucide-react';

import { useWishlist } from '../../hooks/useWishlist';

import './WishlistButton.css';

export default function WishlistButton({ product }) {
  const { isWishlisted, toggleWishlist } = useWishlist();

  const saved = isWishlisted(product.id);

  return (
    <button
      type="button"
      className={`wishlist-button ${saved ? 'wishlist-button-saved' : ''}`}
      aria-label={`Save ${product.name} to wishlist`}
      aria-pressed={saved}
      title={saved ? 'Remove from wishlist' : 'Save to wishlist'}
      onClick={() => toggleWishlist(product.id)}
    >
      <Heart
        size={21}
        strokeWidth={1.7}
        fill={saved ? 'currentColor' : 'none'}
        aria-hidden="true"
      />
    </button>
  );
}