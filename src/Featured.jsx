import { useState } from 'react';
import PrimaryButton from './PrimaryButton';
import SensorCard from './SensorCard';

const previewCount = 3;

export default function Featured({ sensors }) {
  const [expanded, setExpanded] = useState(false);
  const visibleSensors = expanded ? sensors : sensors.slice(0, previewCount);

  return <section className="section" aria-labelledby="featured-title">
    <h2 id="featured-title">Featured sensors</h2>
    <ul className="grid" id="featured-list">
      {visibleSensors.map(sensor => <SensorCard key={sensor.id} sensor={sensor} />)}
    </ul>
    {sensors.length > previewCount &&
      <PrimaryButton className="button featured-action" aria-expanded={expanded} aria-controls="featured-list"
        onClick={() => setExpanded(!expanded)}>
        {expanded ? 'Show less' : 'View more'}
      </PrimaryButton>}
  </section>;
}
