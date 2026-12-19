// All data operations now use the REST API; no local mock array is used.
const API_URL = '/api/sensors';
const formatPrice = (price) => `$${price.toFixed(2)}`;
const escapeHtml = (value) => String(value).replace(/[&<>"']/g, char => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
}[char]));

async function apiRequest(path = '', method = 'GET', body) {
    const options = { method };
    if (body !== undefined) {
        options.headers = { 'Content-Type': 'application/json' };
        options.body = JSON.stringify(body);
    }
    let response;
    try { response = await fetch(API_URL + path, options); }
    catch { throw new Error('Cannot connect to the server. Check the connection or start the local server with npm start.'); }
    if (response.status === 204) return;
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || 'Request failed.');
    return data;
}
function showModal(message) {
    const modal = document.getElementById('error-modal');
    document.getElementById('modal-message').textContent = message;
    modal.hidden = false;
    document.getElementById('modal-ok').focus();
}
function closeModal() { document.getElementById('error-modal').hidden = true; }
function setupModal() {
    const modal = document.getElementById('error-modal');
    document.getElementById('modal-close').addEventListener('click', closeModal);
    document.getElementById('modal-ok').addEventListener('click', closeModal);
    modal.addEventListener('click', event => { if (event.target === modal) closeModal(); });
    document.addEventListener('keydown', event => { if (event.key === 'Escape' && !modal.hidden) closeModal(); });
}
function renderSensors(collection) {
    const list = document.getElementById('sensor-list');
    list.innerHTML = collection.length ? collection.map(sensor => `
        <article class="sensor-card">
            <p class="eyebrow">Sensor #${sensor.id}</p>
            <h2>${escapeHtml(sensor.name)}</h2>
            <p><strong>Brand:</strong> ${escapeHtml(sensor.brand)}</p>
            <p><strong>Power usage:</strong> ${sensor.power_usage} W</p>
            <p class="card-price">${formatPrice(sensor.price)}</p>
            <div class="card-actions">
                <a class="button button-quiet" href="edit.html?id=${sensor.id}">Edit details</a>
                <button class="button button-danger" type="button" data-delete-id="${sensor.id}">Delete</button>
            </div>
        </article>`).join('') : '<p>No sensors match your search.</p>';
}
async function setupViewPage() {
    const list = document.getElementById('sensor-list');
    if (!list) return;
    const search = document.getElementById('search-input');
    const sort = document.getElementById('sort-select');
    const totalButton = document.getElementById('total-button');
    const output = document.getElementById('total-output');
    let sensors = [];
    let visible = [];
    let totalShown = false;
    let loading = true;
    let deleting = false;
    function showTotal() {
        const total = visible.reduce((sum, sensor) => sum + sensor.price, 0);
        output.textContent = `Total amount for ${visible.length} sensor(s): ${formatPrice(total)}`;
    }
    function update() {
        if (loading) return;
        visible = sensors.filter(sensor => sensor.name.toLowerCase().includes(search.value.trim().toLowerCase()));
        if (sort.value === 'ascending') visible.sort((a, b) => a.price - b.price);
        if (sort.value === 'descending') visible.sort((a, b) => b.price - a.price);
        renderSensors(visible);
        if (totalShown) showTotal();
    }
    search.addEventListener('input', update);
    sort.addEventListener('change', update);
    totalButton.addEventListener('click', () => { totalShown = true; showTotal(); });
    list.addEventListener('click', async event => {
        const button = event.target.closest('[data-delete-id]');
        if (!button || deleting || !window.confirm('Delete this sensor?')) return;
        const id = Number(button.dataset.deleteId);
        deleting = true;
        button.disabled = true;
        try {
            await apiRequest(`/${id}`, 'DELETE');
            sensors = sensors.filter(sensor => sensor.id !== id);
            update();
        } catch (error) { showModal(error.message); }
        finally { deleting = false; button.disabled = false; }
    });
    totalButton.disabled = true;
    list.textContent = 'Loading sensors...';
    try {
        sensors = await apiRequest();
        loading = false;
        totalButton.disabled = false;
        update();
    } catch (error) { list.textContent = 'Could not load sensors.'; showModal(error.message); }
}
function getFormData(form) {
    return {
        id: form.elements.id.valueAsNumber,
        name: form.elements.name.value.trim(),
        brand: form.elements.brand.value.trim(),
        power_usage: form.elements.power_usage.valueAsNumber,
        price: form.elements.price.valueAsNumber
    };
}
function setupForm(form, method, getPath) {
    if (!form) return;
    const submit = form.querySelector('[type="submit"]');
    form.addEventListener('submit', async event => {
        event.preventDefault();
        if (submit.disabled) return;
        const data = getFormData(form);
        if (!form.checkValidity() || data.name.length < 2 || data.brand.length < 2) {
            showModal('Please complete every field with valid values before trying to submit.');
            return;
        }
        submit.disabled = true;
        const picker = form.querySelector('#sensor-select');
        if (picker) picker.disabled = true;
        try {
            await apiRequest(getPath(), method, data);
            window.location.href = 'index.html';
        } catch (error) {
            showModal(error.message);
            submit.disabled = false;
            if (picker) picker.disabled = false;
        }
    });
}
async function setupEditPage() {
    const form = document.getElementById('edit-form');
    if (!form) return;
    const picker = document.getElementById('sensor-select');
    const submit = form.querySelector('[type="submit"]');
    let selectedId = null;
    setupForm(form, 'PUT', () => `/${selectedId}`);
    async function loadSensor(id) {
        submit.disabled = true;
        picker.disabled = true;
        selectedId = null;
        try {
            const sensor = await apiRequest(`/${id}`);
            Object.keys(sensor).forEach(key => { if (form.elements[key]) form.elements[key].value = sensor[key]; });
            selectedId = sensor.id;
            submit.disabled = false;
        } catch (error) { showModal(error.message); }
        finally { picker.disabled = false; }
    }
    try {
        const sensors = await apiRequest();
        picker.replaceChildren();
        if (!sensors.length) {
            picker.add(new Option('No sensors available', ''));
            showModal('No sensors to edit. Create a sensor first.');
            return;
        }
        sensors.forEach(sensor => picker.add(new Option(`#${sensor.id} — ${sensor.name}`, sensor.id)));
        const requested = new URLSearchParams(window.location.search).get('id');
        const initial = requested === null ? sensors[0] : sensors.find(sensor => String(sensor.id) === requested);
        picker.addEventListener('change', () => loadSensor(picker.value));
        picker.disabled = false;
        if (!initial) {
            picker.selectedIndex = -1;
            showModal('Sensor not found. Select another sensor.');
            return;
        }
        picker.value = String(initial.id);
        await loadSensor(initial.id);
    } catch (error) { showModal(error.message); }
}
setupModal();
setupViewPage();
setupForm(document.getElementById('create-form'), 'POST', () => '');
setupEditPage();
