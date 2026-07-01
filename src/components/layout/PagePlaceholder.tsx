import { Section } from '@/components/ui/Section';

interface PagePlaceholderProps {
  title: string;
  description: string;
}

/**
 * Placeholder temporário usado na Fase 1 apenas para validar que
 * as rotas estão funcionando. Cada página recebe seu conteúdo real
 * nas fases seguintes.
 */
export function PagePlaceholder({ title, description }: PagePlaceholderProps) {
  return (
    <Section className="flex min-h-[60vh] items-center">
      <div className="mx-auto max-w-xl text-center">
        <span className="mb-3 inline-block text-xs font-semibold uppercase tracking-widest text-bluemedium">
          Em construção
        </span>
        <h1 className="text-3xl font-semibold text-navy dark:text-white lg:text-4xl">
          {title}
        </h1>
        <p className="mt-4 text-base leading-relaxed text-navy/60 dark:text-graylight/70">
          {description}
        </p>
      </div>
    </Section>
  );
}
