export function formatCoinLabel(symbol, price) {
  return `${symbol} — ${price}`;
}

export function filterActive(items = []) {
  return items.filter((item) => item.active);
}
