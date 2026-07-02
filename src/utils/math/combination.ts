import { factorial } from './factorial';

/**
 * Calcula a combinação C(n, k) — "n escolhe k" — também chamada de
 * Coeficiente Binomial: o número de formas de escolher k elementos
 * de um conjunto de n elementos, sem considerar a ordem.
 *
 *        n!
 * C(n,k) = -------
 *        k! (n-k)!
 *
 * Para valores de n razoavelmente grandes, calcular n! diretamente
 * pode gerar números muito grandes; por isso, quando n for alto,
 * usamos a forma multiplicativa equivalente, numericamente mais
 * estável, mas o resultado é idêntico ao definido pela fórmula acima.
 */
export function combination(n: number, k: number): number {
  if (k < 0 || k > n) return 0;
  if (k === 0 || k === n) return 1;

  // Forma multiplicativa: evita calcular fatoriais enormes
  // e é matematicamente equivalente a n! / (k! (n-k)!).
  const kEff = Math.min(k, n - k);
  let result = 1;
  for (let i = 1; i <= kEff; i++) {
    result = (result * (n - kEff + i)) / i;
  }
  return Math.round(result);
}

/**
 * Alias didático: "Coeficiente Binomial" é o mesmo cálculo de `combination`,
 * exposto com o nome usado no material da Fase 5 e na página Aprenda.
 */
export function binomialCoefficient(n: number, k: number): number {
  return combination(n, k);
}

/**
 * Versão que usa a fórmula clássica com fatoriais, exposta para fins
 * didáticos (ex.: exibir n!, k! e (n-k)! separadamente na resolução
 * passo a passo). Não deve ser usada para n grande.
 */
export function combinationViaFactorials(n: number, k: number) {
  const nFactorial = factorial(n);
  const kFactorial = factorial(k);
  const nMinusKFactorial = factorial(n - k);
  return {
    nFactorial,
    kFactorial,
    nMinusKFactorial,
    result: nFactorial / (kFactorial * nMinusKFactorial),
  };
}
