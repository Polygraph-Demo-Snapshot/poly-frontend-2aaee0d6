import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import ProductCard from './ProductCard';

describe('ProductCard', () => {
  it('displays the product title returned by the API', () => {
    render(
      <MemoryRouter>
        <ProductCard
          id={1}
          name="Trail Runner"
          title="Built for every trail"
          price={129}
        />
      </MemoryRouter>
    );

    expect(screen.getByTestId('product-title').textContent).toBe(
      'Built for every trail'
    );
    expect(screen.getByTestId('product-name').textContent).toBe('Trail Runner');
  });
});
