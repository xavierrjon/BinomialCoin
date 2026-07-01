import { cn } from '@/utils/cn';

export interface LoadingProps {
  label?: string;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const sizeMap = {
  sm: 'size-6 text-[10px]',
  md: 'size-10 text-xs',
  lg: 'size-16 text-sm',
};

/**
 * Loader temático: uma "moeda" girando em 3D, remetendo ao lançamento
 * de moedas por trás da Distribuição Binomial.
 */
export function Loading({ label, size = 'md', className }: LoadingProps) {
  return (
    <div className={cn('flex flex-col items-center justify-center gap-3', className)}>
      <div className="[perspective:600px]">
        <div
          className={cn(
            'flex animate-coin-flip items-center justify-center rounded-full border-2 border-bluemedium bg-navy font-display font-semibold text-white [transform-style:preserve-3d]',
            sizeMap[size],
          )}
        >
          B
        </div>
      </div>
      {label && (
        <p className="text-sm text-navy/60 dark:text-graylight/70">{label}</p>
      )}
    </div>
  );
}
