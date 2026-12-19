import { fireEvent, render, screen, within } from '@testing-library/react';
import { Provider } from 'react-redux';
import App from '../app/App';
import { createAppStore } from '../store/store';
import { getSensor, getSensors } from '../api/sensorApi';
import sensors from '../../server/data/sensors.json';

jest.mock('../api/sensorApi', () => ({ getSensors: jest.fn(), getSensor: jest.fn() }));

const brands = sensors.map(sensor => sensor.brand);

function renderApp() {
  const store = createAppStore();
  return render(
    <Provider store={store}>
      <App />
    </Provider>
  );
}

beforeEach(() => {
  window.history.replaceState(null, '', '/');
  getSensors.mockReset().mockResolvedValue({ items: sensors, brands, total: sensors.length });
  getSensor
    .mockReset()
    .mockImplementation(id =>
      Promise.resolve(sensors.find(sensor => String(sensor.id) === id) ?? null)
    );
});

test('navigates from Home to Catalog and back', async () => {
  renderApp();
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
  renderApp();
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
  renderApp();
  expect(await screen.findAllByRole('listitem')).toHaveLength(3);
  fireEvent.click(screen.getByRole('button', { name: 'View more' }));
  expect(screen.getAllByRole('listitem')).toHaveLength(5);
  expect(window.location.pathname).toBe('/');
  fireEvent.click(screen.getByRole('button', { name: 'Show less' }));
  expect(screen.getAllByRole('listitem')).toHaveLength(3);
});

test('combines text search with server filters and opens the correct Item', async () => {
  window.history.replaceState(null, '', '/catalog');
  renderApp();
  await screen.findByRole('list');
  fireEvent.change(screen.getByRole('searchbox'), { target: { value: '  PUDDLES  ' } });
  fireEvent.change(screen.getByLabelText('Brand'), { target: { value: 'Aqara' } });
  fireEvent.change(screen.getByLabelText('Max. price ($)'), { target: { value: '40' } });
  getSensors.mockResolvedValueOnce({ items: [sensors[2]], brands, total: sensors.length });
  fireEvent.click(screen.getByRole('button', { name: 'Apply filters' }));
  expect(getSensors).toHaveBeenLastCalledWith(
    { brand: 'Aqara', minPrice: '', maxPrice: '40', minRating: '' },
    expect.anything()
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
  renderApp();
  expect(await screen.findByRole('heading', { name: 'Sensor not found' })).toBeTruthy();
});

test('retries a failed catalog request', async () => {
  window.history.replaceState(null, '', '/catalog');
  getSensors.mockRejectedValueOnce(new Error('Offline'));
  renderApp();
  expect((await screen.findByRole('alert')).textContent).toBe('Could not load sensors.');
  fireEvent.click(screen.getByRole('button', { name: 'Try again' }));
  expect(await screen.findAllByRole('listitem')).toHaveLength(5);
});

test('links back to Home from an unknown route', async () => {
  window.history.replaceState(null, '', '/missing');
  renderApp();
  expect(screen.getByRole('heading', { name: 'Page not found' })).toBeTruthy();
  fireEvent.click(screen.getByRole('link', { name: 'Return to Home' }));
  expect(window.location.pathname).toBe('/');
  await screen.findByRole('heading', { name: 'Featured sensors' });
});

test('adds repeated sensors to one cart row and recalculates the quantity and total', async () => {
  window.history.replaceState(null, '', '/catalog/3');
  renderApp();
  const add = await screen.findByRole('button', { name: 'Add to cart' });
  fireEvent.click(add);
  fireEvent.click(add);
  expect(screen.getByRole('status').textContent).toBe('2 in your cart.');

  fireEvent.click(screen.getByRole('link', { name: 'Cart 2' }));
  expect(window.location.pathname).toBe('/cart');
  const cart = screen.getByRole('list', { name: 'Items in cart' });
  expect(within(cart).getAllByRole('listitem')).toHaveLength(1);
  expect(within(cart).getByRole('link', { name: 'Water Leak Detector' }).getAttribute('href')).toBe(
    '/catalog/3'
  );
  const total = screen.getByText('Total amount').parentElement;
  expect(total.textContent).toContain('$69.98');

  fireEvent.click(screen.getByRole('button', { name: 'Increase quantity of Water Leak Detector' }));
  expect(total.textContent).toContain('$104.97');
  fireEvent.click(screen.getByRole('button', { name: 'Decrease quantity of Water Leak Detector' }));
  expect(total.textContent).toContain('$69.98');
  fireEvent.click(screen.getByRole('button', { name: 'Remove Water Leak Detector' }));

  expect(screen.getByRole('heading', { name: 'Your cart is empty' })).toBeTruthy();
  expect(screen.getByRole('link', { name: 'Cart 0' })).toBeTruthy();
  expect(total.textContent).toContain('$0.00');
});

test('opens an empty cart directly and removes a row when its quantity reaches zero', async () => {
  window.history.replaceState(null, '', '/cart');
  renderApp();
  expect(screen.getByRole('heading', { name: 'Your cart is empty' })).toBeTruthy();
  fireEvent.click(screen.getByRole('link', { name: 'Back to catalog' }));
  fireEvent.click(await screen.findByRole('link', { name: 'View more about Energy Monitor' }));
  fireEvent.click(await screen.findByRole('button', { name: 'Add to cart' }));
  fireEvent.click(screen.getByRole('link', { name: 'Cart 1' }));
  fireEvent.click(screen.getByRole('button', { name: 'Decrease quantity of Energy Monitor' }));
  expect(screen.getByRole('heading', { name: 'Your cart is empty' })).toBeTruthy();
});
