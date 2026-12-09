export const STORAGE_KEY = 'geospin:favorites:v1';
export const destinationKey = name => name.trim().toLocaleLowerCase();
export function readFavorites(storage) {
  try {
    const data = JSON.parse(storage.getItem(STORAGE_KEY) || '[]');
    if (!Array.isArray(data)) return [];
    return [...new Map(data.filter(x => typeof x === 'string' && x.trim()).map(x => [destinationKey(x), x.trim()])).values()];
  } catch { return []; }
}
export function toggleDestination(items, name) {
  const clean = name.trim();
  if (!clean) return items;
  return items.some(x => destinationKey(x) === destinationKey(clean))
    ? items.filter(x => destinationKey(x) !== destinationKey(clean))
    : [...items, clean];
}
