export function formatSoundTileLabel(name, volume) {
  return `${name} — ${volume}`;
}

export function filterActive(items = []) {
  return items.filter((item) => item.active);
}
