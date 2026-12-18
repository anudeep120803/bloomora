export function normaliseWishlist(items, isKnownProduct) {
  if (!Array.isArray(items)) {
    return [];
  }

  return [
    ...new Set(
      items.filter(
        (id) =>
          typeof id === 'string' &&
          id.trim() !== '' &&
          isKnownProduct(id)
      )
    ),
  ];
}

export function parseStoredWishlist(rawValue, isKnownProduct) {
  try {
    return normaliseWishlist(
      JSON.parse(rawValue),
      isKnownProduct
    );
  } catch {
    return [];
  }
}

export function toggleWishlistItem(items, productId, isKnownProduct) {
  if (
    typeof productId !== 'string' ||
    !isKnownProduct(productId)
  ) {
    return items;
  }

  if (items.includes(productId)) {
    return items.filter((id) => id !== productId);
  }

  return [...items, productId];
}

export function removeWishlistItem(items, productId) {
  return items.filter((id) => id !== productId);
}