export function formatGoalRingLabel(label, steps) {
  return `${label} — ${steps}`;
}

export function filterActive(items = []) {
  return items.filter((item) => item.active);
}
