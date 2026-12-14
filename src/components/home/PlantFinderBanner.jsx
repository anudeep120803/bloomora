
import { Link } from 'react-router-dom';

import {
  ArrowRight,
  Sprout,
  Sun,
  Droplets,
} from 'lucide-react';

import './PlantFinderBanner.css';

const finderSteps = [
  {
    id: 'light',
    number: '01',
    icon: Sun,
    title: 'Your Space & Light',
    description: 'Tell us where your plant will live.',
  },
  {
    id: 'care',
    number: '02',
    icon: Droplets,
    title: 'Your Lifestyle',
    description: 'Find plants that suit your care routine.',
  },
  {
    id: 'match',
    number: '03',
    icon: Sprout,
    title: 'Your Plant Match',
    description: 'Discover greenery that fits your world.',
  },
];

function PlantFinderBanner() {
  return (
    <section
      className="plant-finder-section container"
      aria-labelledby="plant-finder-heading"
    >
      <div className="plant-finder-banner">
        <div className="plant-finder-content">
          <span className="plant-finder-eyebrow">
            MEET YOUR PERFECT PLANT
          </span>

          <h2 id="plant-finder-heading">
            Not sure what
            <br />
            <em>to grow?</em>
          </h2>

          <p className="plant-finder-description">
            Every home is different, and so is every
            plant. Discover greenery that suits your
            space, lifestyle and gardening experience.
          </p>

          <Link
            to="/plant-finder"
            className="plant-finder-button"
          >
            Find My Plant

            <ArrowRight
              size={18}
              strokeWidth={1.7}
              aria-hidden="true"
            />
          </Link>

          <p className="plant-finder-note">
            Interactive recommendation feature
          </p>
        </div>

        <ol className="plant-finder-steps">
          {finderSteps.map((step) => {
            const Icon = step.icon;

            return (
              <li
                key={step.id}
                className="plant-finder-step"
              >
                <div className="finder-step-icon">
                  <Icon
                    size={26}
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                </div>

                <div className="finder-step-content">
                  <span
                    className="finder-step-number"
                    aria-hidden="true"
                  >
                    STEP {step.number}
                  </span>

                  <h3>{step.title}</h3>

                  <p>{step.description}</p>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}

export default PlantFinderBanner;
