/**
 * Calcula o fatorial de n (n!) de forma iterativa.
 * n! = n × (n-1) × (n-2) × ... × 1, com 0! = 1.
 *
 * Implementado manualmente (sem bibliotecas matemáticas), conforme
 * especificação do projeto.
 */
export function factorial(n: number): number {
  if (n < 0) {
    throw new RangeError('Fatorial não é definido para números negativos.');
  }
  if (!Number.isInteger(n)) {
    throw new RangeError('Fatorial só é definido para números inteiros.');
  }

  let result = 1;
  for (let i = 2; i <= n; i++) {
    result *= i;
  }
  return result;
}
