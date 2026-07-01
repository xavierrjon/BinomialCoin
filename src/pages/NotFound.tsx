import { NavLink } from 'react-router-dom';
import { ROUTES } from '@/constants/routes';
import { Button } from '@/components/ui/Button';
import { Section } from '@/components/ui/Section';

export default function NotFound() {
  return (
    <Section className="flex min-h-[70vh] items-center">
      <div className="mx-auto max-w-md text-center">
        <span className="font-display text-6xl font-semibold text-bluemedium">404</span>
        <h1 className="mt-4 text-2xl font-semibold text-navy dark:text-white">
          Página não encontrada
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-navy/60 dark:text-graylight/70">
          O endereço que você tentou acessar não existe ou foi movido.
        </p>
        <NavLink to={ROUTES.home} className="mt-8 inline-block">
          <Button>Voltar para o início</Button>
        </NavLink>
      </div>
    </Section>
  );
}
