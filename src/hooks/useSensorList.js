import { useCallback } from 'react';
import { getSensors } from '../api/sensorApi';
import { useApiRequest } from './useApiRequest';

const noFilters = {};

export function useSensorList(filters = noFilters) {
  const load = useCallback(signal => getSensors(filters, signal), [filters]);
  return useApiRequest(load);
}
