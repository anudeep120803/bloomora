
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

import CategoryCard from './CategoryCard';
import { categories } from '../../data/categories';

import './CategorySection.css';

function CategorySection() {
  return (
    <section
      className="category-section container"
      aria-labelledby="category-heading"
    >
      <div className="category-section-header">
        <div className="category-section-intro">
          <span className="eyebrow">
            EXPLORE OUR COLLECTIONS
          </span>

          <h2 id="category-heading">
            Find your kind of green.
          </h2>

          <p>
            From beautiful blooms to everyday greenery,
            discover something for every space and season.
          </p>
        </div>

        <Link
          to="/shop"
          className="category-view-all"
        >
          Explore all collections

          <ArrowRight
            size={17}
            strokeWidth={1.7}
            aria-hidden="true"
          />
        </Link>
      </div>

      <div className="category-grid">
        {categories.map((category) => (
          <CategoryCard
            key={category.id}
            category={category}
          />
        ))}
      </div>
    </section>
  );
}

export default CategorySection;
