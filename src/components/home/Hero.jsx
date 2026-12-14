
import { Link } from 'react-router-dom';
import { ArrowRight, Leaf } from 'lucide-react';

import './Hero.css';

function Hero() {
  return (
    <section
      className="hero-section container"
      aria-labelledby="hero-heading"
    >
      <div className="hero-layout">

        {/* Hero text content */}
        <div className="hero-content">
          <div className="hero-eyebrow">
            <Leaf size={16} strokeWidth={1.6} />
            <span>NATURE, DELIVERED.</span>
          </div>

          <h1 id="hero-heading">
            Life blooms
            <br />
            <em>beautifully.</em>
          </h1>

          <p className="hero-description">
            Fresh flowers, happy plants and a little more
            green in your life. Discover thoughtfully
            selected greenery for every corner of your home.
          </p>

          <div className="hero-actions">
            <Link
              to="/shop"
              className="hero-primary-button"
            >
              Explore Collection

              <ArrowRight
                size={18}
                strokeWidth={1.7}
                aria-hidden="true"
              />
            </Link>

            <Link
              to="/plant-finder"
              className="hero-secondary-button"
            >
              Find My Plant
            </Link>
          </div>

          <div className="hero-note">
            <span className="hero-note-line" />

            <span>
              A little closer to nature, every day.
            </span>
          </div>
        </div>

        {/* Hero photography */}
        <div className="hero-visual">
          <img
            src="/images/hero-monstera.jpg"
            alt="Lush green Monstera plant in a cream-colored pot"
            className="hero-image"
            fetchPriority="high"
          />

          <div className="hero-image-label">
            <span>THE GREEN EDIT</span>
            <p>Make room for nature.</p>
          </div>
        </div>

      </div>
    </section>
  );
}

export default Hero;
