import { render, screen, waitFor } from '@testing-library/react';
import App from './app';
import { getTitle } from './lib/data-access-products';

vi.mock('./lib/data-access-products', () => ({
  getTitle: vi.fn(),
  getProducts: vi.fn().mockResolvedValue([]),
  getProductById: vi.fn(),
}));

const getTitleMock = vi.mocked(getTitle);

describe('App title', () => {
  beforeEach(() => {
    document.title = 'PolyShopping';
    getTitleMock.mockReset();
  });

  it('uses the backend title in the navbar and browser tab', async () => {
    getTitleMock.mockResolvedValue('Poly Marketplace');

    render(<App />);

    await waitFor(() => {
      expect(screen.getByTestId('navbar-title').textContent).toBe(
        'Poly Marketplace'
      );
    });
    expect(document.title).toBe('Poly Marketplace');
  });

  it('keeps the static fallback when the title request fails', async () => {
    getTitleMock.mockRejectedValue(new Error('Backend unavailable'));

    render(<App />);

    await waitFor(() => expect(getTitleMock).toHaveBeenCalled());
    expect(screen.getByTestId('navbar-title').textContent).toBe(
      'PolyShopping'
    );
    expect(document.title).toBe('PolyShopping');
  });
});
