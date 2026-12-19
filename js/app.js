// Mock data for the View page and the Edit page.
const sensors = [
    { id: 1, name: "Air Quality Sensor", brand: "Airthings", power_usage: 2.5, price: 129.99 },
    { id: 2, name: "Smart Temperature Hub", brand: "Netatmo", power_usage: 1.2, price: 89.5 },
    { id: 3, name: "Water Leak Detector", brand: "Aqara", power_usage: 0.8, price: 34.99 },
    { id: 4, name: "Motion & Light Sensor", brand: "Philips Hue", power_usage: 1.5, price: 49 },
    { id: 5, name: "Energy Monitor", brand: "Shelly", power_usage: 3.8, price: 74.95 }
];
const formatPrice = (price) => `$${price.toFixed(2)}`;

function showModal(message) {
    const modal = document.getElementById("error-modal");
    const messageElement = document.getElementById("modal-message");
    if (!modal || !messageElement) return;
    messageElement.textContent = message;
    modal.hidden = false;
    document.getElementById("modal-ok").focus();
}
function closeModal() {
    const modal = document.getElementById("error-modal");
    if (modal) modal.hidden = true;
}
function setupModal() {
    const modal = document.getElementById("error-modal");
    if (!modal) return;
    document.getElementById("modal-close").addEventListener("click", closeModal);
    document.getElementById("modal-ok").addEventListener("click", closeModal);
    modal.addEventListener("click", (event) => {
        if (event.target === modal) closeModal();
    });
}
function renderSensors(collection) {
    const list = document.getElementById("sensor-list");
    if (!list) return;
    if (collection.length === 0) {
        list.innerHTML = "<p>No sensors match your search.</p>";
        return;
    }
    // map() creates a card for every sensor.
    list.innerHTML = collection.map((sensor) => `
        <article class="sensor-card">
            <p class="eyebrow">Sensor #${sensor.id}</p>
            <h2>${sensor.name}</h2>
            <p><strong>Brand:</strong> ${sensor.brand}</p>
            <p><strong>Power usage:</strong> ${sensor.power_usage} W</p>
            <p class="card-price">${formatPrice(sensor.price)}</p>
            <a class="button button-quiet" href="edit.html?id=${sensor.id}">Edit details</a>
        </article>`).join("");
}
function setupViewPage() {
    const search = document.getElementById("search-input");
    const sort = document.getElementById("sort-select");
    const totalButton = document.getElementById("total-button");
    const output = document.getElementById("total-output");
    if (!search || !sort || !totalButton || !output) return;
    const update = () => {
        // filter() selects sensors by name.
        const filtered = sensors.filter((sensor) => sensor.name.toLowerCase().includes(search.value.trim().toLowerCase()));
        // sort() orders a copy, preserving the original mock array.
        const sorted = [...filtered];
        if (sort.value === "ascending") sorted.sort((a, b) => a.price - b.price);
        if (sort.value === "descending") sorted.sort((a, b) => b.price - a.price);
        renderSensors(sorted);
    };
    search.addEventListener("input", update);
    sort.addEventListener("change", update);
    totalButton.addEventListener("click", () => {
        const ids = Array.from(document.querySelectorAll(".sensor-card")).map((card) =>
            Number(card.querySelector(".eyebrow").textContent.replace("Sensor #", "")));
        const visible = sensors.filter((sensor) => ids.includes(sensor.id));
        // reduce() calculates the total of rendered sensor prices.
        const total = visible.reduce((sum, sensor) => sum + sensor.price, 0);
        output.textContent = `Total amount for ${visible.length} sensor(s): ${formatPrice(total)}`;
    });
    update();
}
function fillEditForm() {
    const form = document.getElementById("edit-form");
    if (!form) return;
    const id = Number(new URLSearchParams(window.location.search).get("id")) || sensors[0].id;
    const sensor = sensors.find((item) => item.id === id) || sensors[0];
    Object.keys(sensor).forEach((key) => { if (form.elements[key]) form.elements[key].value = sensor[key]; });
}
function setupForm(id, action) {
    const form = document.getElementById(id);
    if (!form) return;
    form.addEventListener("submit", (event) => {
        event.preventDefault();
        if (!form.checkValidity()) {
            showModal("Please complete every field with valid values before trying to submit.");
            return;
        }
        showModal(`${action} is ready. Backend operations are outside the scope of this lab.`);
    });
}
setupModal();
setupViewPage();
fillEditForm();
setupForm("create-form", "The sensor");
setupForm("edit-form", "Your changes");
