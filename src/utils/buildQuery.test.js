import { describe, it, expect } from 'vitest';
import { buildQuery } from './buildQuery.js';

describe('buildQuery', () => {
  it('пропускає порожні параметри та ставить page=1 за замовчуванням', () => {
    expect(buildQuery({ name: '   ', status: 'all' })).toBe('page=1');
  });

  it('формує параметри пошуку, фільтру та сторінки', () => {
    expect(buildQuery({ name: 'Rick', status: 'alive', page: 2 })).toBe(
      'page=2&name=Rick&status=alive'
    );
  });

  it('кодує спецсимволи в імені', () => {
    const query = buildQuery({ name: 'Rick & Morty #1', status: 'unknown', page: 1 });
    expect(query).toContain('name=Rick+%26+Morty+%231');
    expect(query).toContain('status=unknown');
  });
});
