import { Target, Layers, Users, Award } from 'lucide-react';
import { Section } from '@/components/ui/Section';
import { Container } from '@/components/ui/Container';
import { Card, CardTitle, CardDescription } from '@/components/ui/Card';

const TECH_STACK = [
  'React 19',
  'TypeScript',
  'Vite',
  'Tailwind CSS',
  'Framer Motion',
  'Recharts',
  'KaTeX',
  'React Router',
  'Vitest',
];

export default function About() {
  return (
    <>
      <section className="border-b border-navy/5 bg-graylight/60 py-16 dark:border-white/5 dark:bg-navy-dark lg:py-20">
        <Container className="max-w-2xl text-center">
          <span className="mb-3 inline-block text-xs font-semibold uppercase tracking-widest text-bluemedium">
            Sobre
          </span>
          <h1 className="text-3xl font-semibold text-navy dark:text-white lg:text-4xl">
            Por que o Binomial Lab existe
          </h1>
          <p className="mt-4 text-base leading-relaxed text-navy/60 dark:text-graylight/70">
            Estatística costuma ser ensinada de trás para frente: a fórmula primeiro, a
            intuição depois — se sobrar tempo. Este projeto inverte essa ordem.
          </p>
        </Container>
      </section>

      <Section>
        <div className="grid gap-5 sm:grid-cols-2">
          <Card hoverable={false}>
            <div className="mb-4 flex size-11 items-center justify-center rounded-xl bg-bluemedium-light dark:bg-bluemedium/15">
              <Target className="size-5 text-bluemedium" />
            </div>
            <CardTitle>Objetivo</CardTitle>
            <CardDescription>
              Tornar a Distribuição Binomial tangível através de simulação visual,
              cálculo transparente e prática ativa — para estudantes que aprendem melhor
              vendo do que decorando.
            </CardDescription>
          </Card>

          <Card hoverable={false}>
            <div className="mb-4 flex size-11 items-center justify-center rounded-xl bg-bluemedium-light dark:bg-bluemedium/15">
              <Layers className="size-5 text-bluemedium" />
            </div>
            <CardTitle>Arquitetura</CardTitle>
            <CardDescription>
              Aplicação React com componentes reutilizáveis, lógica matemática isolada em
              funções puras e testáveis, e separação clara entre interface e cálculo.
            </CardDescription>
          </Card>

          <Card hoverable={false}>
            <div className="mb-4 flex size-11 items-center justify-center rounded-xl bg-bluemedium-light dark:bg-bluemedium/15">
              <Award className="size-5 text-bluemedium" />
            </div>
            <CardTitle>Tecnologias</CardTitle>
            <CardDescription>Construído com uma stack moderna e enxuta.</CardDescription>
            <div className="mt-4 flex flex-wrap gap-2">
              {TECH_STACK.map((tech) => (
                <span
                  key={tech}
                  className="rounded-lg bg-graylight px-2.5 py-1 font-mono text-xs text-navy/70 dark:bg-navy-dark dark:text-graylight/70"
                >
                  {tech}
                </span>
              ))}
            </div>
          </Card>

          <Card hoverable={false}>
            <div className="mb-4 flex size-11 items-center justify-center rounded-xl bg-bluemedium-light dark:bg-bluemedium/15">
              <Users className="size-5 text-bluemedium" />
            </div>
            <CardTitle>Equipe</CardTitle>
            <CardDescription>
              Projeto desenvolvido de forma incremental, fase a fase, com foco em
              educação e boas práticas de engenharia de software.
            </CardDescription>
          </Card>
        </div>

        <Card className="mt-5" hoverable={false}>
          <CardTitle>Privacidade e armazenamento local</CardTitle>
          <CardDescription>
            O Binomial Lab não envia dados a servidores externos. Sua preferência de
            tema (claro/escuro) e seu melhor resultado no Quiz são salvos apenas no
            armazenamento local do seu navegador (localStorage) e podem ser apagados a
            qualquer momento limpando os dados do site.
          </CardDescription>
        </Card>
      </Section>
    </>
  );
}
