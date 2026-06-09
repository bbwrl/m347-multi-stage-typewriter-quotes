import { describe, it, expect } from 'vitest';
import { sum } from './sum.js';

describe('sum', () => {
  it('addiert zwei Zahlen', () => {
    expect(sum(2, 3)).toBe(5);
  });
});
