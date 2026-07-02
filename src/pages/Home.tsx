import { NavLink } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Coins,
  Sigma,
  BarChart3,
  GraduationCap,
  Play,
  Target,
} from 'lucide-react';
import { ROUTES } from '@/constants/routes';
import { Button } from '@/components/ui/Button';
import { Section } from '@/components/ui/Section';
import { Container } from '@/components/ui/Container';
import { Card, CardTitle, CardDescription } from '@/components/ui/Card';
import { GaltonBoardIllustration } from '@/components/illustrations';
import { Formula } from '@/components/math/Formula';
import { binomialPMF } from '@/utils/math';

const CONCEPT_CARDS = [
  {
    icon: Coins,
    title: 'O que é Binomial',
    description:
      'Um modelo para contar quantos "sucessos" ocorrem em um número fixo de tentativas independentes, cada uma com a mesma probabilidade — como lançar uma moeda várias vezes.',
  },
  {
    icon: Sigma,
    title: 'Como funciona',
    description:
      'Combina o número de formas de organizar os sucessos com a probabilidade de cada resultado, gerando uma distribuição de probabilidade completa.',
  },
  {
    icon: Target,
    title: 'Aplicações',
    description:
      'Controle de qualidade, testes A/B, genética, pesquisas eleitorais e qualquer cenário com resultados do tipo sucesso/fracasso repetidos.',
  },
  {
    icon: GraduationCap,
    title: 'Benefícios de aprender',
    description:
      'Desenvolve intuição estatística essencial para probabilidade, ciência de dados e tomada de decisão sob incerteza.',
  },
];

const FEATURES = [
  {
    icon: Play,
    title: 'Simulador interativo',
    description: 'Lance moedas virtuais milhares de vezes e observe o padrão emergir.',
  },
  {
    icon: BarChart3,
    title: 'Gráficos dinâmicos',
    description: 'Compare a teoria com a prática através de visualizações claras.',
  },
  {
    icon: Sigma,
    title: 'Resolução passo a passo',
    description: 'Acompanhe cada fórmula sendo aplicada, do fatorial ao resultado final.',
  },
  {
    icon: GraduationCap,
    title: 'Quiz de fixação',
    description: 'Verifique seu entendimento com perguntas e feedback imediato.',
  },
];

const STEPS = [
  {
    number: '01',
    title: 'Simulador',
    description: 'Ajuste n e p, execute os lançamentos e observe a distribuição se formar.',
  },
  {
    number: '02',
    title: 'Aprenda e Calcule',
    description: 'Veja a dedução da fórmula e resolva exemplos com resolução passo a passo.',
  },
  {
    number: '03',
    title: 'Compare e Pratique',
    description: 'Confronte teoria e prática, depois consolide o conteúdo no Quiz.',
  },
];

// Exemplo fixo usado na prévia da fórmula (n=5, p=0.5, k=3)
const EXAMPLE = { n: 5, p: 0.5, k: 3 };
const exampleProbability = binomialPMF(EXAMPLE.k, EXAMPLE);

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-dot-pattern bg-dot-grid">
        <div className="absolute inset-0 bg-gradient-to-b from-white via-white/95 to-white dark:from-navy dark:via-navy/95 dark:to-navy" />
        <Container className="relative grid gap-12 py-20 lg:grid-cols-2 lg:items-center lg:py-28">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span className="mb-4 inline-block text-xs font-semibold uppercase tracking-widest text-bluemedium">
              Estatística · Probabilidade
            </span>
            <h1 className="text-4xl font-semibold leading-tight text-navy dark:text-white lg:text-5xl">
              A Distribuição Binomial, construída conceito por conceito
            </h1>
            <p className="mt-6 max-w-md text-base leading-relaxed text-navy/60 dark:text-graylight/70">
              Ela responde a uma pergunta precisa: qual a probabilidade de obter
              exatamente <em>k</em> sucessos em <em>n</em> tentativas independentes, cada
              uma com probabilidade <em>p</em>?
            </p>

            <div className="mt-6 rounded-xl border border-navy/10 bg-white/60 p-4 dark:border-white/10 dark:bg-navy-light/40">
              <Formula tex="P(X=k) = \binom{n}{k}\, p^{k}\, (1-p)^{n-k}" />
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <NavLink to={ROUTES.simulator}>
                <Button size="lg">
                  Abrir o Simulador
                  <ArrowRight className="size-4" />
                </Button>
              </NavLink>
              <NavLink to={ROUTES.learn}>
                <Button size="lg" variant="outline">
                  Estudar a teoria
                </Button>
              </NavLink>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="flex items-center justify-center"
          >
            <Card className="w-full max-w-sm p-8" hoverable={false}>
              <span className="mb-3 block text-center text-[11px] font-semibold uppercase tracking-widest text-navy/40 dark:text-graylight/40">
                Galton Board
              </span>
              <GaltonBoardIllustration className="h-56 w-full" />
              <p className="mt-4 text-center text-xs leading-relaxed text-navy/50 dark:text-graylight/50">
                Cada bolinha escolhe, aleatoriamente, um caminho à esquerda ou à direita
                em cada pino — juntas, formam a curva binomial.
              </p>
            </Card>
          </motion.div>
        </Container>
      </section>

      {/* Conceitos */}
      <Section
        eyebrow="Os fundamentos"
        title="Quatro perguntas que definem o conceito"
        description="Antes da fórmula, vale entender o que ela representa, de onde vem e onde é aplicada."
      >
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {CONCEPT_CARDS.map((item) => (
            <Card key={item.title} hoverable>
              <div className="mb-4 flex size-11 items-center justify-center rounded-xl bg-bluemedium-light dark:bg-bluemedium/15">
                <item.icon className="size-5 text-bluemedium" />
              </div>
              <CardTitle>{item.title}</CardTitle>
              <CardDescription>{item.description}</CardDescription>
            </Card>
          ))}
        </div>
      </Section>

      {/* Funcionalidades */}
      <Section
        className="bg-graylight/60 dark:bg-navy-dark"
        eyebrow="Ferramentas do site"
        title="Quatro formas de estudar o mesmo conceito"
        description="Simule, calcule, visualize e pratique — cada ferramenta reforça a mesma ideia por um ângulo diferente."
      >
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURES.map((item) => (
            <Card key={item.title} hoverable className="bg-white dark:bg-navy-light">
              <div className="mb-4 flex size-11 items-center justify-center rounded-xl bg-navy/5 dark:bg-white/5">
                <item.icon className="size-5 text-navy dark:text-white" />
              </div>
              <CardTitle>{item.title}</CardTitle>
              <CardDescription>{item.description}</CardDescription>
            </Card>
          ))}
        </div>
      </Section>

      {/* Como utilizar */}
      <Section
        eyebrow="Roteiro de estudo"
        title="Um caminho guiado, três etapas"
        description="Não é preciso saber estatística para começar — o percurso foi desenhado para construir intuição antes da fórmula."
      >
        <div className="grid gap-8 lg:grid-cols-3">
          {STEPS.map((step) => (
            <div key={step.number} className="relative">
              <span className="font-display text-4xl font-semibold text-bluemedium/25">
                {step.number}
              </span>
              <h3 className="mt-3 font-display text-lg font-semibold text-navy dark:text-white">
                {step.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-navy/60 dark:text-graylight/70">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </Section>

      {/* Exemplo resolvido (substitui o CTA de "landing page") */}
      <Section className="pb-28">
        <Card hoverable={false} className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
          <div>
            <span className="mb-2 inline-block text-xs font-semibold uppercase tracking-widest text-bluemedium">
              Exemplo resolvido
            </span>
            <h2 className="font-display text-2xl font-semibold text-navy dark:text-white">
              n = {EXAMPLE.n}, p = {EXAMPLE.p}, k = {EXAMPLE.k}
            </h2>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-navy/60 dark:text-graylight/70">
              Em {EXAMPLE.n} lançamentos de uma moeda justa, a chance de obter
              exatamente {EXAMPLE.k} caras é de {(exampleProbability * 100).toFixed(2)}%.
              Veja essa e outras contas resolvidas passo a passo na Calculadora.
            </p>
            <NavLink to={ROUTES.calculator} className="mt-6 inline-block">
              <Button variant="secondary">
                Ver resolução completa
                <ArrowRight className="size-4" />
              </Button>
            </NavLink>
          </div>
          <div className="rounded-xl bg-graylight/60 px-6 py-8 text-center dark:bg-navy-dark lg:w-64">
            <Formula tex={`P(X=${EXAMPLE.k})`} display={false} className="text-navy dark:text-white" />
            <p className="mt-2 font-display text-3xl font-semibold text-bluemedium">
              {(exampleProbability * 100).toFixed(2)}%
            </p>
          </div>
        </Card>
      </Section>
    </>
  );
}
