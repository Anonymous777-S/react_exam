import { describe, it, expect } from 'vitest';
import { getPageRange } from './getPageRange.js';

describe('getPageRange', () => {
  it('повертає порожній масив при 0 сторінок', () => {
    expect(getPageRange(1, 0)).toEqual([]);
  });

  it('враховує першу, середню та останню сторінки', () => {
    expect(getPageRange(1, 10, 2)).toEqual([1, 2, 3]);
    expect(getPageRange(5, 10, 2)).toEqual([3, 4, 5, 6, 7]);
    expect(getPageRange(10, 10, 2)).toEqual([8, 9, 10]);
  });
});
