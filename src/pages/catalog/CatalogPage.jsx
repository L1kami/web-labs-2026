import { useState } from 'react';
import SensorGrid from '../../components/sensors/SensorGrid';
import Loader from '../../components/ui/Loader';
import RequestError from '../../components/ui/RequestError';
import { useSensorList } from '../../hooks/useSensorList';
import CatalogFilters from './CatalogFilters';
import { emptyFilters, matchesText } from './sensorFilters';
import './catalog.css';

export default function CatalogPage() {
  const [query, setQuery] = useState('');
  const [appliedFilters, setAppliedFilters] = useState(emptyFilters);
  const { data, loading, error, retry } = useSensorList(appliedFilters);
  const visibleSensors = data?.items.filter(sensor => matchesText(sensor, query)) ?? [];

  return (
    <main className="wrap catalog">
      <h1>Catalog</h1>
      <p>Browse the Smart Sensors collection.</p>
      <CatalogFilters
        query={query}
        onSearch={setQuery}
        brands={data?.brands ?? []}
        onApply={setAppliedFilters}
      />
      <section className="section" aria-labelledby="catalog-title">
        <h2 id="catalog-title">Sensors</h2>
        {loading && <Loader />}
        {error && <RequestError message="Could not load sensors." retry={retry} />}
        {!loading && !error && (
          <>
            <p className="result-count" role="status">
              {visibleSensors.length} of {data.total} sensors
            </p>
            {visibleSensors.length > 0 ? (
              <SensorGrid sensors={visibleSensors} />
            ) : (
              <p>No sensors match your search and filters.</p>
            )}
          </>
        )}
      </section>
    </main>
  );
}
