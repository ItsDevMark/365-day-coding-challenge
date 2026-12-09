export function formatUnitRowLabel(unit, value) {
  return `${unit} — ${value}`;
}

export function filterActive(items = []) {
  return items.filter((item) => item.active);
}
