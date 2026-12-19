import axios from 'axios';

const api = axios.create({ baseURL: '/api', timeout: 8000 });

export async function getSensors(filters, signal) {
  const params = Object.fromEntries(
    Object.entries(filters).filter(([, value]) => value !== '')
  );
  const { data } = await api.get('/sensors', { params, signal });
  return data;
}

export async function getSensor(id, signal) {
  try {
    const { data } = await api.get(`/sensors/${encodeURIComponent(id)}`, { signal });
    return data;
  } catch (error) {
    if (error.response?.status === 404) return null;
    throw error;
  }
}
