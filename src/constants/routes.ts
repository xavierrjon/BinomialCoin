export const ROUTES = {
  home: '/',
  simulator: '/simulador',
  learn: '/aprenda',
  calculator: '/calculadora',
  comparison: '/comparacao',
  quiz: '/quiz',
  about: '/sobre',
} as const;

export type RouteKey = keyof typeof ROUTES;

export interface NavItem {
  label: string;
  path: string;
}

export const NAV_ITEMS: NavItem[] = [
  { label: 'Início', path: ROUTES.home },
  { label: 'Simulador', path: ROUTES.simulator },
  { label: 'Aprenda', path: ROUTES.learn },
  { label: 'Calculadora', path: ROUTES.calculator },
  { label: 'Comparação', path: ROUTES.comparison },
  { label: 'Quiz', path: ROUTES.quiz },
  { label: 'Sobre', path: ROUTES.about },
];
