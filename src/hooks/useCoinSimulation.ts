import { useCallback, useState } from 'react';

export interface SimulationResult {
  /** frequencies[k] = quantidade de execuções com exatamente k sucessos */
  frequencies: number[];
  totalRuns: number;
  meanObserved: number;
  /** Resultado (sucesso/fracasso) de uma execução de exemplo, para animação */
  sampleFlips: boolean[];
}

/**
 * Simula um único experimento: n tentativas independentes, cada uma com
 * probabilidade `p` de sucesso. Retorna o array de resultados (true = sucesso).
 */
function simulateOneRun(n: number, p: number): boolean[] {
  const flips: boolean[] = [];
  for (let i = 0; i < n; i++) {
    flips.push(Math.random() < p);
  }
  return flips;
}

/**
 * Executa `runs` experimentos independentes de n tentativas com
 * probabilidade p, e agrega quantos sucessos ocorreram em cada execução.
 */
function simulate(n: number, p: number, runs: number): SimulationResult {
  const frequencies = new Array(n + 1).fill(0);
  let sampleFlips: boolean[] = [];
  let totalSuccesses = 0;

  for (let run = 0; run < runs; run++) {
    const flips = simulateOneRun(n, p);
    const successes = flips.reduce((acc, f) => acc + (f ? 1 : 0), 0);
    frequencies[successes] += 1;
    totalSuccesses += successes;
    if (run === 0) sampleFlips = flips;
  }

  return {
    frequencies,
    totalRuns: runs,
    meanObserved: runs > 0 ? totalSuccesses / runs : 0,
    sampleFlips,
  };
}

export function useCoinSimulation() {
  const [result, setResult] = useState<SimulationResult | null>(null);
  const [isSimulating, setIsSimulating] = useState(false);

  const run = useCallback((n: number, p: number, runs: number) => {
    setIsSimulating(true);
    // Pequeno atraso artificial: transforma o cálculo (instantâneo) em uma
    // experiência perceptível, dando tempo para a animação de "lançamento".
    window.setTimeout(() => {
      const simulationResult = simulate(n, p, runs);
      setResult(simulationResult);
      setIsSimulating(false);
    }, 500);
  }, []);

  const reset = useCallback(() => {
    setResult(null);
    setIsSimulating(false);
  }, []);

  return { result, isSimulating, run, reset };
}
