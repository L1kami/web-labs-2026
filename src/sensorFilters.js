export const emptyFilters = { brand: '', minPrice: '', maxPrice: '', minRating: '' };

export function filterByProperties(sensors, { brand, minPrice, maxPrice, minRating }) {
  return sensors.filter(sensor =>
    (!brand || sensor.brand === brand) &&
    (minPrice === '' || sensor.price >= Number(minPrice)) &&
    (maxPrice === '' || sensor.price <= Number(maxPrice)) &&
    (minRating === '' || sensor.rating >= Number(minRating))
  );
}

export function matchesText(sensor, query) {
  const term = query.trim().toLowerCase();
  const { name, brand, description, type, finish } = sensor;
  return [name, brand, description, type, finish].some(value => value.toLowerCase().includes(term));
}
