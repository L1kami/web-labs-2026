export const emptyFilters = { brand: '', minPrice: '', maxPrice: '', minRating: '' };

export function matchesText(sensor, query) {
  const term = query.trim().toLowerCase();
  const { name, brand, description, type, finish } = sensor;
  return [name, brand, description, type, finish].some(value => value.toLowerCase().includes(term));
}
