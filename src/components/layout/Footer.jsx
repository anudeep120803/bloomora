import { Link } from 'react-router-dom';
import { Leaf, Code, ArrowUpRight } from 'lucide-react';

import { categories } from '../../data/categories';
import { spaces } from '../../data/spaces';

import './Footer.css';

const footerGroups = [
  {
    title: 'Explore',
    links: [
      { label: 'Shop All', path: '/shop' },

      ...categories.map((category) => ({
        label: category.name,
        path: `/shop?category=${category.slug}`,
      })),
    ],
  },
  {
    title: 'Discover',
    links: [
      { label: 'Plant Finder', path: '/plant-finder' },
      { label: 'Bouquet Builder', path: '/bouquet-builder' },

      ...spaces.map((space) => ({
        label: space.name,
        path: `/shop?space=${space.slug}`,
      })),

      {
        label: 'Payment Sandbox',
        path: '/payment-sandbox',
      },
    ],
  },
  {
    title: 'Your Account',
    links: [
      { label: 'My Orders', path: '/account' },
      { label: 'My Wishlist', path: '/wishlist' },
      { label: 'Shopping Cart', path: '/cart' },
      { label: 'Search Products', path: '/search' },
    ],
  },
];

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-main">

          {/* Brand information */}
          <div className="footer-brand">
            <Link
              to="/"
              className="footer-logo"
              aria-label="Bloomora home"
            >
              bloomora<span>.</span>
            </Link>

            <p className="footer-brand-description">
              Bring nature closer to home. Discover
              fresh flowers, beautiful plants and
              thoughtful essentials for everyday living.
            </p>

            <div className="footer-brand-note">
              <Leaf
                size={17}
                strokeWidth={1.6}
                aria-hidden="true"
              />

              <span>
                Rooted in nature. Made for everyday life.
              </span>
            </div>
          </div>

          {/* Navigation groups */}
          {footerGroups.map((group) => (
            <nav
              key={group.title}
              className="footer-navigation"
              aria-label={`Footer ${group.title}`}
            >
              <h2 className="footer-heading">
                {group.title}
              </h2>

              <ul className="footer-links">
                {group.links.map((link) => (
                  <li key={link.path}>
                    <Link to={link.path}>
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        {/* Footer bottom */}
        <div className="footer-bottom">
          <div className="footer-copyright">
            <p>© {currentYear} Bloomora.</p>

            <p className="footer-disclaimer">
              An independent frontend portfolio project.
              No real transactions.
            </p>
          </div>

          <a
            href="https://github.com/anudeep120803/bloomora"
            target="_blank"
            rel="noopener noreferrer"
            className="footer-github-link"
          >
            <Code
              size={18}
              strokeWidth={1.6}
              aria-hidden="true"
            />

            <span>View Source Code</span>

            <ArrowUpRight
              size={15}
              strokeWidth={1.6}
              aria-hidden="true"
            />
          </a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;