export function formatPersonRowLabel(name, share) {
  return `${name} — ${share}`;
}

export function filterActive(items = []) {
  return items.filter((item) => item.active);
}
