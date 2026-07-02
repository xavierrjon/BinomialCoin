import { useMemo, useState } from 'react';
import { Scale, Play } from 'lucide-react';
import toast from 'react-hot-toast';
import { Section } from '@/components/ui/Section';
import { Container } from '@/components/ui/Container';
import { Card, CardTitle, CardDescription } from '@/components/ui/Card';
import { Slider } from '@/components/ui/Slider';
import { Button } from '@/components/ui/Button';
import { Loading } from '@/components/ui/Loading';
import { DistributionChart, type DistributionDataPoint } from '@/components/charts';
import { useCoinSimulation } from '@/hooks/useCoinSimulation';
import { binomialDistribution, binomialExpectation } from '@/utils/math';

export default function Comparison() {
  const [n, setN] = useState(15);
  const [pPercent, setPPercent] = useState(50);
  const [runs, setRuns] = useState(2000);
  const { result, isSimulating, run } = useCoinSimulation();

  const p = pPercent / 100;
  const theoreticalMean = binomialExpectation({ n, p });

  const chartData: DistributionDataPoint[] = useMemo(() => {
    const theoretical = binomialDistribution({ n, p });
    return theoretical.map((point, k) => ({
      k,
      teorico: point.probability,
      observado: result ? result.frequencies[k] / result.totalRuns : undefined,
    }));
  }, [n, p, result]);

  const observedMean = result ? result.meanObserved : null;
  const difference = observedMean !== null ? Math.abs(observedMean - theoreticalMean) : null;

  function handleCompare() {
    run(n, p, runs);
    toast.success('Comparando teoria e prática…', { icon: '⚖️' });
  }

  return (
    <>
      <section className="border-b border-navy/5 bg-graylight/60 py-16 dark:border-white/5 dark:bg-navy-dark lg:py-20">
        <Container className="max-w-2xl text-center">
          <div className="mb-3 flex items-center justify-center gap-2">
            <Scale className="size-4 text-bluemedium" />
            <span className="text-xs font-semibold uppercase tracking-widest text-bluemedium">
              Comparação
            </span>
          </div>
          <h1 className="text-3xl font-semibold text-navy dark:text-white lg:text-4xl">
            Teoria e prática, lado a lado
          </h1>
          <p className="mt-4 text-base leading-relaxed text-navy/60 dark:text-graylight/70">
            A Lei dos Grandes Números afirma que, quanto mais vezes um experimento é
            repetido, mais a frequência observada se aproxima da probabilidade teórica.
            Comprove isso abaixo.
          </p>
        </Container>
      </section>

      <Section>
        {/* Controles */}
        <Card hoverable={false} className="mb-5">
          <div className="grid gap-6 sm:grid-cols-3">
            <Slider
              label="Tentativas (n)"
              valueLabel={`${n}`}
              min={1}
              max={40}
              value={n}
              onChange={(e) => setN(Number(e.target.value))}
            />
            <Slider
              label="Probabilidade (p)"
              valueLabel={`${pPercent}%`}
              min={0}
              max={100}
              value={pPercent}
              onChange={(e) => setPPercent(Number(e.target.value))}
            />
            <Slider
              label="Simulações"
              valueLabel={runs.toLocaleString('pt-BR')}
              min={100}
              max={10000}
              step={100}
              value={runs}
              onChange={(e) => setRuns(Number(e.target.value))}
            />
          </div>
          <Button className="mt-6" onClick={handleCompare} isLoading={isSimulating}>
            <Play className="size-4" />
            Simular e comparar
          </Button>
        </Card>

        {/* Gráfico combinado */}
        <Card hoverable={false}>
          <CardTitle>Sobreposição: prática vs. teoria</CardTitle>
          <CardDescription>
            As barras mostram o resultado da simulação; a linha mostra o valor previsto
            pela fórmula binomial.
          </CardDescription>
          <div className="mt-6">
            {isSimulating ? (
              <div className="flex h-64 items-center justify-center">
                <Loading label="Rodando simulações…" />
              </div>
            ) : (
              <DistributionChart
                data={chartData}
                showObserved={!!result}
                showTheoretical
                meanValue={theoreticalMean}
                height={320}
              />
            )}
          </div>
        </Card>

        {/* Estatísticas */}
        <div className="mt-5 grid gap-5 sm:grid-cols-3">
          <Card hoverable={false}>
            <span className="text-xs font-medium uppercase tracking-wide text-navy/40 dark:text-graylight/40">
              Média teórica (E[X])
            </span>
            <p className="mt-2 font-display text-2xl font-semibold text-navy dark:text-white">
              {theoreticalMean.toFixed(2)}
            </p>
          </Card>
          <Card hoverable={false}>
            <span className="text-xs font-medium uppercase tracking-wide text-navy/40 dark:text-graylight/40">
              Média observada
            </span>
            <p className="mt-2 font-display text-2xl font-semibold text-navy dark:text-white">
              {observedMean !== null ? observedMean.toFixed(2) : '—'}
            </p>
          </Card>
          <Card hoverable={false}>
            <span className="text-xs font-medium uppercase tracking-wide text-navy/40 dark:text-graylight/40">
              Diferença absoluta
            </span>
            <p className="mt-2 font-display text-2xl font-semibold text-navy dark:text-white">
              {difference !== null ? difference.toFixed(3) : '—'}
            </p>
          </Card>
        </div>
      </Section>
    </>
  );
}
