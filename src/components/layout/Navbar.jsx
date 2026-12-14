
import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import {
  Search,
  Heart,
  UserRound,
  ShoppingBag,
  Menu,
  X,
} from 'lucide-react';

import './Navbar.css';

const navigationLinks = [
  { label: 'Shop All', path: '/shop' },
  { label: 'Flowers', path: '/shop/flowers' },
  { label: 'Plants', path: '/shop/plants' },
  { label: 'Plant Finder', path: '/plant-finder' },
];

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  function closeMenu() {
    setIsMenuOpen(false);
  }

  function toggleMenu() {
    setIsMenuOpen((previous) => !previous);
  }

  return (
    <header className="site-header">
      <div className="announcement-bar">
        Free delivery on orders above ₹999
      </div>

      <div className="navbar">
        <div className="container navbar-inner">
          {/* Brand logo */}
          <Link
            to="/"
            className="navbar-logo"
            aria-label="Bloomora home"
            onClick={closeMenu}
          >
            bloomora<span>.</span>
          </Link>

          {/* Desktop navigation */}
          <nav
            className="desktop-navigation"
            aria-label="Main navigation"
          >
            {navigationLinks.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                end
                className="nav-link"
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          {/* Navigation actions */}
          <div className="navbar-actions">
            <Link
              to="/search"
              className="nav-action"
              aria-label="Search products"
              onClick={closeMenu}
            >
              <Search size={21} strokeWidth={1.6} />
            </Link>

            <Link
              to="/wishlist"
              className="nav-action"
              aria-label="Wishlist"
              onClick={closeMenu}
            >
              <Heart size={21} strokeWidth={1.6} />
            </Link>

            <Link
              to="/account"
              className="nav-action account-action"
              aria-label="My account"
              onClick={closeMenu}
            >
              <UserRound size={21} strokeWidth={1.6} />
            </Link>

            <Link
              to="/cart"
              className="nav-action cart-action"
              aria-label="Shopping cart, 0 items"
              onClick={closeMenu}
            >
              <ShoppingBag size={21} strokeWidth={1.6} />

              <span
                className="cart-count"
                aria-hidden="true"
              >
                0
              </span>
            </Link>

            {/* Mobile menu button */}
            <button
              type="button"
              className="nav-action mobile-menu-toggle"
              onClick={toggleMenu}
              aria-label={
                isMenuOpen ? 'Close menu' : 'Open menu'
              }
              aria-expanded={isMenuOpen}
              aria-controls="mobile-navigation"
            >
              {isMenuOpen ? (
                <X size={24} strokeWidth={1.6} />
              ) : (
                <Menu size={24} strokeWidth={1.6} />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile navigation */}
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
              end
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
  );
}

export default Navbar;
