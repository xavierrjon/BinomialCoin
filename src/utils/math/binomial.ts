import { combination } from './combination';

export interface BinomialParams {
  /** Número de tentativas (n ≥ 0) */
  n: number;
  /** Probabilidade de sucesso em cada tentativa (0 ≤ p ≤ 1) */
  p: number;
}

function validateParams({ n, p }: BinomialParams) {
  if (n < 0 || !Number.isInteger(n)) {
    throw new RangeError('n deve ser um número inteiro não negativo.');
  }
  if (p < 0 || p > 1) {
    throw new RangeError('p deve estar entre 0 e 1.');
  }
}

/**
 * Função de probabilidade da Distribuição Binomial (PMF).
 * Calcula P(X = k): a probabilidade de obter exatamente k sucessos
 * em n tentativas independentes, cada uma com probabilidade p.
 *
 * P(X = k) = C(n, k) × p^k × (1 - p)^(n - k)
 */
export function binomialPMF(k: number, { n, p }: BinomialParams): number {
  validateParams({ n, p });
  if (k < 0 || k > n || !Number.isInteger(k)) return 0;

  const coefficient = combination(n, k);
  const successTerm = Math.pow(p, k);
  const failureTerm = Math.pow(1 - p, n - k);

  return coefficient * successTerm * failureTerm;
}

/**
 * Função de distribuição acumulada (CDF).
 * Calcula P(X ≤ k): a probabilidade de obter até k sucessos.
 */
export function binomialCDF(k: number, params: BinomialParams): number {
  let sum = 0;
  for (let i = 0; i <= k; i++) {
    sum += binomialPMF(i, params);
  }
  return sum;
}

/**
 * Gera a distribuição binomial completa: um array com P(X = k)
 * para cada k de 0 até n. Útil para alimentar gráficos.
 */
export function binomialDistribution(params: BinomialParams): { k: number; probability: number }[] {
  validateParams(params);
  const result: { k: number; probability: number }[] = [];
  for (let k = 0; k <= params.n; k++) {
    result.push({ k, probability: binomialPMF(k, params) });
  }
  return result;
}
