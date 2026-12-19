import SensorCard from './SensorCard';
import './sensorGrid.css';

export default function SensorGrid({ sensors, id }) {
  return (
    <ul id={id} className="grid">
      {sensors.map(sensor => (
        <SensorCard key={sensor.id} sensor={sensor} />
      ))}
    </ul>
  );
}
