
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

import './CategoryCard.css';

function CategoryCard({ category }) {
  const { name, slug, description, image } = category;

  return (
    <Link
      to={`/shop?category=${slug}`}
      className="category-card"
    >
      <div className="category-card-image-wrapper">
        <img
          src={image}
          alt=""
          className="category-card-image"
          loading="lazy"
          decoding="async"
        />
      </div>

      <div className="category-card-content">
        <div className="category-card-text">
          <h3>{name}</h3>

          <p>{description}</p>
        </div>

        <span
          className="category-card-arrow"
          aria-hidden="true"
        >
          <ArrowUpRight
            size={20}
            strokeWidth={1.6}
          />
        </span>
      </div>
    </Link>
  );
}

export default CategoryCard;
