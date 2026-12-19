import { useState } from 'react';
import CatalogFilters from './CatalogFilters';
import Loader from './Loader';
import RequestError from './RequestError';
import SensorCard from './SensorCard';
import { emptyFilters, matchesText } from './sensorFilters';
import { useSensorList } from './useApiRequest';

export default function Catalog() {
  const [query, setQuery] = useState('');
  const [appliedFilters, setAppliedFilters] = useState(emptyFilters);
  const { data, loading, error, retry } = useSensorList(appliedFilters);
  const visibleSensors = data?.items.filter(sensor => matchesText(sensor, query)) ?? [];

  return <main className="wrap catalog">
    <h1>Catalog</h1>
    <p>Browse the Smart Sensors collection.</p>
    <CatalogFilters query={query} onSearch={setQuery} brands={data?.brands ?? []} onApply={setAppliedFilters} />
    <section className="section" aria-labelledby="catalog-title">
      <h2 id="catalog-title">Sensors</h2>
      {loading && <Loader />}
      {error && <RequestError message="Could not load sensors." retry={retry} />}
      {!loading && !error && <>
        <p className="result-count" role="status">{visibleSensors.length} of {data.total} sensors</p>
        {visibleSensors.length > 0
          ? <ul className="grid">{visibleSensors.map(sensor => <SensorCard key={sensor.id} sensor={sensor} />)}</ul>
          : <p>No sensors match your search and filters.</p>}
      </>}
    </section>
  </main>;
}
