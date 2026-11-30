export function formatAisleItemLabel(item, qty) {
  return `${item} — ${qty}`;
}

export function filterActive(items = []) {
  return items.filter((item) => item.active);
}
