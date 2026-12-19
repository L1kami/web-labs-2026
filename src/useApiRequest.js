import { useCallback, useEffect, useState } from 'react';
import { getSensors } from './sensorApi';
import { emptyFilters } from './sensorFilters';

export function useApiRequest(load) {
  const [result, setResult] = useState(null);
  const [attempt, setAttempt] = useState(0);
  const settled = result?.load === load && result.attempt === attempt;

  useEffect(() => {
    const controller = new AbortController();
    const { signal } = controller;

    load(signal).then(data => {
      if (!signal.aborted) setResult({ load, attempt, data, error: null });
    }).catch(error => {
      if (!signal.aborted) {
        setResult(previous => ({ load, attempt, data: previous?.data, error }));
      }
    });

    return () => controller.abort();
  }, [load, attempt]);

  return {
    data: result?.data,
    error: settled ? result.error : null,
    loading: !settled,
    retry: () => setAttempt(value => value + 1),
  };
}

export function useSensorList(filters = emptyFilters) {
  const load = useCallback(signal => getSensors(filters, signal), [filters]);
  return useApiRequest(load);
}
