import { motion } from 'framer-motion';
import { cn } from '@/utils/cn';

interface CurvePlaceholderProps {
  className?: string;
}

/**
 * Placeholder visual de uma curva de distribuição teórica.
 * Decorativo nesta fase — a Fase 6 substitui por Recharts com dados reais.
 */
export function CurvePlaceholder({ className }: CurvePlaceholderProps) {
  return (
    <svg
      viewBox="0 0 300 120"
      className={cn('h-full w-full', className)}
      preserveAspectRatio="none"
    >
      <defs>
        <linearGradient id="curve-fill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#2E6FE0" stopOpacity="0.25" />
          <stop offset="100%" stopColor="#2E6FE0" stopOpacity="0" />
        </linearGradient>
      </defs>
      <motion.path
        d="M0,110 C40,110 55,20 100,18 C130,17 130,60 150,60 C170,60 170,17 200,18 C245,20 260,110 300,110"
        fill="none"
        stroke="#2E6FE0"
        strokeWidth="3"
        strokeLinecap="round"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.2, ease: 'easeInOut' }}
      />
      <path
        d="M0,110 C40,110 55,20 100,18 C130,17 130,60 150,60 C170,60 170,17 200,18 C245,20 260,110 300,110 L300,120 L0,120 Z"
        fill="url(#curve-fill)"
      />
    </svg>
  );
}
