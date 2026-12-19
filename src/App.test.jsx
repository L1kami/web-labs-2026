import { render, screen, within } from '@testing-library/react';
import App from './App';

test('shows the Home page, shared layout and original featured sensors', () => {
  render(<App />);
  expect(screen.getByRole('banner')).toBeTruthy();
  expect(screen.getByRole('heading', { name: 'Smart sensors for everyday spaces' })).toBeTruthy();
  expect(within(screen.getByRole('list')).getAllByRole('listitem')).toHaveLength(3);
  expect(screen.getByRole('heading', { name: 'Water Leak Detector' })).toBeTruthy();
  expect(screen.getByRole('contentinfo')).toBeTruthy();
});
