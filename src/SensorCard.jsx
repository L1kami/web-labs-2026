export default function SensorCard({ sensor, action }) {
  return <li className="card">
    <p className="brand-label">{sensor.brand}</p>
    <h3>{sensor.name}</h3>
    <dl>
      <div><dt>Power use</dt><dd>{sensor.power_usage} W</dd></div>
      <div><dt>Price</dt><dd>${sensor.price.toFixed(2)}</dd></div>
    </dl>
    {action}
  </li>;
}

