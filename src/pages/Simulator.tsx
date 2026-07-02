import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';
import { Play, RotateCcw, Coins } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { Card, CardTitle, CardDescription } from '@/components/ui/Card';
import { Slider } from '@/components/ui/Slider';
import { Button } from '@/components/ui/Button';
import { Loading } from '@/components/ui/Loading';
import { DistributionChart, type DistributionDataPoint } from '@/components/charts';
import { useCoinSimulation } from '@/hooks/useCoinSimulation';
import { binomialExpectation, binomialStdDev } from '@/utils/math';

export default function Simulator() {
  const [n, setN] = useState(10);
  const [pPercent, setPPercent] = useState(50);
  const [runs, setRuns] = useState(1000);
  const { result, isSimulating, run, reset } = useCoinSimulation();

  const p = pPercent / 100;

  const chartData: DistributionDataPoint[] = useMemo(() => {
    if (!result) return [];
    return result.frequencies.map((count, k) => ({
      k,
      observado: result.totalRuns > 0 ? count / result.totalRuns : 0,
    }));
  }, [result]);

  const observedProportion =
    result && result.totalRuns > 0 ? (result.meanObserved / n).toFixed(3) : '—';

  function handleSimulate() {
    run(n, p, runs);
    toast.success('Simulação em andamento…', { icon: '🪙' });
  }

  function handleReset() {
    reset();
    toast('Simulador reiniciado', { icon: '↺' });
  }

  return (
    <Container className="grid gap-8 py-12 lg:grid-cols-[320px_1fr] lg:py-16">
      {/* Painel lateral */}
      <aside className="h-fit lg:sticky lg:top-24">
        <Card hoverable={false}>
          <div className="mb-1 flex items-center gap-2">
            <Coins className="size-4 text-bluemedium" />
            <span className="text-xs font-semibold uppercase tracking-widest text-bluemedium">
              Parâmetros
            </span>
          </div>
          <h2 className="font-display text-lg font-semibold text-navy dark:text-white">
            Configure o experimento
          </h2>

          <div className="mt-6 space-y-6">
            <Slider
              label="Número de lançamentos (n)"
              valueLabel={`${n}`}
              min={1}
              max={50}
              value={n}
              onChange={(e) => setN(Number(e.target.value))}
            />
            <Slider
              label="Probabilidade de sucesso (p)"
              valueLabel={`${pPercent}%`}
              min={0}
              max={100}
              value={pPercent}
              onChange={(e) => setPPercent(Number(e.target.value))}
            />
            <Slider
              label="Quantidade de simulações"
              valueLabel={runs.toLocaleString('pt-BR')}
              min={100}
              max={10000}
              step={100}
              value={runs}
              onChange={(e) => setRuns(Number(e.target.value))}
            />
          </div>

          <div className="mt-6 rounded-xl bg-graylight/60 p-4 text-xs text-navy/60 dark:bg-navy-dark dark:text-graylight/60">
            <p>
              Valores teóricos esperados: <strong>E[X] = {binomialExpectation({ n, p }).toFixed(2)}</strong>{' '}
              e <strong>σ = {binomialStdDev({ n, p }).toFixed(2)}</strong>.
            </p>
          </div>

          <div className="mt-6 flex flex-col gap-2.5">
            <Button size="lg" className="w-full" onClick={handleSimulate} isLoading={isSimulating}>
              <Play className="size-4" />
              Simular
            </Button>
            <Button size="lg" variant="outline" className="w-full" onClick={handleReset}>
              <RotateCcw className="size-4" />
              Resetar
            </Button>
          </div>
        </Card>
      </aside>

      {/* Área de resultado */}
      <div className="space-y-6">
        {/* Animação das moedas */}
        <Card hoverable={false}>
          <CardTitle>Lançamentos</CardTitle>
          <CardDescription>
            Cada moeda representa uma tentativa da primeira execução simulada. C = sucesso,
            K = fracasso.
          </CardDescription>
          <div className="mt-6 flex min-h-[7rem] flex-wrap items-center justify-center gap-3 rounded-xl bg-graylight/60 p-8 dark:bg-navy-dark">
            {isSimulating && <Loading label="Lançando moedas…" />}
            {!isSimulating && !result && (
              <p className="text-sm text-navy/40 dark:text-graylight/40">
                Clique em "Simular" para lançar as moedas.
              </p>
            )}
            {!isSimulating &&
              result &&
              result.sampleFlips.slice(0, 30).map((success, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, rotateY: 0, y: -12 }}
                  animate={{ opacity: 1, rotateY: 360, y: 0 }}
                  transition={{ delay: i * 0.03, duration: 0.5 }}
                  className={`flex size-10 items-center justify-center rounded-full border-2 font-display text-xs font-semibold shadow-card ${
                    success
                      ? 'border-bluemedium bg-bluemedium-light text-bluemedium dark:bg-bluemedium/15 dark:text-white'
                      : 'border-navy/20 bg-white text-navy/60 dark:bg-navy-light dark:text-graylight/60'
                  }`}
                >
                  {success ? 'C' : 'K'}
                </motion.div>
              ))}
          </div>
        </Card>

        {/* Cards de resultado */}
        <div className="grid gap-5 sm:grid-cols-3">
          {[
            {
              label: 'Sucessos médios',
              value: result ? result.meanObserved.toFixed(2) : '—',
            },
            {
              label: 'Simulações realizadas',
              value: result ? result.totalRuns.toLocaleString('pt-BR') : '—',
            },
            { label: 'Proporção observada', value: observedProportion },
          ].map((stat) => (
            <Card key={stat.label} hoverable={false}>
              <span className="text-xs font-medium uppercase tracking-wide text-navy/40 dark:text-graylight/40">
                {stat.label}
              </span>
              <p className="mt-2 font-display text-3xl font-semibold text-navy dark:text-white">
                {stat.value}
              </p>
            </Card>
          ))}
        </div>

        {/* Gráfico */}
        <Card hoverable={false}>
          <CardTitle>Distribuição dos resultados</CardTitle>
          <CardDescription>
            Frequência relativa de cada quantidade de sucessos, entre as{' '}
            {runs.toLocaleString('pt-BR')} simulações.
          </CardDescription>
          <div className="mt-6">
            {result ? (
              <DistributionChart data={chartData} meanValue={result.meanObserved} />
            ) : (
              <div className="flex h-[260px] items-center justify-center text-sm text-navy/30 dark:text-graylight/30">
                O gráfico aparecerá aqui após a simulação.
              </div>
            )}
          </div>
        </Card>
      </div>
    </Container>
  );
}
