
import { useState, useMemo } from 'react';
import {
  Link,
  useNavigate,
  useLocation,
  useSearchParams,
} from 'react-router-dom';

import {
  ChevronRight,
  SlidersHorizontal,
  X,
  SearchX,
  ArrowRight,
} from 'lucide-react';

import ProductCard from '../components/product/ProductCard';
import ProductSearch from '../components/product/ProductSearch';

import { categories } from '../data/categories';
import { spaces } from '../data/spaces';

import {
  lightOptions,
  careOptions,
  sizeOptions,
  sortOptions,
} from '../data/filterOptions';

import {
  getAllProducts,
  getCatalogueProducts,
  MAX_CATALOGUE_PRICE,
} from '../services/productService';

import { useDebounce } from '../hooks/useDebounce';
import { formatCurrency } from '../utils/formatCurrency';

import './ShopPage.css';
import './ShopFilters.css';
import './ShopSearch.css';

const collections = [
  { slug: 'all', name: 'All Products' },
  { slug: 'plants', name: 'All Plants' },
  ...categories,
];

const spaceCollections = [
  { slug: '', name: 'Any Space' },
  ...spaces,
];

function readOption(params, key, options) {
  const value = params.get(key);

  return options.some((option) => option.value === value)
    ? value
    : '';
}

function readMaxPrice(params) {
  const rawValue = params.get('maxPrice');

  if (rawValue === null || rawValue.trim() === '') {
    return MAX_CATALOGUE_PRICE;
  }

  const value = Number(rawValue);

  if (!Number.isFinite(value)) {
    return MAX_CATALOGUE_PRICE;
  }

  return Math.min(
    MAX_CATALOGUE_PRICE,
    Math.max(0, Math.round(value))
  );
}

function getOptionLabel(options, value) {
  return options.find(
    (option) => option.value === value
  )?.label || value;
}

function FilterSelect({
  label,
  value,
  options,
  onChange,
}) {
  return (
    <label className="advanced-select-field">
      <span>{label}</span>

      <select
        value={value}
        onChange={(event) =>
          onChange(event.target.value)
        }
      >
        <option value="">
          Any {label.toLowerCase()}
        </option>

        {options.map((option) => (
          <option
            key={option.value}
            value={option.value}
          >
            {option.label}
          </option>
        ))}
      </select>
    </label>
  );
}

function FilterList({
  title,
  options,
  selected,
  onSelect,
  getCount,
}) {
  return (
    <div className="shop-filter-group">
      <h3>{title}</h3>

      <ul className="shop-filter-list">
        {options.map((option) => {
          const isActive = selected === option.slug;

          return (
            <li key={option.slug}>
              <button
                type="button"
                className={
                  `shop-filter-link ${
                    isActive ? 'is-active' : ''
                  }`
                }
                aria-pressed={isActive}
                onClick={() => onSelect(option.slug)}
              >
                <span>{option.name}</span>

                {option.slug !== '' && (
                  <span className="shop-filter-count">
                    {getCount(option.slug)}
                  </span>
                )}
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

function ShopPage({ initialCategory = 'all' }) {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const location = useLocation();

  const [isFilterOpen, setIsFilterOpen] =
    useState(false);

  // Read all catalogue preferences from the URL.
  const selectedCategory =
    searchParams.get('category') || initialCategory;

  const selectedSpace =
    searchParams.get('space') || '';

  const maxPrice = readMaxPrice(searchParams);

  const selectedLight = readOption(
    searchParams,
    'light',
    lightOptions
  );

  const selectedCare = readOption(
    searchParams,
    'care',
    careOptions
  );

  const selectedSize = readOption(
    searchParams,
    'size',
    sizeOptions
  );

  const inStock =
    searchParams.get('inStock') === 'true';

  const query = (
    searchParams.get('q') || ''
  ).slice(0, 100);

  const sortBy =
    readOption(searchParams, 'sort', sortOptions) ||
    'featured';

  // Delay product searching until typing settles.
  const debouncedQuery = useDebounce(query, 300);

  // Clearing search restores the results immediately.
  const effectiveQuery = query.trim()
    ? debouncedQuery.trim()
    : '';

  const isSearching =
    query.trim() !== effectiveQuery;

  const allProducts = getAllProducts();

  // Recalculate only when a catalogue preference changes.
  const visibleProducts = useMemo(
    () =>
      getCatalogueProducts({
        category: selectedCategory,
        space: selectedSpace,
        maxPrice,
        light: selectedLight,
        care: selectedCare,
        size: selectedSize,
        inStock,
        query: effectiveQuery,
        sortBy,
      }),
    [
      selectedCategory,
      selectedSpace,
      maxPrice,
      selectedLight,
      selectedCare,
      selectedSize,
      inStock,
      effectiveQuery,
      sortBy,
    ]
  );

  const categoryName =
    collections.find(
      (category) =>
        category.slug === selectedCategory
    )?.name || 'Unknown Collection';

  const spaceName =
    spaces.find(
      (space) => space.slug === selectedSpace
    )?.name || 'Unknown Space';

  const collectionName = selectedSpace
    ? selectedCategory === 'all'
      ? spaceName
      : `${categoryName} / ${spaceName}`
    : categoryName;

  const activeFilters = [];

  if (selectedCategory !== 'all') {
    activeFilters.push({
      key: 'category',
      label: categoryName,
    });
  }

  if (selectedSpace) {
    activeFilters.push({
      key: 'space',
      label: spaceName,
    });
  }

  if (maxPrice < MAX_CATALOGUE_PRICE) {
    activeFilters.push({
      key: 'maxPrice',
      label: `Up to ${formatCurrency(maxPrice)}`,
    });
  }

  if (selectedLight) {
    activeFilters.push({
      key: 'light',
      label: getOptionLabel(lightOptions, selectedLight),
    });
  }

  if (selectedCare) {
    activeFilters.push({
      key: 'care',
      label: getOptionLabel(careOptions, selectedCare),
    });
  }

  if (selectedSize) {
    activeFilters.push({
      key: 'size',
      label: getOptionLabel(sizeOptions, selectedSize),
    });
  }

  if (inStock) {
    activeFilters.push({
      key: 'inStock',
      label: 'In stock only',
    });
  }

  if (query.trim()) {
    activeFilters.push({
      key: 'q',
      label: `Search: ${query.trim()}`,
    });
  }

  if (sortBy !== 'featured') {
    activeFilters.push({
      key: 'sort',
      label: getOptionLabel(sortOptions, sortBy),
    });
  }

  const hasActiveFilters =
    activeFilters.length > 0;

  function updateFilter(key, value, replace = false) {
    const nextParams = new URLSearchParams(searchParams);

    // Preserve the category of navbar collection routes.
    if (
      !nextParams.has('category') &&
      selectedCategory !== 'all'
    ) {
      nextParams.set('category', selectedCategory);
    }

    const isDefaultValue =
      value === '' ||
      (key === 'category' && value === 'all') ||
      (key === 'sort' && value === 'featured') ||
      (
        key === 'maxPrice' &&
        Number(value) === MAX_CATALOGUE_PRICE
      );

    if (isDefaultValue) {
      nextParams.delete(key);
    } else {
      nextParams.set(key, String(value));
    }

    const nextQuery = nextParams.toString();

    navigate(
      {
        pathname: '/shop',
        search: nextQuery ? `?${nextQuery}` : '',
      },
      {
        replace,
        state: { preserveScroll: true },
      }
    );
  }

  function resetFilters() {
    navigate('/shop', {
      state: { preserveScroll: true },
    });
  }

  function toggleFilters() {
    setIsFilterOpen((previous) => !previous);
  }

  function getCategoryCount(category) {
    return getCatalogueProducts({
      category,
    }).length;
  }

  function getSpaceCount(space) {
    return getCatalogueProducts({
      space,
    }).length;
  }

  const hasCollection =
    selectedCategory !== 'all' ||
    Boolean(selectedSpace);

  return (
    <main className="shop-page">
      <div className="container">

        {/* Breadcrumb */}
        <nav
          className="shop-breadcrumb"
          aria-label="Breadcrumb"
        >
          <Link to="/">Home</Link>

          <ChevronRight size={14} aria-hidden="true" />

          {hasCollection ? (
            <>
              <Link to="/shop">Shop All</Link>

              <ChevronRight
                size={14}
                aria-hidden="true"
              />

              <span aria-current="page">
                {collectionName}
              </span>
            </>
          ) : (
            <span aria-current="page">Shop All</span>
          )}
        </nav>

        {/* Collection introduction */}
        <section
          className="shop-intro"
          aria-labelledby="shop-heading"
        >
          <span className="eyebrow">
            THE BOTANICAL COLLECTION
          </span>

          <h1 id="shop-heading">
            {hasCollection
              ? collectionName
              : 'Explore our collection.'}
          </h1>

          <p>
            Fresh flowers, beautiful plants and thoughtful
            gardening essentials for every corner of your home.
          </p>

          <div className="shop-intro-note">
            Discover {allProducts.length} thoughtfully
            selected products in our demo catalogue.
          </div>
        </section>

        <div className="shop-layout">

          {/* Mobile filters button */}
          <button
            type="button"
            className="catalogue-filter-toggle"
            aria-expanded={isFilterOpen}
            aria-controls="catalogue-sidebar"
            onClick={toggleFilters}
          >
            <SlidersHorizontal
              size={19}
              strokeWidth={1.6}
              aria-hidden="true"
            />

            <span>
              Filters
              {hasActiveFilters
                ? ` (${activeFilters.length})`
                : ''}
            </span>

            {isFilterOpen ? (
              <X size={19} aria-hidden="true" />
            ) : (
              <ChevronRight size={19} aria-hidden="true" />
            )}
          </button>

          {/* Sidebar */}
          <aside
            id="catalogue-sidebar"
            className={
              `shop-sidebar ${
                isFilterOpen
                  ? 'shop-sidebar--open'
                  : ''
              }`
            }
            aria-label="Product filters"
          >
            <div className="shop-sidebar-heading">
              <h2>Filters</h2>

              {hasActiveFilters && (
                <button
                  type="button"
                  className="shop-clear-link filter-reset-button"
                  onClick={resetFilters}
                >
                  Reset all
                </button>
              )}
            </div>

            <FilterList
              title="Category"
              options={collections}
              selected={selectedCategory}
              onSelect={(value) =>
                updateFilter('category', value)
              }
              getCount={getCategoryCount}
            />

            <FilterList
              title="Shop by Space"
              options={spaceCollections}
              selected={selectedSpace}
              onSelect={(value) =>
                updateFilter('space', value)
              }
              getCount={getSpaceCount}
            />

            {/* Maximum price */}
            <div className="shop-filter-group">
              <h3>Price Range</h3>

              <div className="price-filter-heading">
                <label htmlFor="max-price">
                  Maximum price
                </label>

                <strong>
                  {formatCurrency(maxPrice)}
                </strong>
              </div>

              <input
                id="max-price"
                className="price-range-input"
                type="range"
                min="0"
                max={MAX_CATALOGUE_PRICE}
                step="1"
                value={maxPrice}
                aria-valuetext={formatCurrency(maxPrice)}
                onChange={(event) =>
                  updateFilter(
                    'maxPrice',
                    event.target.value,
                    true
                  )
                }
              />

              <div className="price-range-labels">
                <span>{formatCurrency(0)}</span>

                <span>
                  {formatCurrency(MAX_CATALOGUE_PRICE)}
                </span>
              </div>
            </div>

            {/* Plant preferences */}
            <div className="shop-filter-group">
              <h3>Plant Preferences</h3>

              <p className="plant-filter-note">
                These filters apply to living plants.
              </p>

              <div className="advanced-filter-fields">
                <FilterSelect
                  label="Sunlight"
                  value={selectedLight}
                  options={lightOptions}
                  onChange={(value) =>
                    updateFilter('light', value)
                  }
                />

                <FilterSelect
                  label="Care level"
                  value={selectedCare}
                  options={careOptions}
                  onChange={(value) =>
                    updateFilter('care', value)
                  }
                />

                <FilterSelect
                  label="Plant size"
                  value={selectedSize}
                  options={sizeOptions}
                  onChange={(value) =>
                    updateFilter('size', value)
                  }
                />
              </div>
            </div>

            {/* Availability */}
            <div className="shop-filter-group">
              <h3>Availability</h3>

              <label className="stock-filter-label">
                <input
                  type="checkbox"
                  checked={inStock}
                  onChange={(event) =>
                    updateFilter(
                      'inStock',
                      event.target.checked ? 'true' : ''
                    )
                  }
                />

                <span>In-stock products only</span>
              </label>
            </div>

            <p className="filter-count-note">
              Collection counts show totals before
              additional filters are applied.
            </p>

            <button
              type="button"
              className="primary-button mobile-filter-done"
              onClick={() => setIsFilterOpen(false)}
            >
              Show {visibleProducts.length}{' '}
              {visibleProducts.length === 1
                ? 'Product'
                : 'Products'}
            </button>

            <div className="shop-sidebar-note">
              <span className="eyebrow">
                NEED A LITTLE GUIDANCE?
              </span>

              <p>
                Find the right plant for your
                space and lifestyle.
              </p>

              <Link
                to="/plant-finder"
                className="shop-finder-link"
              >
                Find My Plant

                <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </aside>

          {/* Search and product results */}
          <section
            className="shop-results"
            aria-labelledby="shop-results-heading"
          >
            <ProductSearch
              query={query}
              onQueryChange={(value) =>
                updateFilter('q', value, true)
              }
              isSearching={isSearching}
              focusOnMount={
                location.state?.focusSearch === true
              }
            />

            {/* Results and sorting */}
            <div className="shop-results-toolbar">
              <h2
                id="shop-results-heading"
                aria-live="polite"
              >
                {visibleProducts.length}{' '}
                {visibleProducts.length === 1
                  ? 'product'
                  : 'products'}
              </h2>

              <label className="shop-sort-field">
                <span>Sort by:</span>

                <select
                  value={sortBy}
                  onChange={(event) =>
                    updateFilter(
                      'sort',
                      event.target.value
                    )
                  }
                >
                  {sortOptions.map((option) => (
                    <option
                      key={option.value}
                      value={option.value}
                    >
                      {option.label}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            {/* Active filters */}
            {hasActiveFilters && (
              <div className="shop-active-filters">
                {activeFilters.map((filter) => (
                  <button
                    key={filter.key}
                    type="button"
                    className="shop-filter-chip"
                    aria-label={
                      `Remove filter: ${filter.label}`
                    }
                    onClick={() =>
                      updateFilter(filter.key, '')
                    }
                  >
                    {filter.label}

                    <X size={14} aria-hidden="true" />
                  </button>
                ))}

                <button
                  type="button"
                  className="filter-clear-all"
                  onClick={resetFilters}
                >
                  Clear all
                </button>
              </div>
            )}

            <div
              className="shop-result-content"
              aria-busy={isSearching}
            >
              {/* Product grid */}
              {visibleProducts.length > 0 ? (
                <div className="shop-product-grid">
                  {visibleProducts.map((product) => (
                    <ProductCard
                      key={product.id}
                      product={product}
                    />
                  ))}
                </div>
              ) : (
                <div className="shop-empty-state">
                  <div className="shop-empty-icon">
                    <SearchX
                      size={36}
                      strokeWidth={1.4}
                      aria-hidden="true"
                    />
                  </div>

                  <h3>No products found</h3>

                  <p>
                    Try a different search term, adjust
                    your filters or increase your budget.
                  </p>

                  <button
                    type="button"
                    className="primary-button"
                    onClick={resetFilters}
                  >
                    Reset Search and Filters
                  </button>
                </div>
              )}
            </div>

            <p className="shop-demo-note">
              Portfolio demonstration. Product prices,
              stock quantities and customer ratings
              are illustrative.
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}

export default ShopPage;
