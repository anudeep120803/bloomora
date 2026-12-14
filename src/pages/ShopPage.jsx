
import { useState } from 'react';
import {
  Link,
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

import { categories } from '../data/categories';
import { spaces } from '../data/spaces';

import {
  getAllProducts,
  getCatalogueProducts,
} from '../services/productService';

import './ShopPage.css';

const collections = [
  {
    slug: 'all',
    name: 'All Products',
  },
  {
    slug: 'plants',
    name: 'All Plants',
  },
  ...categories,
];

function ShopPage({ initialCategory = 'all' }) {
  const [searchParams] = useSearchParams();

  const [isFilterOpen, setIsFilterOpen] =
    useState(false);

  const selectedCategory =
    searchParams.get('category') || initialCategory;

  const selectedSpace =
    searchParams.get('space') || '';

  const allProducts = getAllProducts();

  const visibleProducts = getCatalogueProducts({
    category: selectedCategory,
    space: selectedSpace,
  });

  const categoryName =
    collections.find(
      (category) => category.slug === selectedCategory
    )?.name || 'Unknown Collection';

  const spaceName =
    spaces.find(
      (space) => space.slug === selectedSpace
    )?.name || 'Unknown Space';

  const hasActiveFilters =
    selectedCategory !== 'all' ||
    Boolean(selectedSpace);

  const collectionName = selectedSpace
    ? selectedCategory === 'all'
      ? spaceName
      : `${categoryName} / ${spaceName}`
    : categoryName;

  function closeFilters() {
    setIsFilterOpen(false);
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

  return (
    <main className="shop-page">
      <div className="container">

        {/* Breadcrumb navigation */}
        <nav
          className="shop-breadcrumb"
          aria-label="Breadcrumb"
        >
          <Link to="/">Home</Link>

          <ChevronRight
            size={14}
            aria-hidden="true"
          />

          {hasActiveFilters ? (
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
            <span aria-current="page">
              Shop All
            </span>
          )}
        </nav>

        {/* Collection heading */}
        <section
          className="shop-intro"
          aria-labelledby="shop-heading"
        >
          <span className="eyebrow">
            THE BOTANICAL COLLECTION
          </span>

          <h1 id="shop-heading">
            {hasActiveFilters
              ? collectionName
              : 'Explore our collection.'}
          </h1>

          <p>
            Fresh flowers, beautiful plants and
            thoughtful gardening essentials for
            every corner of your home.
          </p>

          <div className="shop-intro-note">
            Discover {allProducts.length} thoughtfully
            selected products in our demo catalogue.
          </div>
        </section>

        <div className="shop-layout">

          {/* Mobile filter control */}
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

            <span>Browse Collections</span>

            {isFilterOpen ? (
              <X
                size={19}
                aria-hidden="true"
              />
            ) : (
              <ChevronRight
                size={19}
                aria-hidden="true"
              />
            )}
          </button>

          {/* Catalogue sidebar */}
          <aside
            id="catalogue-sidebar"
            className={
              `shop-sidebar ${
                isFilterOpen
                  ? 'shop-sidebar--open'
                  : ''
              }`
            }
            aria-label="Product collections"
          >
            <div className="shop-sidebar-heading">
              <h2>Collections</h2>

              {hasActiveFilters && (
                <Link
                  to="/shop"
                  className="shop-clear-link"
                  onClick={closeFilters}
                >
                  Clear
                </Link>
              )}
            </div>

            <nav
              className="shop-filter-group"
              aria-label="Shop by category"
            >
              <h3>Category</h3>

              <ul className="shop-filter-list">
                {collections.map((category) => {
                  const isActive =
                    selectedCategory === category.slug &&
                    !selectedSpace;

                  return (
                    <li key={category.slug}>
                      <Link
                        to={
                          category.slug === 'all'
                            ? '/shop'
                            : `/shop?category=${category.slug}`
                        }
                        className={
                          `shop-filter-link ${
                            isActive ? 'is-active' : ''
                          }`
                        }
                        aria-current={
                          isActive ? 'page' : undefined
                        }
                        onClick={closeFilters}
                      >
                        <span>{category.name}</span>

                        <span className="shop-filter-count">
                          {getCategoryCount(category.slug)}
                        </span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </nav>

            <nav
              className="shop-filter-group"
              aria-label="Shop by space"
            >
              <h3>Shop by Space</h3>

              <ul className="shop-filter-list">
                {spaces.map((space) => {
                  const isActive =
                    selectedSpace === space.slug &&
                    selectedCategory === 'all';

                  return (
                    <li key={space.slug}>
                      <Link
                        to={`/shop?space=${space.slug}`}
                        className={
                          `shop-filter-link ${
                            isActive ? 'is-active' : ''
                          }`
                        }
                        aria-current={
                          isActive ? 'page' : undefined
                        }
                        onClick={closeFilters}
                      >
                        <span>{space.name}</span>

                        <span className="shop-filter-count">
                          {getSpaceCount(space.slug)}
                        </span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </nav>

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

                <ArrowRight
                  size={16}
                  aria-hidden="true"
                />
              </Link>
            </div>
          </aside>

          {/* Catalogue results */}
          <section
            className="shop-results"
            aria-labelledby="shop-results-heading"
          >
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

              <span>{collectionName}</span>
            </div>

            {/* Active collection */}
            {hasActiveFilters && (
              <div className="shop-active-filters">
                <Link
                  to="/shop"
                  className="shop-filter-chip"
                  aria-label={
                    `Clear collection filter: ${collectionName}`
                  }
                  onClick={closeFilters}
                >
                  {collectionName}

                  <X
                    size={14}
                    aria-hidden="true"
                  />
                </Link>
              </div>
            )}

            {/* Product results */}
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
                  We couldn't find any products
                  matching this collection.
                  Try exploring another category.
                </p>

                <Link
                  to="/shop"
                  className="primary-button"
                  onClick={closeFilters}
                >
                  Browse All Products
                </Link>
              </div>
            )}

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
