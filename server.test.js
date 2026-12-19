const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { once } = require('node:events');
const { createServer } = require('./sensor-server');

test('REST API: CRUD, validation, persistence and static pages', async () => {
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'sensors-test-'));
    const data = path.join(dir, 'sensors.json');
    fs.copyFileSync(path.join(__dirname, 'data/sensors.json'), data);
    let server;
    async function start() {
        server = createServer(data).listen(0, '127.0.0.1');
        await once(server, 'listening');
        return `http://127.0.0.1:${server.address().port}`;
    }
    async function stop() { await new Promise(resolve => server.close(resolve)); }
    try {
        let base = await start();
        const request = (route, method = 'GET', body) => fetch(base + route, { method, ...(body === undefined ? {} : { headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) }) });
        const initial = await (await request('/api/sensors')).json();
        const newId = Math.max(0, ...initial.map(sensor => sensor.id)) + 1;
        const sensor = { id: newId, name: 'Test Sensor', brand: 'Test Brand', power_usage: 1.5, price: 20.25 };
        for (const page of ['/', '/create.html', '/edit.html', '/js/app.js', '/css/style.css']) assert.equal((await request(page)).status, 200);
        assert.equal((await request('/data/sensors.json')).status, 404);
        assert.equal((await request('/api/sensors', 'POST', { ...sensor, price: -1 })).status, 400);
        let response = await request('/api/sensors', 'POST', sensor);
        assert.equal(response.status, 201);
        assert.deepEqual(await response.json(), sensor);
        assert.equal((await request('/api/sensors', 'POST', sensor)).status, 409);
        assert.deepEqual(await (await request(`/api/sensors/${newId}`)).json(), sensor);
        const updated = { ...sensor, price: 45.5, name: 'Updated Sensor' };
        assert.equal((await request(`/api/sensors/${newId}`, 'PUT', { ...updated, id: newId + 1 })).status, 400);
        response = await request(`/api/sensors/${newId}`, 'PUT', updated);
        assert.equal(response.status, 200);
        assert.deepEqual(await response.json(), updated);
        await stop();
        base = await start();
        assert.deepEqual(await (await request(`/api/sensors/${newId}`)).json(), updated);
        assert.equal((await request(`/api/sensors/${newId}`, 'DELETE')).status, 204);
        assert.equal((await request(`/api/sensors/${newId}`)).status, 404);
        assert.deepEqual(await (await request('/api/sensors')).json(), initial);
        assert.deepEqual(JSON.parse(fs.readFileSync(data, 'utf8')), initial);
    } finally {
        if (server?.listening) await stop();
        fs.rmSync(dir, { recursive: true, force: true });
    }
});
