import { render, screen } from '@testing-library/react';
import { ProductDetail } from './ProductDetail';

describe('ProductDetail', () => {
  it('displays the product title returned by the API', () => {
    render(
      <ProductDetail
        product={{
          id: '1',
          name: 'Trail Runner',
          title: 'Built for every trail',
          price: 129,
          description: 'A durable trail shoe.',
          images: ['/trail-runner.jpg'],
          rating: 4.8,
          reviewCount: 42,
        }}
      />
    );

    expect(screen.getByTestId('product-title').textContent).toBe(
      'Built for every trail'
    );
    expect(screen.getByTestId('product-name').textContent).toBe('Trail Runner');
  });
});
