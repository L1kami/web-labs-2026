const express = require('express');
const { existsSync } = require('node:fs');
const path = require('node:path');
const sensorRoutes = require('./routes/sensors.cjs');

const app = express();
app.use('/api/sensors', sensorRoutes);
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
