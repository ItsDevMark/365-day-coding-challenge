export function getTextStats(text = '') {
  const trimmed = text.trim();
  const words = trimmed ? trimmed.split(/\s+/).length : 0;
  return { words, chars: text.length, readMin: Math.max(1, Math.ceil(words / 200)) };
}
