import { fireEvent, render, screen, within } from '@testing-library/react';
import App from './App';
import { getSensor, getSensors } from './sensorApi';
import sensors from './sensors.json';

jest.mock('./sensorApi', () => ({ getSensors: jest.fn(), getSensor: jest.fn() }));

const brands = sensors.map(sensor => sensor.brand);

beforeEach(() => {
  window.history.replaceState(null, '', '/');
  getSensors.mockReset().mockResolvedValue({ items: sensors, brands, total: sensors.length });
  getSensor.mockReset().mockImplementation(id => Promise.resolve(
    sensors.find(sensor => String(sensor.id) === id) ?? null
  ));
});

test('navigates from Home to Catalog and back', async () => {
  render(<App />);
  await screen.findByRole('heading', { name: 'Featured sensors' });
  fireEvent.click(screen.getByRole('link', { name: 'Browse catalog' }));
  expect(window.location.pathname).toBe('/catalog');
  expect(screen.getByRole('heading', { name: 'Catalog' })).toBeTruthy();
  expect(screen.getByRole('link', { name: 'Catalog' }).getAttribute('aria-current')).toBe('page');
  await screen.findByRole('list');
  fireEvent.click(screen.getByRole('link', { name: 'Home' }));
  expect(window.location.pathname).toBe('/');
  expect(await screen.findByRole('heading', { name: 'Featured sensors' })).toBeTruthy();
});

test('shows the loader and then renders all original sensors at the direct Catalog route', async () => {
  window.history.replaceState(null, '', '/catalog');
  render(<App />);
  expect(screen.getByRole('status').textContent).toContain('Loading sensors');
  const list = within(await screen.findByRole('list'));
  expect(list.getAllByRole('listitem')).toHaveLength(sensors.length);
  for (const sensor of sensors) {
    expect(list.getByRole('heading', { name: sensor.name })).toBeTruthy();
  }
  expect(screen.getByRole('searchbox').disabled).toBe(false);
  expect(screen.getByRole('combobox', { name: 'Brand' }).disabled).toBe(false);
});

test('expands and collapses the Home list without changing the route', async () => {
  render(<App />);
  expect(await screen.findAllByRole('listitem')).toHaveLength(3);
  fireEvent.click(screen.getByRole('button', { name: 'View more' }));
  expect(screen.getAllByRole('listitem')).toHaveLength(5);
  expect(window.location.pathname).toBe('/');
  fireEvent.click(screen.getByRole('button', { name: 'Show less' }));
  expect(screen.getAllByRole('listitem')).toHaveLength(3);
});

test('combines text search with server filters and opens the correct Item', async () => {
  window.history.replaceState(null, '', '/catalog');
  render(<App />);
  await screen.findByRole('list');
  fireEvent.change(screen.getByRole('searchbox'), { target: { value: '  PUDDLES  ' } });
  fireEvent.change(screen.getByLabelText('Brand'), { target: { value: 'Aqara' } });
  fireEvent.change(screen.getByLabelText('Max. price ($)'), { target: { value: '40' } });
  getSensors.mockResolvedValueOnce({ items: [sensors[2]], brands, total: sensors.length });
  fireEvent.click(screen.getByRole('button', { name: 'Apply filters' }));
  expect(getSensors).toHaveBeenLastCalledWith(
    { brand: 'Aqara', minPrice: '', maxPrice: '40', minRating: '' }, expect.anything()
  );
  expect(await screen.findAllByRole('listitem')).toHaveLength(1);
  fireEvent.click(screen.getByRole('link', { name: 'View more about Water Leak Detector' }));
  expect(window.location.pathname).toBe('/catalog/3');
  expect(await screen.findByRole('heading', { name: 'Water Leak Detector' })).toBeTruthy();
  expect(getSensor).toHaveBeenCalledWith('3', expect.anything());
  expect(screen.getByText('0.8 W')).toBeTruthy();
});

test('handles a missing Item route', async () => {
  window.history.replaceState(null, '', '/catalog/999');
  render(<App />);
  expect(await screen.findByRole('heading', { name: 'Sensor not found' })).toBeTruthy();
});

test('retries a failed catalog request', async () => {
  window.history.replaceState(null, '', '/catalog');
  getSensors.mockRejectedValueOnce(new Error('Offline'));
  render(<App />);
  expect((await screen.findByRole('alert')).textContent).toBe('Could not load sensors.');
  fireEvent.click(screen.getByRole('button', { name: 'Try again' }));
  expect(await screen.findAllByRole('listitem')).toHaveLength(5);
});

test('links back to Home from an unknown route', async () => {
  window.history.replaceState(null, '', '/missing');
  render(<App />);
  expect(screen.getByRole('heading', { name: 'Page not found' })).toBeTruthy();
  fireEvent.click(screen.getByRole('link', { name: 'Return to Home' }));
  expect(window.location.pathname).toBe('/');
  await screen.findByRole('heading', { name: 'Featured sensors' });
});
