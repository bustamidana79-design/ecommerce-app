export function getSimulatedDiscount(product) {
  const isOnSale = product.id % 4 === 0;

  if (!isOnSale) {
    return { onSale: false, originalPrice: null, percentOff: 0 };
  }

  const percentOff = 15;
  const originalPrice = product.price / (1 - percentOff / 100);

  return { onSale: true, originalPrice, percentOff };
}
