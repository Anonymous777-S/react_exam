import { describe, it, expect } from 'vitest';
import { formatStatus } from './formatStatus.js';

describe('formatStatus', () => {
  it('перекладає відомі статуси українською', () => {
    expect(formatStatus('Alive')).toBe('Неживий');
    expect(formatStatus('Dead')).toBe('Мертвий');
    expect(formatStatus('unknown')).toBe('Невідомо');
  });

  it('повертає запасний варіант для невідомих значень', () => {
    expect(formatStatus('')).toBe('Невідомо');
    expect(formatStatus(undefined)).toBe('Невідомо');
  });
});
