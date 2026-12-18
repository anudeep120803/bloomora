import { useEffect, useMemo, useState } from 'react';

import { WishlistContext } from './WishlistContext';
import { getProductById } from '../services/productService';

import {
  parseStoredWishlist,
  toggleWishlistItem,
  removeWishlistItem,
} from '../utils/wishlist';

const STORAGE_KEY = 'bloomora-wishlist-v1';

function isKnownProduct(productId) {
  return Boolean(getProductById(productId));
}

function loadWishlist() {
  try {
    const storedValue = localStorage.getItem(STORAGE_KEY);

    return parseStoredWishlist(
      storedValue,
      isKnownProduct
    );
  } catch {
    return [];
  }
}

export default function WishlistProvider({ children }) {
  const [wishlistIds, setWishlistIds] = useState(loadWishlist);

  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(wishlistIds)
      );
    } catch {
      // Wishlist remains available in memory
      // if browser storage is unavailable.
    }
  }, [wishlistIds]);

  const value = useMemo(() => {
    const wishlistProducts = wishlistIds
      .map((id) => getProductById(id))
      .filter(Boolean);

    return {
      wishlistIds,

      wishlistProducts,

      wishlistCount: wishlistProducts.length,

      isWishlisted(productId) {
        return wishlistIds.includes(productId);
      },

      toggleWishlist(productId) {
        setWishlistIds((currentItems) =>
          toggleWishlistItem(
            currentItems,
            productId,
            isKnownProduct
          )
        );
      },

      removeFromWishlist(productId) {
        setWishlistIds((currentItems) =>
          removeWishlistItem(currentItems, productId)
        );
      },

      clearWishlist() {
        setWishlistIds([]);
      },
    };
  }, [wishlistIds]);

  return (
    <WishlistContext.Provider value={value}>
      {children}
    </WishlistContext.Provider>
  );
}