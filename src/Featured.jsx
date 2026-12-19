import sensors from './sensors.json';
import SensorCard from './SensorCard';

export default function Featured() {
  return <section className="section" aria-labelledby="featured-title">
    <h2 id="featured-title">Featured sensors</h2>
    <ul className="grid">
      {sensors.slice(0, 3).map(sensor => <SensorCard key={sensor.id} sensor={sensor} />)}
    </ul>
  </section>;
}
