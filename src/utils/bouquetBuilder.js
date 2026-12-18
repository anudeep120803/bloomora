export function getBouquetSummary(
  products,
  selection,
  cart = []
) {
  const lines = [];
  const errors = [];

  const productMap = new Map(
    products.map((product) => [
      product.id,
      product,
    ])
  );

  for (const [productId, quantity] of Object.entries(selection)) {
    if (quantity === 0) {
      continue;
    }

    const product = productMap.get(productId);

    if (
      !product ||
      !Number.isSafeInteger(quantity) ||
      quantity < 1
    ) {
      errors.push('Invalid bouquet selection.');
      continue;
    }

    const quantityInCart =
      cart.find(
        (item) => item.productId === productId
      )?.quantity || 0;

    const remainingStock = Math.max(
      0,
      product.stock - quantityInCart
    );

    if (quantity > remainingStock) {
      errors.push(
        `Only ${remainingStock} units of ${product.name} are available.`
      );

      continue;
    }

    lines.push({
      product,
      quantity,
      lineTotal: product.price * quantity,
    });
  }

  const totalQuantity = lines.reduce(
    (total, line) => total + line.quantity,
    0
  );

  const subtotal = lines.reduce(
    (total, line) => total + line.lineTotal,
    0
  );

  return {
    lines,
    errors,
    totalQuantity,
    subtotal,

    canAddToCart:
      totalQuantity > 0 &&
      errors.length === 0,
  };
}