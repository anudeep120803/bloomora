import { useState, useRef } from 'react';
import { Link, NavLink } from 'react-router-dom';

import {
  Search,
  Heart,
  UserRound,
  ShoppingBag,
  Menu,
  X,
} from 'lucide-react';

import { useCart } from '../../hooks/useCart';
import { useWishlist } from '../../hooks/useWishlist';

import CartDrawer from '../cart/CartDrawer';

import './Navbar.css';

const navigationLinks = [
  {
    label: 'Shop All',
    path: '/shop',
    end: true,
  },
  {
    label: 'Flowers',
    path: '/shop/flowers',
  },
  {
    label: 'Plants',
    path: '/shop/plants',
  },
  {
    label: 'Plant Finder',
    path: '/plant-finder',
  },
];

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const cartDialogRef = useRef(null);

  const { totalQuantity } = useCart();

  const { wishlistCount } = useWishlist();

  function toggleMenu() {
    setIsMenuOpen((currentValue) => !currentValue);
  }

  function closeMenu() {
    setIsMenuOpen(false);
  }

  function openCartDrawer() {
    closeMenu();

    const dialog = cartDialogRef.current;

    if (dialog && !dialog.open) {
      dialog.showModal();
    }
  }

  return (
    <>
      <header className="site-header">
        <div className="announcement-bar">
          Free delivery on orders above ₹999
        </div>

        <div className="navbar">
          <div className="container navbar-inner">
            <Link
              to="/"
              className="navbar-logo"
              onClick={closeMenu}
              aria-label="Bloomora home"
            >
              bloomora<span>.</span>
            </Link>

            <nav
              className="desktop-navigation"
              aria-label="Main navigation"
            >
              {navigationLinks.map((item) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  end={item.end}
                  className="nav-link"
                >
                  {item.label}
                </NavLink>
              ))}
            </nav>

            <div className="navbar-actions">
              <Link
                to="/search"
                className="nav-action"
                aria-label="Search products"
                onClick={closeMenu}
              >
                <Search
                  size={22}
                  strokeWidth={1.7}
                />
              </Link>

              <Link
                to="/wishlist"
                className="nav-action"
                aria-label={`Wishlist, ${wishlistCount} saved products`}
                onClick={closeMenu}
              >
                <Heart
                  size={22}
                  strokeWidth={1.7}
                />

                {wishlistCount > 0 && (
                  <span
                    className="cart-count"
                    aria-hidden="true"
                  >
                    {wishlistCount > 99
                      ? '99+'
                      : wishlistCount}
                  </span>
                )}
              </Link>

              <Link
                to="/account"
                className="nav-action account-action"
                aria-label="My account"
                onClick={closeMenu}
              >
                <UserRound
                  size={22}
                  strokeWidth={1.7}
                />
              </Link>

              <button
                type="button"
                className="nav-action cart-action"
                aria-label={`Open shopping bag, ${totalQuantity} items`}
                aria-haspopup="dialog"
                aria-controls="shopping-cart-drawer"
                onClick={openCartDrawer}
              >
                <ShoppingBag
                  size={22}
                  strokeWidth={1.7}
                />

                <span
                  className="cart-count"
                  aria-hidden="true"
                >
                  {totalQuantity > 99
                    ? '99+'
                    : totalQuantity}
                </span>
              </button>

              <button
                type="button"
                className="nav-action mobile-menu-toggle"
                aria-label={
                  isMenuOpen
                    ? 'Close navigation menu'
                    : 'Open navigation menu'
                }
                aria-expanded={isMenuOpen}
                aria-controls="mobile-navigation"
                onClick={toggleMenu}
              >
                {isMenuOpen ? (
                  <X size={24} strokeWidth={1.7} />
                ) : (
                  <Menu size={24} strokeWidth={1.7} />
                )}
              </button>
            </div>
          </div>
        </div>

        <nav
          id="mobile-navigation"
          className="mobile-navigation"
          aria-label="Mobile navigation"
          hidden={!isMenuOpen}
        >
          <div className="container mobile-navigation-inner">
            {navigationLinks.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.end}
                className="mobile-nav-link"
                onClick={closeMenu}
              >
                {item.label}
              </NavLink>
            ))}

            <NavLink
              to="/account"
              className="mobile-nav-link"
              onClick={closeMenu}
            >
              My Account
            </NavLink>
          </div>
        </nav>
      </header>

      <CartDrawer dialogRef={cartDialogRef} />
    </>
  );
}