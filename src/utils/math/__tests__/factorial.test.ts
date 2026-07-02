import { describe, it, expect } from 'vitest';
import { factorial } from '../factorial';
import { combination, binomialCoefficient } from '../combination';

describe('factorial', () => {
  it('retorna 1 para 0!', () => {
    expect(factorial(0)).toBe(1);
  });

  it('calcula 5! corretamente', () => {
    expect(factorial(5)).toBe(120);
  });

  it('calcula 10! corretamente', () => {
    expect(factorial(10)).toBe(3628800);
  });

  it('lança erro para números negativos', () => {
    expect(() => factorial(-1)).toThrow();
  });
});

describe('combination', () => {
  it('C(5,0) é 1', () => {
    expect(combination(5, 0)).toBe(1);
  });

  it('C(5,5) é 1', () => {
    expect(combination(5, 5)).toBe(1);
  });

  it('C(5,2) é 10', () => {
    expect(combination(5, 2)).toBe(10);
  });

  it('C(10,3) é 120', () => {
    expect(combination(10, 3)).toBe(120);
  });

  it('é simétrica: C(n,k) === C(n,n-k)', () => {
    expect(combination(8, 3)).toBe(combination(8, 5));
  });

  it('retorna 0 quando k > n', () => {
    expect(combination(3, 5)).toBe(0);
  });

  it('binomialCoefficient é um alias de combination', () => {
    expect(binomialCoefficient(6, 2)).toBe(combination(6, 2));
  });
});
