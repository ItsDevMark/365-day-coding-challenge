export function formatShowCardLabel(title, episodes) {
  return `${title} — ${episodes}`;
}

export function filterActive(items = []) {
  return items.filter((item) => item.active);
}
