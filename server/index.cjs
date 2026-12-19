const express = require('express');
const { existsSync } = require('node:fs');
const path = require('node:path');
const sensors = require('../src/sensors.json');

const app = express();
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

app.get('/api/sensors', (req, res) => {
  let filters;
  try {
    filters = readFilters(req.query);
  } catch (error) {
    return res.status(400).json({ message: error.message });
  }

  const { brand, minPrice, maxPrice, minRating } = filters;
  const items = sensors.filter(sensor =>
    (!brand || sensor.brand === brand) &&
    (minPrice === undefined || sensor.price >= minPrice) &&
    (maxPrice === undefined || sensor.price <= maxPrice) &&
    (minRating === undefined || sensor.rating >= minRating)
  );
  res.json({ items, brands, total: sensors.length });
});

app.get('/api/sensors/:id', (req, res) => {
  const sensor = sensors.find(item => String(item.id) === req.params.id);
  if (!sensor) return res.status(404).json({ message: 'Sensor not found.' });
  res.json(sensor);
});

app.use('/api', (_req, res) => res.status(404).json({ message: 'Endpoint not found.' }));

if (process.argv.includes('--serve')) {
  const build = path.resolve(__dirname, '../build');
  const index = path.join(build, 'index.html');
  if (!existsSync(index)) {
    console.error('Run npm run build before npm run serve.');
    process.exit(1);
  }
  app.use(express.static(build));
  app.get('/{*page}', (req, res, next) => {
    if (path.extname(req.path) || !req.accepts('html')) return next();
    res.sendFile(index);
  });
}

module.exports = app;

if (require.main === module) {
  const port = Number(process.env.API_PORT || 4000);
  app.listen(port, '127.0.0.1', error => {
    if (error) {
      console.error(`Could not start Smart Sensors: ${error.message}`);
      process.exitCode = 1;
      return;
    }
    console.log(`Smart Sensors: http://127.0.0.1:${port}`);
  });
}
