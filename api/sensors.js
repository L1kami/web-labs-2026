// Vercel demo: keep each visitor's small sample collection separate.
const { createServer, validate } = require('../sensor-server');
const initial = require('../data/sensors.json');

module.exports = (req, res) => {
    const demo = {
        load() {
            const cookie = (req.headers.cookie || '').split('; ').find(v => v.startsWith('devices='));
            if (!cookie) return initial;
            try {
                const rows = JSON.parse(Buffer.from(cookie.slice(8), 'base64url').toString());
                return rows.map(validate);
            } catch { return initial; }
        },
        save(rows) {
            const data = Buffer.from(JSON.stringify(rows)).toString('base64url');
            if (data.length > 3600) throw Object.assign(new Error('Demo storage is full.'), { status: 413 });
            res.setHeader('Set-Cookie', 'devices=' + data + '; Max-Age=86400; Path=/api; HttpOnly; Secure; SameSite=Strict');
        }
    };
    const id = req.query?.item || req.url.match(/^\/api\/sensors\/(\d+)/)?.[1];
    req.url = id ? '/api/sensors/' + encodeURIComponent(id) : '/api/sensors';
    return createServer(undefined, demo).listeners('request')[0](req, res);
};
