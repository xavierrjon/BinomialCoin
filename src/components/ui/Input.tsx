import { forwardRef, type InputHTMLAttributes } from 'react';
import { cn } from '@/utils/cn';

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  hint?: string;
  error?: string;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ className, label, hint, error, id, ...props }, ref) => {
    const inputId = id ?? props.name;

    return (
      <div className="w-full">
        {label && (
          <label
            htmlFor={inputId}
            className="mb-1.5 block text-sm font-medium text-navy dark:text-graylight"
          >
            {label}
          </label>
        )}
        <input
          ref={ref}
          id={inputId}
          className={cn(
            'h-11 w-full rounded-xl border border-navy/10 bg-white px-4 text-sm text-navy',
            'placeholder:text-navy/35 focus:border-bluemedium',
            'dark:border-white/10 dark:bg-navy-light dark:text-white dark:placeholder:text-white/30',
            'transition-colors duration-200',
            error && 'border-red-400 focus:border-red-400',
            className,
          )}
          {...props}
        />
        {hint && !error && (
          <p className="mt-1.5 text-xs text-navy/50 dark:text-graylight/50">{hint}</p>
        )}
        {error && <p className="mt-1.5 text-xs text-red-500">{error}</p>}
      </div>
    );
  },
);

Input.displayName = 'Input';
