import { Link } from 'react-router-dom';
import SensorImage from './SensorImage';

export default function SensorCard({ sensor }) {
  return (
    <li className="card">
      <div className="card-image">
        <SensorImage photo={sensor.photo} />
      </div>
      <p className="brand-label">{sensor.brand}</p>
      <h3>{sensor.name}</h3>
      <p className="card-description">{sensor.description}</p>
      <dl>
        <div>
          <dt>Power use</dt>
          <dd>{sensor.power_usage} W</dd>
        </div>
        <div>
          <dt>Price</dt>
          <dd>${sensor.price.toFixed(2)}</dd>
        </div>
      </dl>
      <Link
        className="button"
        to={`/catalog/${sensor.id}`}
        aria-label={`View more about ${sensor.name}`}
      >
        View more
      </Link>
    </li>
  );
}
