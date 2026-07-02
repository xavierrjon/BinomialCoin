import { HistogramPlaceholder } from './HistogramPlaceholder';
import { CurvePlaceholder } from './CurvePlaceholder';
import { cn } from '@/utils/cn';

/**
 * Placeholder que combina o histograma (prática/simulação) com a curva
 * (teoria) na mesma área — usado na página Comparação. Decorativo nesta
 * fase; a Fase 6 substitui por um gráfico Recharts combinado real.
 */
export function ComparisonPlaceholder({ className }: { className?: string }) {
  return (
    <div className={cn('relative h-full w-full', className)}>
      <HistogramPlaceholder className="absolute inset-0 opacity-70" />
      <CurvePlaceholder className="absolute inset-0" />
    </div>
  );
}
