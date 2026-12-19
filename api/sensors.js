const app = require('../server/index.cjs');

module.exports = (req, res) => {
  const url = new URL(req.url, 'https://localhost');
  const id = url.searchParams.get('item') || req.query?.item || url.pathname.split('/')[3];
  url.searchParams.delete('item');
  req.url = '/api/sensors' + (id ? '/' + encodeURIComponent(id) : '') + url.search;
  return app(req, res);
};
