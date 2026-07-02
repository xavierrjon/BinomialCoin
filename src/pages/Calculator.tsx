import { useState } from 'react';
import toast from 'react-hot-toast';
import { Calculator as CalculatorIcon, Sigma } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { Card, CardTitle, CardDescription } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { Formula } from '@/components/math/Formula';
import { StepByStep, type Step } from '@/components/math/StepByStep';
import { combination, binomialPMF } from '@/utils/math';

interface FormState {
  n: string;
  x: string;
  p: string;
}

interface CalcResult {
  n: number;
  x: number;
  p: number;
  coefficient: number;
  probability: number;
}

function validate({ n, x, p }: FormState): string | null {
  const nNum = Number(n);
  const xNum = Number(x);
  const pNum = Number(p);

  if (n === '' || x === '' || p === '') return 'Preencha todos os campos.';
  if (!Number.isInteger(nNum) || nNum < 0) return 'n deve ser um inteiro não negativo.';
  if (!Number.isInteger(xNum) || xNum < 0) return 'x deve ser um inteiro não negativo.';
  if (xNum > nNum) return 'x não pode ser maior que n.';
  if (pNum < 0 || pNum > 1) return 'p deve estar entre 0 e 1.';
  return null;
}

export default function Calculator() {
  const [form, setForm] = useState<FormState>({ n: '10', x: '4', p: '0.5' });
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<CalcResult | null>(null);

  function handleCalculate() {
    const validationError = validate(form);
    if (validationError) {
      setError(validationError);
      setResult(null);
      return;
    }
    setError(null);

    const n = Number(form.n);
    const x = Number(form.x);
    const p = Number(form.p);

    const coefficient = combination(n, x);
    const probability = binomialPMF(x, { n, p });

    setResult({ n, x, p, coefficient, probability });
    toast.success('Cálculo concluído!', { icon: '✓' });
  }

  const steps: Step[] = result
    ? [
        {
          title: 'Coeficiente binomial C(n, x)',
          description: 'De quantas formas podemos escolher x sucessos entre n tentativas.',
          tex: `C(${result.n},${result.x}) = \\dfrac{${result.n}!}{${result.x}!\\,(${result.n}-${result.x})!} = ${result.coefficient}`,
        },
        {
          title: 'Probabilidade dos sucessos',
          description: `p elevado a x = ${result.p}^{${result.x}}.`,
          tex: `p^{x} = ${result.p}^{${result.x}} = ${Math.pow(result.p, result.x).toFixed(6)}`,
        },
        {
          title: 'Probabilidade dos fracassos',
          description: `(1 - p) elevado a (n - x).`,
          tex: `(1-p)^{n-x} = (1-${result.p})^{${result.n - result.x}} = ${Math.pow(
            1 - result.p,
            result.n - result.x,
          ).toFixed(6)}`,
        },
        {
          title: 'Resultado final',
          description: 'Multiplicando os três termos.',
          tex: `P(X=${result.x}) = ${result.coefficient} \\times ${Math.pow(result.p, result.x).toFixed(4)} \\times ${Math.pow(
            1 - result.p,
            result.n - result.x,
          ).toFixed(4)} \\approx ${result.probability.toFixed(6)}`,
        },
      ]
    : [];

  return (
    <Container className="grid gap-8 py-12 lg:grid-cols-[380px_1fr] lg:py-16">
      {/* Formulário de entrada */}
      <Card className="h-fit" hoverable={false}>
        <div className="mb-1 flex items-center gap-2">
          <CalculatorIcon className="size-4 text-bluemedium" />
          <span className="text-xs font-semibold uppercase tracking-widest text-bluemedium">
            Calculadora
          </span>
        </div>
        <h2 className="font-display text-lg font-semibold text-navy dark:text-white">
          Informe os parâmetros
        </h2>
        <CardDescription>
          Calcule a probabilidade de obter exatamente x sucessos em n tentativas.
        </CardDescription>

        <div className="mt-6 space-y-4">
          <Input
            label="Número de tentativas (n)"
            type="number"
            min={0}
            value={form.n}
            onChange={(e) => setForm((f) => ({ ...f, n: e.target.value }))}
          />
          <Input
            label="Número de sucessos (x)"
            type="number"
            min={0}
            value={form.x}
            onChange={(e) => setForm((f) => ({ ...f, x: e.target.value }))}
          />
          <Input
            label="Probabilidade de sucesso (p)"
            type="number"
            min={0}
            max={1}
            step={0.01}
            hint="Valor entre 0 e 1"
            value={form.p}
            onChange={(e) => setForm((f) => ({ ...f, p: e.target.value }))}
            error={error ?? undefined}
          />
        </div>

        <Button size="lg" className="mt-6 w-full" onClick={handleCalculate}>
          Calcular probabilidade
        </Button>
      </Card>

      {/* Resultado e resolução */}
      <div className="space-y-6">
        <Card hoverable={false}>
          <CardTitle>Resultado</CardTitle>
          <CardDescription>
            {result
              ? `P(X = ${result.x}) considerando n = ${result.n} e p = ${result.p}.`
              : 'P(X = x) aparecerá aqui após o cálculo.'}
          </CardDescription>
          <div className="mt-6 flex flex-col items-center justify-center gap-1 rounded-xl bg-graylight/60 py-10 dark:bg-navy-dark">
            <span className="font-mono text-4xl font-semibold text-navy dark:text-white">
              {result ? `${(result.probability * 100).toFixed(2)}%` : '—'}
            </span>
            {result && (
              <span className="font-mono text-xs text-navy/40 dark:text-graylight/40">
                ({result.probability.toFixed(6)})
              </span>
            )}
          </div>
        </Card>

        <Card hoverable={false}>
          <div className="mb-1 flex items-center gap-2">
            <Sigma className="size-4 text-bluemedium" />
            <CardTitle>Resolução passo a passo</CardTitle>
          </div>
          <CardDescription>
            A fórmula geral da Distribuição Binomial, aplicada aos seus valores.
          </CardDescription>
          <div className="mt-4 rounded-lg bg-graylight/60 px-3 py-3 dark:bg-navy-dark">
            <Formula tex="P(X=x) = \binom{n}{x}\, p^{x}\, (1-p)^{n-x}" />
          </div>

          {result ? (
            <div className="mt-6">
              <StepByStep steps={steps} />
            </div>
          ) : (
            <p className="mt-6 text-sm text-navy/40 dark:text-graylight/40">
              Preencha os parâmetros e calcule para ver cada etapa detalhada.
            </p>
          )}
        </Card>
      </div>
    </Container>
  );
}
