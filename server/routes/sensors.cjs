const express = require('express');
const sensors = require('../data/sensors.json');

const router = express.Router();
const brands = [...new Set(sensors.map(sensor => sensor.brand))].sort();

function readNumber(value, name, maximum = Infinity) {
  if (value === undefined || value === '') return undefined;
  const number = typeof value === 'string' && value.trim() ? Number(value) : NaN;
  if (!Number.isFinite(number) || number < 0 || number > maximum) {
    throw new Error(`Invalid ${name}.`);
  }
  return number;
}

function readFilters(query) {
  const { brand = '' } = query;
  if (typeof brand !== 'string') throw new Error('Invalid brand.');

  const minPrice = readNumber(query.minPrice, 'minPrice');
  const maxPrice = readNumber(query.maxPrice, 'maxPrice');
  const minRating = readNumber(query.minRating, 'minRating', 5);
  if (minPrice !== undefined && maxPrice !== undefined && minPrice > maxPrice) {
    throw new Error('minPrice must be less than or equal to maxPrice.');
  }
  return { brand, minPrice, maxPrice, minRating };
}

router.get('/', (req, res) => {
  let filters;
  try {
    filters = readFilters(req.query);
  } catch (error) {
    return res.status(400).json({ message: error.message });
  }

  const { brand, minPrice, maxPrice, minRating } = filters;
  const items = sensors.filter(
    sensor =>
      (!brand || sensor.brand === brand) &&
      (minPrice === undefined || sensor.price >= minPrice) &&
      (maxPrice === undefined || sensor.price <= maxPrice) &&
      (minRating === undefined || sensor.rating >= minRating)
  );
  res.json({ items, brands, total: sensors.length });
});

router.get('/:id', (req, res) => {
  const sensor = sensors.find(item => String(item.id) === req.params.id);
  if (!sensor) return res.status(404).json({ message: 'Sensor not found.' });
  res.json(sensor);
});

module.exports = router;
