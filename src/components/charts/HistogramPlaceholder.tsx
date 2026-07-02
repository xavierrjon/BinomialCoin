import { motion } from 'framer-motion';
import { cn } from '@/utils/cn';

interface HistogramPlaceholderProps {
  className?: string;
  /** Alturas relativas (0-100) das barras, simulando um formato binomial */
  values?: number[];
}

const DEFAULT_VALUES = [4, 12, 28, 48, 65, 78, 65, 48, 28, 12, 4];

/**
 * Placeholder visual de um histograma de distribuição binomial.
 * Nesta fase é puramente decorativo — a Fase 6 substitui por Recharts
 * alimentado por dados reais de simulação.
 */
export function HistogramPlaceholder({
  className,
  values = DEFAULT_VALUES,
}: HistogramPlaceholderProps) {
  const max = Math.max(...values);

  return (
    <div className={cn('flex h-full items-end gap-1.5 lg:gap-2', className)}>
      {values.map((v, i) => (
        <motion.div
          key={i}
          initial={{ scaleY: 0 }}
          whileInView={{ scaleY: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: i * 0.04, ease: 'easeOut' }}
          style={{ height: `${(v / max) * 100}%`, transformOrigin: 'bottom' }}
          className="min-w-0 flex-1 rounded-t-md bg-gradient-to-t from-bluemedium to-bluemedium/60"
        />
      ))}
    </div>
  );
}
