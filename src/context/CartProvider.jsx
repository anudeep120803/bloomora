import {
  useReducer,
  useEffect,
  useMemo,
  useState,
} from 'react';

import { CartContext } from './CartContext';

import {
  cartReducer,
  initialCartState,
  CART_ACTIONS,
  getCartSummary,
} from '../reducers/cartReducer';

import {
  loadCart,
  saveCart,
} from '../utils/cartStorage';

import {
  getCoupon,
  evaluateCoupon,
  getCartPricing,
} from '../utils/cartPricing';

const COUPON_STORAGE_KEY = 'bloomora-coupon-v1';

function loadCoupon() {
  try {
    const saved = window.localStorage.getItem(
      COUPON_STORAGE_KEY
    );

    return getCoupon(saved)?.code || '';
  } catch {
    return '';
  }
}

function CartProvider({ children }) {
  const [cart, dispatch] = useReducer(
    cartReducer,
    initialCartState,
    loadCart
  );

  const [couponCode, setCouponCode] =
    useState(loadCoupon);

  // Persist cart contents.
  useEffect(() => {
    saveCart(cart);
  }, [cart]);

  // Persist the selected coupon.
  useEffect(() => {
    try {
      if (couponCode) {
        window.localStorage.setItem(
          COUPON_STORAGE_KEY,
          couponCode
        );
      } else {
        window.localStorage.removeItem(
          COUPON_STORAGE_KEY
        );
      }
    } catch {
      // Coupon remains usable in memory.
    }
  }, [couponCode]);

  const cartSummary = useMemo(
    () => getCartSummary(cart),
    [cart]
  );

  const { subtotal } = cartSummary;

  const pricing = useMemo(
    () => getCartPricing(subtotal, couponCode),
    [subtotal, couponCode]
  );

  function addToCart(productId, quantity = 1) {
    dispatch({
      type: CART_ACTIONS.ADD_ITEM,
      payload: {
        productId,
        quantity,
      },
    });
  }

  function updateQuantity(productId, quantity) {
    dispatch({
      type: CART_ACTIONS.SET_QUANTITY,
      payload: {
        productId,
        quantity,
      },
    });
  }

  function removeFromCart(productId) {
    dispatch({
      type: CART_ACTIONS.REMOVE_ITEM,
      payload: {
        productId,
      },
    });
  }

  function clearCart() {
    dispatch({
      type: CART_ACTIONS.CLEAR_CART,
    });

    setCouponCode('');
  }

  function applyCoupon(code) {
    const result = evaluateCoupon(
      code,
      cartSummary.subtotal
    );

    if (result.valid) {
      setCouponCode(result.code);
    }

    return result;
  }

  function removeCoupon() {
    setCouponCode('');
  }

  const contextValue = {
    cart,
    ...cartSummary,
    pricing,
    couponCode,
    addToCart,
    updateQuantity,
    removeFromCart,
    clearCart,
    applyCoupon,
    removeCoupon,
  };

  return (
    <CartContext.Provider value={contextValue}>
      {children}
    </CartContext.Provider>
  );
}

export default CartProvider;