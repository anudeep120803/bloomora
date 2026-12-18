
import {
  CART_ACTIONS,
  cartReducer,
  initialCartState,
} from '../reducers/cartReducer.js';

export const CART_STORAGE_KEY = 'bloomora-cart-v1';

// Validate and restore previously saved cart data.
export function parseStoredCart(rawValue) {
  try {
    const parsed = rawValue
      ? JSON.parse(rawValue)
      : [];

    if (!Array.isArray(parsed)) {
      return [];
    }

    return parsed.reduce((cart, item) => {
      if (
        !item ||
        typeof item.productId !== 'string' ||
        !Number.isInteger(item.quantity) ||
        item.quantity <= 0
      ) {
        return cart;
      }

      return cartReducer(cart, {
        type: CART_ACTIONS.ADD_ITEM,
        payload: {
          productId: item.productId,
          quantity: item.quantity,
        },
      });
    }, initialCartState);
  } catch {
    return [];
  }
}

// Read cart data from browser storage.
export function loadCart() {
  try {
    const storedCart = window.localStorage.getItem(
      CART_STORAGE_KEY
    );

    return parseStoredCart(storedCart);
  } catch {
    return [];
  }
}

// Save cart data to browser storage.
export function saveCart(cart) {
  try {
    window.localStorage.setItem(
      CART_STORAGE_KEY,
      JSON.stringify(cart)
    );
  } catch {
    // The cart can still work in memory
    // if browser storage is unavailable.
  }
}
