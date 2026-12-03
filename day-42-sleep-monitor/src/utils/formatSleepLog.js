export function formatNightCardLabel(date, hours) {
  return `${date} — ${hours}`;
}

export function filterActive(items = []) {
  return items.filter((item) => item.active);
}
