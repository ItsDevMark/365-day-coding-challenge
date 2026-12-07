export function formatBookItemLabel(title, author) {
  return `${title} — ${author}`;
}

export function filterActive(items = []) {
  return items.filter((item) => item.active);
}
