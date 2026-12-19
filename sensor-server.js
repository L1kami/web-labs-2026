const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');

const defaultDataFile = path.join(__dirname, 'data', 'sensors.json');
const staticFiles = {
    '/': ['index.html', 'text/html; charset=utf-8'],
    '/index.html': ['index.html', 'text/html; charset=utf-8'],
    '/create.html': ['create.html', 'text/html; charset=utf-8'],
    '/edit.html': ['edit.html', 'text/html; charset=utf-8'],
    '/css/style.css': ['css/style.css', 'text/css; charset=utf-8'],
    '/js/app.js': ['js/app.js', 'text/javascript; charset=utf-8']
};

function sendJson(res, status, value) {
    res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' });
    res.end(JSON.stringify(value));
}
function fail(status, message) {
    return Object.assign(new Error(message), { status });
}
async function readBody(req) {
    if ((req.headers['content-type'] || '').split(';')[0].trim().toLowerCase() !== 'application/json') {
        throw fail(415, 'Use application/json.');
    }
    if (req.body !== undefined) {
        if (typeof req.body === 'object') return req.body;
        try { return JSON.parse(req.body); }
        catch { throw fail(400, 'Invalid JSON.'); }
    }
    let body = '';
    for await (const chunk of req) {
        body += chunk;
        if (Buffer.byteLength(body) > 65536) throw fail(413, 'Request is too large.');
    }
    try { return JSON.parse(body); }
    catch { throw fail(400, 'Invalid JSON.'); }
}
function validate(value) {
    if (!value || typeof value !== 'object' || Array.isArray(value)) throw fail(400, 'Invalid sensor data.');
    const { id, name, brand, power_usage, price } = value;
    if (!Number.isSafeInteger(id) || id < 1) throw fail(400, 'ID must be a positive integer.');
    if (typeof name !== 'string' || name.trim().length < 2 || typeof brand !== 'string' || brand.trim().length < 2) {
        throw fail(400, 'Name and brand must contain at least two characters.');
    }
    const validNumber = (n, max, factor) => typeof n === 'number' && Number.isFinite(n) && n >= 0 && n <= max && Math.abs(n * factor - Math.round(n * factor)) < 1e-6;
    if (!validNumber(power_usage, 10000, 10)) throw fail(400, 'Power usage must be 0–10000 W, in steps of 0.1.');
    if (!validNumber(price, 1000000, 100)) throw fail(400, 'Price must be 0–1000000 USD, in steps of 0.01.');
    return { id, name: name.trim(), brand: brand.trim(), power_usage, price };
}
function createServer(dataFile = defaultDataFile, demo = null) {
    // Read persistent storage at startup; write each successful mutation to disk.
    let sensors = demo ? demo.load() : JSON.parse(fs.readFileSync(dataFile, 'utf8'));
    function save(next) {
        if (demo) { demo.save(next); sensors = next; return; }
        const tempFile = `${dataFile}.tmp`;
        fs.writeFileSync(tempFile, JSON.stringify(next, null, 2) + '\n');
        fs.renameSync(tempFile, dataFile);
        sensors = next;
    }
    return http.createServer(async (req, res) => {
        try {
            const url = new URL(req.url, 'http://localhost');
            const method = req.method;
            const pathname = url.pathname;
            if (pathname === '/api/sensors') {
                if (method === 'GET') return sendJson(res, 200, sensors);
                if (method === 'POST') {
                    const sensor = validate(await readBody(req));
                    if (sensors.some(item => item.id === sensor.id)) throw fail(409, 'A sensor with this ID already exists.');
                    save([...sensors, sensor]);
                    res.setHeader('Location', `/api/sensors/${sensor.id}`);
                    return sendJson(res, 201, sensor);
                }
                res.setHeader('Allow', 'GET, POST');
                throw fail(405, 'Method not allowed.');
            }
            const match = pathname.match(/^\/api\/sensors\/(\d+)$/);
            if (match) {
                const id = Number(match[1]);
                if (!['GET', 'PUT', 'DELETE'].includes(method)) {
                    res.setHeader('Allow', 'GET, PUT, DELETE');
                    throw fail(405, 'Method not allowed.');
                }
                const replacement = method === 'PUT' ? validate(await readBody(req)) : null;
                const sensor = sensors.find(item => item.id === id);
                if (!sensor) throw fail(404, 'Sensor not found.');
                if (method === 'GET') return sendJson(res, 200, sensor);
                if (method === 'PUT') {
                    if (replacement.id !== id) throw fail(400, 'Sensor ID cannot be changed.');
                    save(sensors.map(item => item.id === id ? replacement : item));
                    return sendJson(res, 200, replacement);
                }
                save(sensors.filter(item => item.id !== id));
                res.writeHead(204, { 'Cache-Control': 'no-store' });
                return res.end();
            }
            if ((method === 'GET' || method === 'HEAD') && Object.hasOwn(staticFiles, pathname)) {
                const [file, type] = staticFiles[pathname];
                const content = fs.readFileSync(path.join(__dirname, file));
                res.writeHead(200, { 'Content-Type': type, 'Cache-Control': 'no-store' });
                return res.end(method === 'HEAD' ? undefined : content);
            }
            throw fail(404, 'Not found.');
        } catch (error) {
            if (!error.status) console.error(error);
            if (!res.headersSent) sendJson(res, error.status || 500, error.status ? error.message : 'Internal server error.');
        }
    });
}
if (require.main === module) {
    const port = Number(process.env.PORT || 3000);
    createServer().listen(port, '127.0.0.1', () => console.log(`Smart Sensors: http://localhost:${port}`));
}
module.exports = { createServer, validate };
