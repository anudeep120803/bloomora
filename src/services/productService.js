
import { products } from '../data/products.js';

export const MAX_CATALOGUE_PRICE = Math.max(
  1000,
  Math.ceil(
    Math.max(...products.map((product) => product.price)) / 100
  ) * 100
);

export function getAllProducts() {
  return [...products];
}

export function getProductBySlug(slug) {
  return products.find(
    (product) => product.slug === slug
  );
}

export function getProductById(id) {
  return products.find(
    (product) => product.id === id
  );
}

export function getFeaturedProducts(limit = 4) {
  return products
    .filter((product) => product.featured)
    .slice(0, limit);
}

export function getProductsByCategory(category) {
  return products.filter(
    (product) => product.category === category
  );
}

export function getProductsBySpace(space) {
  return products.filter(
    (product) =>
      product.isPlant &&
      product.spaces.includes(space)
  );
}

export function getAvailableProducts() {
  return products.filter(
    (product) => product.stock > 0
  );
}

export function getPlantProducts() {
  return products.filter(
    (product) => product.isPlant
  );
}

// Normalise text for case-insensitive searching.
function normaliseText(value) {
  return String(value ?? '')
    .trim()
    .toLowerCase();
}

// Check whether all search words match the product.
function matchesSearchQuery(product, query) {
  const searchText = normaliseText(query);

  if (!searchText) {
    return true;
  }

  const searchableText = normaliseText(
    [
      product.name,
      product.categoryName,
      product.description,
    ].join(' ')
  );

  const searchWords = searchText.split(/\s+/);

  return searchWords.every((word) =>
    searchableText.includes(word)
  );
}

// Generate product-name suggestions.
export function getSearchSuggestions(query, limit = 5) {
  const searchText = normaliseText(query);

  if (!searchText) {
    return [];
  }

  return products
    .filter((product) =>
      normaliseText(product.name).includes(searchText)
    )
    .slice(0, limit);
}

// Sort a copy without mutating the original array.
export function sortProducts(items, sortBy = 'featured') {
  const sortedProducts = [...items];

  switch (sortBy) {
    case 'price-low-high':
      return sortedProducts.sort(
        (a, b) => a.price - b.price
      );

    case 'price-high-low':
      return sortedProducts.sort(
        (a, b) => b.price - a.price
      );

    case 'top-rated':
      return sortedProducts.sort(
        (a, b) => b.rating - a.rating
      );

    case 'name-az':
      return sortedProducts.sort(
        (a, b) => a.name.localeCompare(b.name, 'en-IN')
      );

    case 'name-za':
      return sortedProducts.sort(
        (a, b) => b.name.localeCompare(a.name, 'en-IN')
      );

    case 'featured':
    default:
      return sortedProducts.sort(
        (a, b) =>
          Number(b.featured) - Number(a.featured)
      );
  }
}

// Main catalogue filtering and searching function.
export function getCatalogueProducts({
  category = 'all',
  space = '',
  maxPrice = Infinity,
  light = '',
  care = '',
  size = '',
  inStock = false,
  query = '',
  sortBy = 'featured',
} = {}) {
  const filteredProducts = products.filter((product) => {
    const matchesCategory =
      category === 'all' ||
      (category === 'plants' && product.isPlant) ||
      product.category === category;

    const matchesSpace =
      !space ||
      (
        product.isPlant &&
        product.spaces.includes(space)
      );

    const matchesPrice =
      product.price <= maxPrice;

    const matchesLight =
      !light ||
      (
        product.isPlant &&
        product.lightLevels.includes(light)
      );

    const matchesCare =
      !care ||
      (
        product.isPlant &&
        product.careLevel === care
      );

    const matchesSize =
      !size ||
      (
        product.isPlant &&
        product.size === size
      );

    const matchesAvailability =
      !inStock || product.stock > 0;

    const matchesSearch =
      matchesSearchQuery(product, query);

    return (
      matchesCategory &&
      matchesSpace &&
      matchesPrice &&
      matchesLight &&
      matchesCare &&
      matchesSize &&
      matchesAvailability &&
      matchesSearch
    );
  });

  return sortProducts(filteredProducts, sortBy);
}
