import { getTitle } from './data-access-products';

describe('getTitle', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('returns the title from the backend', async () => {
    const json = vi.fn().mockResolvedValue({ title: 'Poly Marketplace' });
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({ ok: true, json } as unknown as Response)
    );

    await expect(getTitle()).resolves.toBe('Poly Marketplace');
    expect(fetch).toHaveBeenCalledWith('http://localhost:3000/api/title');
  });

  it('rejects when the backend request fails', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({ ok: false } as unknown as Response)
    );

    await expect(getTitle()).rejects.toThrow(
      'Failed to fetch application title'
    );
  });
});
