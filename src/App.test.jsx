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
  expect(screen.getByRole('searchbox').disabled).toBe(false);
  expect(screen.getByRole('combobox', { name: 'Brand' }).disabled).toBe(false);
});

test('expands and collapses the Home list without changing the route', () => {
  render(<App />);
  expect(screen.getAllByRole('listitem')).toHaveLength(3);
  fireEvent.click(screen.getByRole('button', { name: 'View more' }));
  expect(screen.getAllByRole('listitem')).toHaveLength(5);
  expect(window.location.pathname).toBe('/');
  fireEvent.click(screen.getByRole('button', { name: 'Show less' }));
  expect(screen.getAllByRole('listitem')).toHaveLength(3);
});

test('combines text search with filters and opens the correct Item', () => {
  window.history.replaceState(null, '', '/catalog');
  render(<App />);
  fireEvent.change(screen.getByRole('searchbox'), { target: { value: '  PUDDLES  ' } });
  fireEvent.change(screen.getByLabelText('Brand'), { target: { value: 'Aqara' } });
  fireEvent.change(screen.getByLabelText('Max. price ($)'), { target: { value: '40' } });
  fireEvent.click(screen.getByRole('button', { name: 'Apply filters' }));
  expect(screen.getAllByRole('listitem')).toHaveLength(1);
  fireEvent.click(screen.getByRole('link', { name: 'View more about Water Leak Detector' }));
  expect(window.location.pathname).toBe('/catalog/3');
  expect(screen.getByRole('heading', { name: 'Water Leak Detector' })).toBeTruthy();
  expect(screen.getByText('0.8 W')).toBeTruthy();
});

test('handles a missing Item route', () => {
  window.history.replaceState(null, '', '/catalog/999');
  render(<App />);
  expect(screen.getByRole('heading', { name: 'Sensor not found' })).toBeTruthy();
});

test('links back to Home from an unknown route', () => {
  window.history.replaceState(null, '', '/missing');
  render(<App />);
  expect(screen.getByRole('heading', { name: 'Page not found' })).toBeTruthy();
  fireEvent.click(screen.getByRole('link', { name: 'Return to Home' }));
  expect(window.location.pathname).toBe('/');
});
