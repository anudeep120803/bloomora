
import { products } from '../data/products.js';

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

export function getCatalogueProducts({
  category = 'all',
  space = '',
} = {}) {
  return products.filter((product) => {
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

    return matchesCategory && matchesSpace;
  });
}
