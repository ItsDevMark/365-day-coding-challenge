export function formatTaskCardLabel(title, status) {
  return `${title} — ${status}`;
}

export function filterActive(items = []) {
  return items.filter((item) => item.active);
}
