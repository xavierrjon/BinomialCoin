import { NavLink } from 'react-router-dom';
import { Github } from 'lucide-react';
import { NAV_ITEMS, ROUTES } from '@/constants/routes';
import { APP_NAME, APP_DESCRIPTION } from '@/constants/theme';
import { Container } from '@/components/ui/Container';

export function Footer() {
  return (
    <footer className="border-t border-navy/5 bg-graylight/60 dark:border-white/5 dark:bg-navy-dark">
      <Container className="grid gap-10 py-14 lg:grid-cols-[2fr_1fr_1fr]">
        <div>
          <NavLink
            to={ROUTES.home}
            className="flex items-center gap-2 font-display text-lg font-semibold text-navy dark:text-white"
          >
            <span className="flex size-8 items-center justify-center rounded-lg bg-navy font-display text-sm text-white dark:bg-bluemedium">
              B
            </span>
            {APP_NAME}
          </NavLink>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-navy/60 dark:text-graylight/60">
            {APP_DESCRIPTION}
          </p>
        </div>

        <div>
          <h4 className="mb-3 text-sm font-semibold text-navy dark:text-white">Navegação</h4>
          <ul className="space-y-2">
            {NAV_ITEMS.map((item) => (
              <li key={item.path}>
                <NavLink
                  to={item.path}
                  className="text-sm text-navy/60 transition-colors hover:text-bluemedium dark:text-graylight/60"
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="mb-3 text-sm font-semibold text-navy dark:text-white">Projeto</h4>
          <a
            href="https://github.com"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 text-sm text-navy/60 transition-colors hover:text-bluemedium dark:text-graylight/60"
          >
            <Github className="size-4" />
            Código-fonte
          </a>
        </div>
      </Container>

      <div className="border-t border-navy/5 py-6 dark:border-white/5">
        <Container>
          <p className="text-center text-xs text-navy/40 dark:text-graylight/40">
            © {new Date().getFullYear()} {APP_NAME}. Criado para fins educacionais.
          </p>
        </Container>
      </div>
    </footer>
  );
}
