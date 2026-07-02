import { BookOpen, Coins, Sigma, TrendingUp, Target, CircleHelp } from 'lucide-react';
import type { ReactNode } from 'react';
import { Section } from '@/components/ui/Section';
import { Container } from '@/components/ui/Container';
import { Accordion, type AccordionItemData } from '@/components/ui/Accordion';
import { Formula } from '@/components/math/Formula';

function IconWrap({ children }: { children: ReactNode }) {
  return <span className="text-bluemedium">{children}</span>;
}

const TOPICS: AccordionItemData[] = [
  {
    id: 'bernoulli',
    tag: 'Fundamentos',
    icon: (
      <IconWrap>
        <Coins className="size-5" />
      </IconWrap>
    ),
    title: 'Experimentos de Bernoulli',
    content: (
      <div className="space-y-4 text-sm leading-relaxed text-navy/70 dark:text-graylight/70">
        <p>
          Um experimento de Bernoulli é qualquer experimento aleatório com exatamente
          dois resultados possíveis: <strong>sucesso</strong> ou <strong>fracasso</strong>.
          Lançar uma moeda (cara ou coroa) é o exemplo clássico, mas o conceito se
          aplica a qualquer situação binária: um produto passa ou não no controle de
          qualidade, um paciente responde ou não a um tratamento, um eleitor vota ou não
          em determinado candidato.
        </p>
        <p>
          Chamamos de <strong>p</strong> a probabilidade de sucesso, e de{' '}
          <strong>1 − p</strong> a probabilidade de fracasso:
        </p>
        <Formula tex="P(\text{sucesso}) = p \qquad P(\text{fracasso}) = 1-p" />
        <p>
          A Distribuição Binomial surge quando repetimos um experimento de Bernoulli
          várias vezes, de forma independente — o resultado de um lançamento não afeta
          o próximo.
        </p>
      </div>
    ),
  },
  {
    id: 'coeficiente',
    tag: 'Fundamentos',
    icon: (
      <IconWrap>
        <Sigma className="size-5" />
      </IconWrap>
    ),
    title: 'Coeficiente Binomial',
    content: (
      <div className="space-y-4 text-sm leading-relaxed text-navy/70 dark:text-graylight/70">
        <p>
          Antes de calcular probabilidades, precisamos responder: de quantas formas
          diferentes podemos obter exatamente k sucessos em n tentativas? Essa contagem
          é o <strong>Coeficiente Binomial</strong>, lido como "n escolhe k":
        </p>
        <Formula tex="\binom{n}{k} = \dfrac{n!}{k!\,(n-k)!}" />
        <p>
          <strong>Exemplo:</strong> em 4 lançamentos, de quantas formas podemos obter
          exatamente 2 caras? Substituindo n = 4 e k = 2:
        </p>
        <Formula tex="\binom{4}{2} = \dfrac{4!}{2!\,2!} = \dfrac{24}{2 \times 2} = 6" />
        <p>
          Ou seja, existem 6 sequências diferentes de 4 lançamentos com exatamente 2
          caras (CCKK, CKCK, CKKC, KCCK, KCKC, KKCC).
        </p>
      </div>
    ),
  },
  {
    id: 'formula',
    tag: 'Fórmula',
    icon: (
      <IconWrap>
        <TrendingUp className="size-5" />
      </IconWrap>
    ),
    title: 'A fórmula da Distribuição Binomial',
    content: (
      <div className="space-y-4 text-sm leading-relaxed text-navy/70 dark:text-graylight/70">
        <p>
          Agora combinamos duas informações: quantas formas existem de obter k sucessos
          (o coeficiente binomial) e qual a probabilidade de cada uma dessas formas
          específicas ocorrer (p elevado a k, multiplicado por 1−p elevado a n−k):
        </p>
        <Formula tex="P(X=k) = \binom{n}{k}\, p^{k}\, (1-p)^{n-k}" />
        <p>
          <strong>Exemplo:</strong> qual a probabilidade de obter exatamente 3 caras em
          5 lançamentos de uma moeda justa (p = 0,5)?
        </p>
        <Formula tex="P(X=3) = \binom{5}{3}(0.5)^3(0.5)^2 = 10 \times 0.125 \times 0.25 = 0.3125" />
        <p>Ou seja, 31,25% de chance. Você pode conferir esse cálculo na Calculadora.</p>
      </div>
    ),
  },
  {
    id: 'esperanca',
    tag: 'Métricas',
    icon: (
      <IconWrap>
        <Target className="size-5" />
      </IconWrap>
    ),
    title: 'Esperança e Variância',
    content: (
      <div className="space-y-4 text-sm leading-relaxed text-navy/70 dark:text-graylight/70">
        <p>
          A <strong>esperança</strong> (ou média) indica quantos sucessos esperamos, em
          média, ao repetir o experimento muitas vezes:
        </p>
        <Formula tex="E[X] = n \, p" />
        <p>
          A <strong>variância</strong> mede o quanto os resultados tendem a se dispersar
          em torno dessa média, e o <strong>desvio padrão</strong> é sua raiz quadrada:
        </p>
        <Formula tex="Var(X) = n\,p\,(1-p) \qquad \sigma = \sqrt{n\,p\,(1-p)}" />
        <p>
          Em 20 lançamentos com p = 0,25, esperamos E[X] = 5 sucessos, com variância 3,75
          e desvio padrão ≈ 1,94 — valores que você pode conferir ao vivo no Simulador.
        </p>
      </div>
    ),
  },
  {
    id: 'aplicacoes',
    tag: 'Aplicação',
    icon: (
      <IconWrap>
        <BookOpen className="size-5" />
      </IconWrap>
    ),
    title: 'Exemplos do mundo real',
    content: (
      <ul className="list-disc space-y-2 pl-5 text-sm leading-relaxed text-navy/70 dark:text-graylight/70">
        <li>
          <strong>Controle de qualidade:</strong> de uma amostra de 50 peças, quantas
          têm defeito, sabendo que a taxa histórica de defeito é 2%?
        </li>
        <li>
          <strong>Testes A/B:</strong> de 1000 visitantes, quantos convertem, se a taxa
          de conversão esperada é 5%?
        </li>
        <li>
          <strong>Genética:</strong> em uma ninhada de 6 filhotes, quantos devem herdar
          um alelo recessivo com probabilidade 25%?
        </li>
        <li>
          <strong>Pesquisas eleitorais:</strong> em uma amostra de 400 eleitores, quantos
          devem declarar voto em um candidato com 30% de intenção de voto?
        </li>
      </ul>
    ),
  },
  {
    id: 'faq',
    tag: 'Prática',
    icon: (
      <IconWrap>
        <CircleHelp className="size-5" />
      </IconWrap>
    ),
    title: 'Perguntas frequentes',
    content: (
      <div className="space-y-5 text-sm leading-relaxed text-navy/70 dark:text-graylight/70">
        <div>
          <p className="font-medium text-navy dark:text-white">
            Quando NÃO devo usar a distribuição binomial?
          </p>
          <p>
            Quando as tentativas não são independentes (ex.: sortear cartas sem
            reposição) ou quando há mais de dois resultados possíveis por tentativa.
          </p>
        </div>
        <div>
          <p className="font-medium text-navy dark:text-white">
            n precisa ser fixo?
          </p>
          <p>
            Sim — o número de tentativas deve ser conhecido antes do experimento. Se o
            número de tentativas até o primeiro sucesso é que importa, o modelo correto
            é a distribuição geométrica.
          </p>
        </div>
        <div>
          <p className="font-medium text-navy dark:text-white">
            p precisa ser exatamente 0,5?
          </p>
          <p>
            Não. p pode ser qualquer valor entre 0 e 1 — moedas viciadas, taxas de
            conversão e taxas de defeito raramente são exatamente 50%.
          </p>
        </div>
      </div>
    ),
  },
];

export default function Learn() {
  return (
    <>
      <section className="border-b border-navy/5 bg-graylight/60 py-16 dark:border-white/5 dark:bg-navy-dark lg:py-20">
        <Container className="max-w-2xl text-center">
          <span className="mb-3 inline-block text-xs font-semibold uppercase tracking-widest text-bluemedium">
            Aprenda
          </span>
          <h1 className="text-3xl font-semibold text-navy dark:text-white lg:text-4xl">
            Do conceito à fórmula, um passo de cada vez
          </h1>
          <p className="mt-4 text-base leading-relaxed text-navy/60 dark:text-graylight/70">
            Cada tópico abaixo constrói sobre o anterior. Não é preciso pressa — a ideia
            é entender, não memorizar.
          </p>
        </Container>
      </section>

      <Section containerClassName="max-w-3xl">
        <Accordion items={TOPICS} defaultOpenId="bernoulli" />
      </Section>
    </>
  );
}
