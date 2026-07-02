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
  gold: '#D4A72C',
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
  'Um recurso didático interativo para estudar a Distribuição Binomial: definições, demonstrações passo a passo e simulação.';
