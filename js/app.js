// Mock data for the View page.
const sensors = [
    { id: 1, name: "Air Quality Sensor", brand: "Airthings", power_usage: 2.5, price: 129.99 },
    { id: 2, name: "Smart Temperature Hub", brand: "Netatmo", power_usage: 1.2, price: 89.5 },
    { id: 3, name: "Water Leak Detector", brand: "Aqara", power_usage: 0.8, price: 34.99 },
    { id: 4, name: "Motion & Light Sensor", brand: "Philips Hue", power_usage: 1.5, price: 49 },
    { id: 5, name: "Energy Monitor", brand: "Shelly", power_usage: 3.8, price: 74.95 }
];
const formatPrice = (price) => `$${price.toFixed(2)}`;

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
setupViewPage();
