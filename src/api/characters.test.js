import { describe, it, expect, afterEach, vi } from 'vitest';
import { fetchCharacters } from './characters.js';

const originalFetch = globalThis.fetch;

afterEach(() => {
  globalThis.fetch = originalFetch;
  vi.restoreAllMocks();
});

describe('fetchCharacters', () => {
  it('повертає список персонажів при 200 і викликає fetch з очікуваним URL', async () => {
    const payload = {
      info: { count: 1, pages: 1, next: null, prev: null },
      results: [{ id: 1, name: 'Rick Sanchez', status: 'Alive', species: 'Human', image: '' }],
    };
    const fetchMock = vi.fn().mockResolvedValue({
      status: 200,
      ok: true,
      json: vi.fn().mockResolvedValue(payload),
    });
    globalThis.fetch = fetchMock;

    const data = await fetchCharacters({ page: 2, name: 'rick', status: 'alive' });

    expect(fetchMock).toHaveBeenCalledWith(
      'https://rickandmortyapi.com/api/character?page=2&name=rick&status=alive'
    );
    expect(data).toEqual(payload);
  });

  it('повертає порожній список при 404 без помилки', async () => {
    globalThis.fetch = vi.fn().mockResolvedValue({ status: 404, ok: false });

    const data = await fetchCharacters({ name: 'nobody' });

    expect(data).toEqual({
      info: { count: 0, pages: 0, next: null, prev: null },
      results: [],
    });
  });

  it('кидає помилку при 500 або відхиленому fetch', async () => {
    globalThis.fetch = vi.fn().mockResolvedValue({ status: 500, ok: false });
    await expect(fetchCharacters({ page: 1 })).rejects.toThrow(/500/);

    globalThis.fetch = vi.fn().mockRejectedValue(new Error('Network down'));
    await expect(fetchCharacters({ page: 1 })).rejects.toThrow(/Network down/);
  });
});
