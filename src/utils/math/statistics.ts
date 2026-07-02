import type { BinomialParams } from './binomial';

/**
 * Esperança (média) da Distribuição Binomial.
 * E[X] = n × p
 */
export function binomialExpectation({ n, p }: BinomialParams): number {
  return n * p;
}

/**
 * Variância da Distribuição Binomial.
 * Var(X) = n × p × (1 - p)
 */
export function binomialVariance({ n, p }: BinomialParams): number {
  return n * p * (1 - p);
}

/**
 * Desvio padrão da Distribuição Binomial.
 * σ = √Var(X) = √(n × p × (1 - p))
 */
export function binomialStdDev(params: BinomialParams): number {
  return Math.sqrt(binomialVariance(params));
}

/**
 * Estatísticas descritivas de um conjunto de resultados observados
 * (ex.: resultados de uma simulação), calculadas manualmente sem
 * bibliotecas — usadas para comparar prática vs. teoria.
 */
export function sampleMean(values: number[]): number {
  if (values.length === 0) return 0;
  const sum = values.reduce((acc, v) => acc + v, 0);
  return sum / values.length;
}

export function sampleVariance(values: number[]): number {
  if (values.length === 0) return 0;
  const mean = sampleMean(values);
  const sumSquaredDiffs = values.reduce((acc, v) => acc + (v - mean) ** 2, 0);
  return sumSquaredDiffs / values.length;
}

export function sampleStdDev(values: number[]): number {
  return Math.sqrt(sampleVariance(values));
}
