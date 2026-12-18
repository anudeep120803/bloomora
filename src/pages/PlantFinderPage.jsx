import { useState } from 'react';
import { Link } from 'react-router-dom';

import {
  Leaf,
  Sun,
  House,
  Sprout,
  ArrowRight,
  RotateCcw,
  Check,
} from 'lucide-react';

import ProductCard from '../components/product/ProductCard';

import {
  getProductsByCategory,
} from '../services/productService';

import {
  lightOptions,
  careOptions,
} from '../data/filterOptions';

import { spaces } from '../data/spaces';

import {
  recommendPlants,
} from '../utils/plantRecommendation';

import {
  formatCurrency,
} from '../utils/formatCurrency';

import './PlantFinderPage.css';

const initialPreferences = {
  space: 'any',
  light: 'any',
  care: 'any',
  maxBudget: '1000',
};

const catalogueCategories = [
  'indoor-plants',
  'flowering-plants',
  'garden-essentials',
  'fresh-flowers',
];

const plantProducts = [
  ...new Map(
    catalogueCategories
      .flatMap((category) =>
        getProductsByCategory(category)
      )
      .filter((product) => product.isPlant === true)
      .map((product) => [product.id, product])
  ).values(),
];

function getLabel(options, value) {
  return (
    options.find(
      (option) => option.value === value
    )?.label || value
  );
}

const availableSpaces = [
  ...new Set(
    plantProducts.flatMap(
      (product) => product.spaces || []
    )
  ),
].map((slug) => ({
  value: slug,

  label:
    spaces.find(
      (space) => space.slug === slug
    )?.name || slug,
}));

const availableLightLevels = [
  ...new Set(
    plantProducts.flatMap(
      (product) => product.lightLevels || []
    )
  ),
].map((value) => ({
  value,
  label: getLabel(lightOptions, value),
}));

const availableCareLevels = [
  ...new Set(
    plantProducts
      .map((product) => product.careLevel)
      .filter(Boolean)
  ),
].map((value) => ({
  value,
  label: getLabel(careOptions, value),
}));

function PreferenceField({
  name,
  label,
  icon: Icon,
  value,
  options,
  onChange,
}) {
  return (
    <div className="finder-field">
      <label htmlFor={`finder-${name}`}>
        <Icon
          size={20}
          strokeWidth={1.6}
          aria-hidden="true"
        />

        {label}
      </label>

      <select
        id={`finder-${name}`}
        name={name}
        value={value}
        onChange={(event) =>
          onChange(name, event.target.value)
        }
      >
        <option value="any">Any preference</option>

        {options.map((option) => (
          <option
            key={option.value}
            value={option.value}
          >
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
}

export default function PlantFinderPage() {
  const [preferences, setPreferences] =
    useState(initialPreferences);

  const [submittedPreferences, setSubmittedPreferences] =
    useState(null);

  const hasSearched = submittedPreferences !== null;

  const recommendations = hasSearched
    ? recommendPlants(
        plantProducts,
        submittedPreferences
      )
    : [];

  function updatePreference(name, value) {
    setPreferences((currentPreferences) => ({
      ...currentPreferences,
      [name]: value,
    }));

    setSubmittedPreferences(null);
  }

  function handleFindPlants(event) {
    event.preventDefault();

    setSubmittedPreferences({
      ...preferences,
    });
  }

  function resetPreferences() {
    setPreferences(initialPreferences);
    setSubmittedPreferences(null);
  }

  return (
    <main className="plant-finder-page">
      <div className="container">
        <header className="finder-header">
          <div className="finder-header-icon">
            <Leaf size={30} strokeWidth={1.5} />
          </div>

          <h1>Find your perfect plant.</h1>

          <p>
            Tell us a little about your space, and
            discover plants that suit your environment,
            lifestyle and budget.
          </p>
        </header>

        <form
          className="finder-form"
          onSubmit={handleFindPlants}
        >
          <div className="finder-form-grid">
            <PreferenceField
              name="space"
              label="Where will your plant live?"
              icon={House}
              value={preferences.space}
              options={availableSpaces}
              onChange={updatePreference}
            />

            <PreferenceField
              name="light"
              label="Available sunlight"
              icon={Sun}
              value={preferences.light}
              options={availableLightLevels}
              onChange={updatePreference}
            />

            <PreferenceField
              name="care"
              label="Preferred care level"
              icon={Sprout}
              value={preferences.care}
              options={availableCareLevels}
              onChange={updatePreference}
            />

            <div className="finder-field">
              <label htmlFor="finder-budget">
                Maximum budget
              </label>

              <select
                id="finder-budget"
                value={preferences.maxBudget}
                onChange={(event) =>
                  updatePreference(
                    'maxBudget',
                    event.target.value
                  )
                }
              >
                <option value="300">
                  Up to ₹300
                </option>

                <option value="500">
                  Up to ₹500
                </option>

                <option value="700">
                  Up to ₹700
                </option>

                <option value="1000">
                  Up to ₹1,000
                </option>

                <option value="2000">
                  Up to ₹2,000
                </option>
              </select>
            </div>
          </div>

          <div className="finder-form-actions">
            <button
              type="submit"
              className="finder-primary-button"
            >
              Find My Plants
              <ArrowRight size={18} />
            </button>

            <button
              type="button"
              className="finder-reset-button"
              onClick={resetPreferences}
            >
              <RotateCcw size={17} />
              Reset
            </button>
          </div>
        </form>

        <div
          className="finder-result-announcement"
          role="status"
          aria-live="polite"
        >
          {hasSearched && (
            <p>
              {recommendations.length}{' '}
              {recommendations.length === 1
                ? 'plant'
                : 'plants'} found.
            </p>
          )}
        </div>

        {hasSearched && recommendations.length > 0 && (
          <section
            className="finder-results"
            aria-labelledby="finder-results-heading"
          >
            <h2 id="finder-results-heading">
              Recommended for you
            </h2>

            <p className="finder-results-description">
              Available plants within your budget of{' '}
              {formatCurrency(
                Number(submittedPreferences.maxBudget)
              )}.
              Results are ranked by your preferences.
            </p>

            <div className="finder-results-grid">
              {recommendations.map((result) => {
                const {
                  product,
                  matches,
                  selectedPreferences,
                  matchedPreferences,
                } = result;

                return (
                  <div
                    key={product.id}
                    className="finder-result-card"
                  >
                    <ProductCard product={product} />

                    <div className="finder-match-panel">
                      <strong>
                        {selectedPreferences === 0
                          ? 'Within your budget'
                          : `${matchedPreferences} of ${selectedPreferences} preferences matched`}
                      </strong>

                      <ul>
                        <li>
                          <Check size={15} />
                          Within selected budget
                        </li>

                        {matches.space === true && (
                          <li>
                            <Check size={15} />
                            Matches your selected space
                          </li>
                        )}

                        {matches.light === true && (
                          <li>
                            <Check size={15} />
                            Matches your sunlight
                          </li>
                        )}

                        {matches.care === true && (
                          <li>
                            <Check size={15} />
                            Matches your care preference
                          </li>
                        )}
                      </ul>

                      {matches.space === false && (
                        <p>Different recommended space.</p>
                      )}

                      {matches.care === false && (
                        <p>Different care requirements.</p>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {hasSearched && recommendations.length === 0 && (
          <section className="finder-empty">
            <Sprout size={42} strokeWidth={1.3} />

            <h2>No matching plants found</h2>

            <p>
              Try adjusting your budget or sunlight
              preference to discover more plants.
            </p>

            <button
              type="button"
              className="finder-primary-button"
              onClick={resetPreferences}
            >
              Reset Preferences
            </button>

            <Link
              to="/shop/plants"
              className="finder-shop-link"
            >
              Explore all plants
            </Link>
          </section>
        )}
      </div>
    </main>
  );
}