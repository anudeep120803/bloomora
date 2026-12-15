
import { useState, useEffect, useRef } from 'react';
import { Search, X } from 'lucide-react';

import {
  getSearchSuggestions,
} from '../../services/productService';

const STORAGE_KEY = 'bloomora-recent-searches';
const MAX_RECENT_SEARCHES = 5;

function loadRecentSearches() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);

    const parsed = stored ? JSON.parse(stored) : [];

    return Array.isArray(parsed)
      ? parsed
          .filter((item) => typeof item === 'string')
          .slice(0, MAX_RECENT_SEARCHES)
      : [];
  } catch {
    return [];
  }
}

function persistRecentSearches(searches) {
  try {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(searches)
    );
  } catch {
    // Search remains functional if storage is unavailable.
  }
}

function ProductSearch({
  query,
  onQueryChange,
  isSearching,
  focusOnMount = false,
}) {
  const inputRef = useRef(null);

  const [recentSearches, setRecentSearches] =
    useState(loadRecentSearches);

  const suggestions = getSearchSuggestions(query);

  useEffect(() => {
    if (focusOnMount) {
      inputRef.current?.focus();
    }
  }, [focusOnMount]);

  function rememberSearch(value) {
    const cleanedValue = value.trim();

    if (!cleanedValue) {
      return;
    }

    const updatedSearches = [
      cleanedValue,
      ...recentSearches.filter(
        (item) =>
          item.toLowerCase() !==
          cleanedValue.toLowerCase()
      ),
    ].slice(0, MAX_RECENT_SEARCHES);

    setRecentSearches(updatedSearches);
    persistRecentSearches(updatedSearches);
  }

  function handleSubmit(event) {
    event.preventDefault();
    rememberSearch(query);
  }

  function selectSearch(value) {
    onQueryChange(value);
    rememberSearch(value);
    inputRef.current?.focus({
      preventScroll: true,
    });
  }

  function clearSearch() {
    onQueryChange('');
    inputRef.current?.focus({
      preventScroll: true,
    });
  }

  function clearRecentSearches() {
    setRecentSearches([]);
    persistRecentSearches([]);
  }

  const hasQuery = Boolean(query.trim());

  return (
    <div className="product-search-panel">
      <form
        className="product-search-form"
        role="search"
        onSubmit={handleSubmit}
      >
        <label htmlFor="product-search">
          Search our collection
        </label>

        <div className="product-search-row">
          <div className="product-search-input-wrap">
            <Search
              size={20}
              strokeWidth={1.6}
              aria-hidden="true"
            />

            <input
              ref={inputRef}
              id="product-search"
              type="search"
              value={query}
              maxLength={100}
              autoComplete="off"
              placeholder="Search flowers, plants and more..."
              onChange={(event) =>
                onQueryChange(event.target.value)
              }
            />

            {query && (
              <button
                type="button"
                className="product-search-clear"
                aria-label="Clear search"
                onClick={clearSearch}
              >
                <X size={18} aria-hidden="true" />
              </button>
            )}
          </div>

          <button
            type="submit"
            className="product-search-submit"
          >
            Search
          </button>
        </div>
      </form>

      <p
        className="product-search-status"
        role="status"
      >
        {isSearching
          ? 'Updating search results...'
          : ''}
      </p>

      {hasQuery && suggestions.length > 0 && (
        <div className="product-search-suggestions">
          <span>Suggestions</span>

          <div className="search-term-list">
            {suggestions.map((product) => (
              <button
                key={product.id}
                type="button"
                className="search-term-button"
                onClick={() =>
                  selectSearch(product.name)
                }
              >
                {product.name}
              </button>
            ))}
          </div>
        </div>
      )}

      {!hasQuery && recentSearches.length > 0 && (
        <div className="product-recent-searches">
          <div className="recent-search-heading">
            <span>Recent searches</span>

            <button
              type="button"
              onClick={clearRecentSearches}
            >
              Clear history
            </button>
          </div>

          <div className="search-term-list">
            {recentSearches.map((term) => (
              <button
                key={term}
                type="button"
                className="search-term-button"
                onClick={() => selectSearch(term)}
              >
                {term}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default ProductSearch;
