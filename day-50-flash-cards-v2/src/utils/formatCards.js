export function formatDeckTileLabel(topic, count) {
  return `${topic} — ${count}`;
}

export function filterActive(items = []) {
  return items.filter((item) => item.active);
}
