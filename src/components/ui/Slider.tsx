import { type InputHTMLAttributes, forwardRef } from 'react';
import { cn } from '@/utils/cn';

export interface SliderProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> {
  label?: string;
  valueLabel?: string;
}

/**
 * Slider reutilizável. A lógica de simulação (Fase 4) e matemática (Fase 5)
 * consumirão este componente controlado via value/onChange.
 */
export const Slider = forwardRef<HTMLInputElement, SliderProps>(
  ({ className, label, valueLabel, id, ...props }, ref) => {
    const sliderId = id ?? props.name;

    return (
      <div className="w-full">
        {(label || valueLabel) && (
          <div className="mb-2 flex items-center justify-between">
            {label && (
              <label
                htmlFor={sliderId}
                className="text-sm font-medium text-navy dark:text-graylight"
              >
                {label}
              </label>
            )}
            {valueLabel && (
              <span className="rounded-md bg-bluemedium-light px-2 py-0.5 font-mono text-xs font-medium text-bluemedium dark:bg-bluemedium/20 dark:text-white">
                {valueLabel}
              </span>
            )}
          </div>
        )}
        <input
          ref={ref}
          id={sliderId}
          type="range"
          className={cn(
            'h-2 w-full cursor-pointer appearance-none rounded-full bg-graylight-soft accent-bluemedium dark:bg-bluedark',
            className,
          )}
          {...props}
        />
      </div>
    );
  },
);

Slider.displayName = 'Slider';
