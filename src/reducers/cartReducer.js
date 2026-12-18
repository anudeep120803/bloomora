
import {
  getProductById,
} from '../services/productService.js';

export const initialCartState = [];

export const CART_ACTIONS = {
  ADD_ITEM: 'ADD_ITEM',
  SET_QUANTITY: 'SET_QUANTITY',
  REMOVE_ITEM: 'REMOVE_ITEM',
  CLEAR_CART: 'CLEAR_CART',
};

export function cartReducer(state, action) {
  switch (action.type) {
    case CART_ACTIONS.ADD_ITEM: {
      const { productId, quantity } = action.payload;

      const product = getProductById(productId);

      // Reject unknown or unavailable products.
      if (!product || product.stock <= 0) {
        return state;
      }

      // Reject invalid quantities.
      if (
        !Number.isInteger(quantity) ||
        quantity <= 0
      ) {
        return state;
      }

      const existingItem = state.find(
        (item) => item.productId === productId
      );

      if (existingItem) {
        const nextQuantity = Math.min(
          existingItem.quantity + quantity,
          product.stock
        );

        if (nextQuantity === existingItem.quantity) {
          return state;
        }

        return state.map((item) =>
          item.productId === productId
            ? {
                ...item,
                quantity: nextQuantity,
              }
            : item
        );
      }

      return [
        ...state,
        {
          productId,
          quantity: Math.min(quantity, product.stock),
        },
      ];
    }

    case CART_ACTIONS.SET_QUANTITY: {
      const { productId, quantity } = action.payload;

      if (
        !Number.isInteger(quantity) ||
        quantity < 0
      ) {
        return state;
      }

      const existingItem = state.find(
        (item) => item.productId === productId
      );

      if (!existingItem) {
        return state;
      }

      const product = getProductById(productId);

      // Remove unavailable products or zero quantities.
      if (
        !product ||
        product.stock <= 0 ||
        quantity === 0
      ) {
        return state.filter(
          (item) => item.productId !== productId
        );
      }

      const nextQuantity = Math.min(
        quantity,
        product.stock
      );

      if (nextQuantity === existingItem.quantity) {
        return state;
      }

      return state.map((item) =>
        item.productId === productId
          ? {
              ...item,
              quantity: nextQuantity,
            }
          : item
      );
    }

    case CART_ACTIONS.REMOVE_ITEM: {
      const { productId } = action.payload;

      return state.filter(
        (item) => item.productId !== productId
      );
    }

    case CART_ACTIONS.CLEAR_CART:
      return [];

    default:
      return state;
  }
}

// Calculate cart information from the stored state.
export function getCartSummary(cart) {
  const items = cart.flatMap((item) => {
    const product = getProductById(item.productId);

    if (!product || product.stock <= 0) {
      return [];
    }

    const quantity = Math.min(
      item.quantity,
      product.stock
    );

    return [
      {
        ...item,
        product,
        quantity,
        lineTotal: product.price * quantity,
      },
    ];
  });

  const totalQuantity = items.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const subtotal = items.reduce(
    (total, item) => total + item.lineTotal,
    0
  );

  const totalSavings = items.reduce(
    (total, item) =>
      total +
      Math.max(
        0,
        item.product.originalPrice - item.product.price
      ) * item.quantity,
    0
  );

  return {
    items,
    totalQuantity,
    subtotal,
    totalSavings,
    uniqueItemCount: items.length,
  };
}
