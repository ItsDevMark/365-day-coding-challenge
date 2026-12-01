export function formatDayCardLabel(day, temp) {
  return `${day} — ${temp}`;
}

export function filterActive(items = []) {
  return items.filter((item) => item.active);
}
