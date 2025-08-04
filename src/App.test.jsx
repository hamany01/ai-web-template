import { render, screen } from '@testing-library/react';
import App from './App';
test('renders landing page text', () => {
  render(<App />);
  expect(screen.getByText(/AI Web Template Ready/i)).toBeInTheDocument();
});
