import { describe, it, expect } from 'vitest';
import { binomialPMF, binomialCDF, binomialDistribution } from '../binomial';
import {
  binomialExpectation,
  binomialVariance,
  binomialStdDev,
  sampleMean,
  sampleVariance,
  sampleStdDev,
} from '../statistics';

describe('binomialPMF', () => {
  it('P(X=0) para moeda justa com n=1 é 0.5', () => {
    expect(binomialPMF(0, { n: 1, p: 0.5 })).toBeCloseTo(0.5);
  });

  it('P(X=k) soma 1 ao longo de todos os k', () => {
    const total = binomialDistribution({ n: 10, p: 0.3 }).reduce(
      (acc, item) => acc + item.probability,
      0,
    );
    expect(total).toBeCloseTo(1, 6);
  });

  it('exemplo clássico: n=10, p=0.5, P(X=5) ≈ 0.2461', () => {
    expect(binomialPMF(5, { n: 10, p: 0.5 })).toBeCloseTo(0.2461, 3);
  });

  it('retorna 0 para k fora do intervalo [0, n]', () => {
    expect(binomialPMF(-1, { n: 5, p: 0.5 })).toBe(0);
    expect(binomialPMF(6, { n: 5, p: 0.5 })).toBe(0);
  });
});

describe('binomialCDF', () => {
  it('P(X ≤ n) é sempre 1', () => {
    expect(binomialCDF(10, { n: 10, p: 0.4 })).toBeCloseTo(1, 6);
  });

  it('P(X ≤ 0) é igual a P(X = 0)', () => {
    const params = { n: 6, p: 0.5 };
    expect(binomialCDF(0, params)).toBeCloseTo(binomialPMF(0, params));
  });
});

describe('estatísticas teóricas', () => {
  it('E[X] = n × p', () => {
    expect(binomialExpectation({ n: 20, p: 0.25 })).toBe(5);
  });

  it('Var(X) = n × p × (1-p)', () => {
    expect(binomialVariance({ n: 20, p: 0.25 })).toBeCloseTo(3.75);
  });

  it('desvio padrão é a raiz da variância', () => {
    const params = { n: 20, p: 0.25 };
    expect(binomialStdDev(params)).toBeCloseTo(Math.sqrt(binomialVariance(params)));
  });
});

describe('estatísticas amostrais', () => {
  it('calcula a média de uma amostra', () => {
    expect(sampleMean([1, 2, 3, 4, 5])).toBe(3);
  });

  it('calcula a variância de uma amostra', () => {
    expect(sampleVariance([2, 4, 4, 4, 5, 5, 7, 9])).toBeCloseTo(4);
  });

  it('calcula o desvio padrão de uma amostra', () => {
    expect(sampleStdDev([2, 4, 4, 4, 5, 5, 7, 9])).toBeCloseTo(2);
  });

  it('retorna 0 para uma amostra vazia', () => {
    expect(sampleMean([])).toBe(0);
    expect(sampleStdDev([])).toBe(0);
  });
});
