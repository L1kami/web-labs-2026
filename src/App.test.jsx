import { fireEvent, render, screen, within } from '@testing-library/react';
import App from './App';
import sensors from './sensors.json';

beforeEach(() => window.history.replaceState(null, '', '/'));

test('navigates from Home to Catalog and back', () => {
  render(<App />);
  fireEvent.click(screen.getByRole('link', { name: 'Browse catalog' }));
  expect(window.location.pathname).toBe('/catalog');
  expect(screen.getByRole('heading', { name: 'Catalog' })).toBeTruthy();
  expect(screen.getByRole('link', { name: 'Catalog' }).getAttribute('aria-current')).toBe('page');
  fireEvent.click(screen.getByRole('link', { name: 'Home' }));
  expect(window.location.pathname).toBe('/');
  expect(screen.getByRole('heading', { name: 'Featured sensors' })).toBeTruthy();
});

test('renders all original sensors at the direct Catalog route', () => {
  window.history.replaceState(null, '', '/catalog');
  render(<App />);
  const list = within(screen.getByRole('list'));
  expect(list.getAllByRole('listitem')).toHaveLength(sensors.length);
  for (const sensor of sensors) {
    expect(list.getByRole('heading', { name: sensor.name })).toBeTruthy();
  }
  expect(screen.getByRole('searchbox').disabled).toBe(true);
  expect(screen.getByRole('combobox').disabled).toBe(true);
});

test('links back to Home from an unknown route', () => {
  window.history.replaceState(null, '', '/missing');
  render(<App />);
  expect(screen.getByRole('heading', { name: 'Page not found' })).toBeTruthy();
  fireEvent.click(screen.getByRole('link', { name: 'Return to Home' }));
  expect(window.location.pathname).toBe('/');
});
