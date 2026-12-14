
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

import ProductCard from '../product/ProductCard';
import { products } from '../../data/products';

import './FeaturedProducts.css';

function FeaturedProducts() {
  const featuredProducts = products
    .filter((product) => product.featured)
    .slice(0, 4);

  return (
    <section
      className="featured-section"
      aria-labelledby="featured-heading"
    >
      <div className="container">
        <div className="featured-section-header">
          <div className="featured-section-intro">
            <span className="eyebrow">
              THE BLOOMORA EDIT
            </span>

            <h2 id="featured-heading">
              Little things, big joy.
            </h2>

            <p>
              Discover some of our favourite blooms
              and greenery, thoughtfully selected
              for your everyday spaces.
            </p>
          </div>

          <Link
            to="/shop"
            className="featured-view-all"
          >
            Shop all products

            <ArrowRight
              size={17}
              strokeWidth={1.7}
              aria-hidden="true"
            />
          </Link>
        </div>

        <div className="featured-product-grid">
          {featuredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
            />
          ))}
        </div>

        <p className="featured-demo-note">
          Portfolio demonstration — products, prices
          and ratings are illustrative.
        </p>
      </div>
    </section>
  );
}

export default FeaturedProducts;
