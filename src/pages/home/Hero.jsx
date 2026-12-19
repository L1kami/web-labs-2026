import { Link } from 'react-router-dom';
import SensorImage from '../../components/sensors/SensorImage';

export default function Hero() {
  return (
    <section className="hero">
      <div>
        <h1>Smart sensors for everyday spaces</h1>
        <p>
          Explore connected devices for indoor air, temperature, water leaks, motion and energy use.
        </p>
        <Link className="button" to="/catalog">
          Browse catalog
        </Link>
      </div>
      <SensorImage photo="collection" label="Three smart sensors for the home" />
    </section>
  );
}
