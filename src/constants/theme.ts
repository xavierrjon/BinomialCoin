/**
 * Design tokens do Binomial Lab.
 * Espelha as classes definidas em tailwind.config.ts — mantido como
 * referência única para uso em lugares que precisam do valor em runtime
 * (ex.: cores passadas para bibliotecas de gráficos).
 */
export const THEME_COLORS = {
  white: '#FFFFFF',
  grayLight: '#F4F6F9',
  navy: '#0B1E3D',
  blueDark: '#14345C',
  blueMedium: '#2E6FE0',
} as const;

export const CHART_PALETTE = [
  THEME_COLORS.blueMedium,
  THEME_COLORS.blueDark,
  THEME_COLORS.navy,
  '#7FA8EE',
  '#B0C7EE',
];

export const APP_NAME = 'Binomial Lab';
export const APP_DESCRIPTION =
  'Um laboratório interativo para aprender, visualizar e simular a Distribuição Binomial.';
