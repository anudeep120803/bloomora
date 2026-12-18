export const FREE_DELIVERY_THRESHOLD = 1000;

export function getDeliveryProgress(subtotal) {
  const amountRemaining = Math.max(
    0,
    FREE_DELIVERY_THRESHOLD - subtotal
  );

  const progress = Math.min(
    100,
    Math.max(
      0,
      (subtotal / FREE_DELIVERY_THRESHOLD) * 100
    )
  );

  return {
    amountRemaining,
    progress,
    qualifiesForFreeDelivery: amountRemaining === 0,
  };
}