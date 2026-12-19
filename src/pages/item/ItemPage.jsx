import { useCallback } from 'react';
import { Link, useParams } from 'react-router-dom';
import { getSensor } from '../../api/sensorApi';
import Loader from '../../components/ui/Loader';
import RequestError from '../../components/ui/RequestError';
import { useApiRequest } from '../../hooks/useApiRequest';
import SensorDetails from './SensorDetails';
import './item.css';

export default function ItemPage() {
  const { id } = useParams();
  const load = useCallback(signal => getSensor(id, signal), [id]);
  const { data: sensor, loading, error, retry } = useApiRequest(load);

  return (
    <main className="wrap item section">
      <Link to="/catalog" className="back-link">
        ← Catalog
      </Link>
      {loading && <Loader message="Loading sensor…" />}
      {error && <RequestError message="Could not load this sensor." retry={retry} />}
      {!loading && !error && (
        <>
          {sensor ? (
            <SensorDetails key={sensor.id} sensor={sensor} />
          ) : (
            <>
              <h1>Sensor not found</h1>
              <p>Choose an available sensor in the catalog.</p>
            </>
          )}
        </>
      )}
    </main>
  );
}
