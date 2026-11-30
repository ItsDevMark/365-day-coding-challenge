export function formatOptionBtnLabel(label, score) {
  return `${label} — ${score}`;
}

export function filterActive(items = []) {
  return items.filter((item) => item.active);
}
