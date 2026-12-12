export function formatExerciseRowLabel(name, sets) {
  return `${name} — ${sets}`;
}

export function filterActive(items = []) {
  return items.filter((item) => item.active);
}
