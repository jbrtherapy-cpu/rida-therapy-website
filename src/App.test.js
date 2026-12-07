import { fireEvent, render, screen } from '@testing-library/react';
import App from './App';

beforeEach(() => {
  window.history.replaceState({}, '', '/');
  window.scrollTo = jest.fn();
  Element.prototype.scrollIntoView = jest.fn();
});

test('homepage shows services, optional faith integration and a consultation link', () => {
  render(<App />);
  expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Individual and couples counselling in Oldham and Manchester');
  expect(screen.getByText(/people of all faiths and backgrounds/i)).toBeInTheDocument();
  expect(screen.getByText(/registered member of bacp/i)).toBeInTheDocument();
  expect(screen.getByRole('link', { name: /explore 30-minute counselling/i })).toHaveAttribute('href', '/30-minute-counselling');
  expect(screen.getByRole('link', { name: /request a free 15-minute consultation/i })).toHaveAttribute('href', '#contact');
  expect(screen.getByRole('textbox', { name: /your message/i })).toHaveAccessibleDescription(/leave out medical or other sensitive details/i);
});

test('couples page consultation link opens and focuses the existing enquiry section', () => {
  window.history.replaceState({}, '', '/services/relationship-counselling');
  render(<App />);
  expect(screen.getByRole('heading', { name: 'Relationship Counselling' })).toBeInTheDocument();
  fireEvent.click(screen.getByRole('link', { name: /request a free 15-minute consultation/i }));
  const section = screen.getByRole('region', { name: /request a free 15-minute consultation/i });
  expect(window.location.hash).toBe('#contact');
  expect(section).toHaveFocus();
  expect(Element.prototype.scrollIntoView).toHaveBeenCalled();
  expect(screen.getByRole('button', { name: /send consultation request/i })).toBeInTheDocument();
});

test('relationship article links to the couples service and the consultation', () => {
  window.history.replaceState({}, '', '/advice-hub/how-to-rebuild-trust-after-conflict');
  render(<App />);
  expect(screen.getByRole('heading', { name: /how to rebuild trust after conflict/i })).toBeInTheDocument();
  expect(screen.getByRole('link', { name: /learn about couples counselling/i })).toHaveAttribute('href', '/services/relationship-counselling');
  expect(screen.getByRole('link', { name: /request a free 15-minute consultation/i })).toHaveAttribute('href', '/#contact');
});

test('menu button exposes its state and closes after navigation', () => {
  render(<App />);
  fireEvent.click(screen.getByRole('button', { name: /open menu/i }));
  expect(screen.getByRole('button', { name: /close menu/i })).toHaveAttribute('aria-expanded', 'true');
  const menu = screen.getByRole('navigation');
  expect(menu.querySelector('a[href="/30-minute-counselling"]')).toHaveTextContent('30-minute counselling');
  fireEvent.click(screen.getAllByRole('link', { name: 'Advice Hub' })[0]);
  expect(screen.getByRole('button', { name: /open menu/i })).toHaveAttribute('aria-expanded', 'false');
});
