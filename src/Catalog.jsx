import { useState } from 'react';
import CatalogFilters from './CatalogFilters';
import SensorCard from './SensorCard';
import { emptyFilters, filterByProperties, matchesText } from './sensorFilters';

export default function Catalog({ sensors }) {
  const [query, setQuery] = useState('');
  const [appliedFilters, setAppliedFilters] = useState(emptyFilters);
  const brands = [...new Set(sensors.map(sensor => sensor.brand))];
  const visibleSensors = filterByProperties(sensors, appliedFilters)
    .filter(sensor => matchesText(sensor, query));

  return <main className="wrap catalog">
    <h1>Catalog</h1>
    <p>Browse the Smart Sensors collection.</p>
    <CatalogFilters query={query} onSearch={setQuery} brands={brands} onApply={setAppliedFilters} />
    <section className="section" aria-labelledby="catalog-title">
      <h2 id="catalog-title">Sensors</h2>
      <p className="result-count" role="status">{visibleSensors.length} of {sensors.length} sensors</p>
      {visibleSensors.length > 0
        ? <ul className="grid">{visibleSensors.map(sensor => <SensorCard key={sensor.id} sensor={sensor} />)}</ul>
        : <p>No sensors match your search and filters.</p>}
    </section>
  </main>;
}
