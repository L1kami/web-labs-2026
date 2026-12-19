import { useState } from 'react';
import Button from '../../components/ui/Button';
import SensorGrid from '../../components/sensors/SensorGrid';

const previewCount = 3;

export default function Featured({ sensors }) {
  const [expanded, setExpanded] = useState(false);
  const visibleSensors = expanded ? sensors : sensors.slice(0, previewCount);

  return (
    <section className="section" aria-labelledby="featured-title">
      <h2 id="featured-title">Featured sensors</h2>
      <SensorGrid sensors={visibleSensors} id="featured-list" />
      {sensors.length > previewCount && (
        <Button
          className="button featured-action"
          aria-expanded={expanded}
          aria-controls="featured-list"
          onClick={() => setExpanded(!expanded)}
        >
          {expanded ? 'Show less' : 'View more'}
        </Button>
      )}
    </section>
  );
}
