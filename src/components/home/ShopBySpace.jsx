
import { Link } from 'react-router-dom';

import {
  Sofa,
  BedDouble,
  Sun,
  Monitor,
  ArrowUpRight,
} from 'lucide-react';

import { spaces } from '../../data/spaces';

import './ShopBySpace.css';

const spaceIcons = {
  'living-room': Sofa,
  bedroom: BedDouble,
  balcony: Sun,
  workspace: Monitor,
};

function ShopBySpace() {
  return (
    <section
      className="space-section container"
      aria-labelledby="space-heading"
    >
      <div className="space-section-header">
        <span className="eyebrow">
          A PLACE FOR EVERY PLANT
        </span>

        <h2 id="space-heading">
          Make every space bloom.
        </h2>

        <p>
          From a sunny balcony to your favourite reading
          corner, discover greenery that feels right at home.
        </p>
      </div>

      <div className="space-grid">
        {spaces.map((space) => {
          const Icon = spaceIcons[space.slug];

          return (
            <Link
              key={space.id}
              to={`/shop?space=${space.slug}`}
              className={`space-card space-card--${space.theme}`}
            >
              <div className="space-card-top">
                {Icon && (
                  <Icon
                    size={36}
                    strokeWidth={1.35}
                    aria-hidden="true"
                  />
                )}

                <span
                  className="space-card-arrow"
                  aria-hidden="true"
                >
                  <ArrowUpRight
                    size={20}
                    strokeWidth={1.5}
                  />
                </span>
              </div>

              <div className="space-card-content">
                <h3>{space.name}</h3>

                <p>{space.description}</p>
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}

export default ShopBySpace;
