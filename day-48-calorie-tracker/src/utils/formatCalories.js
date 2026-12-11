export function formatMealRowLabel(meal, kcal) {
  return `${meal} — ${kcal}`;
}

export function filterActive(items = []) {
  return items.filter((item) => item.active);
}
