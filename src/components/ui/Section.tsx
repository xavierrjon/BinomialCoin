import { type HTMLAttributes } from 'react';
import { cn } from '@/utils/cn';
import { Container } from './Container';

export interface SectionProps extends HTMLAttributes<HTMLElement> {
  containerClassName?: string;
  eyebrow?: string;
  title?: string;
  description?: string;
}

export function Section({
  className,
  containerClassName,
  eyebrow,
  title,
  description,
  children,
  ...props
}: SectionProps) {
  return (
    <section className={cn('py-20 lg:py-28', className)} {...props}>
      <Container className={containerClassName}>
        {(eyebrow || title || description) && (
          <div className="mx-auto mb-14 max-w-2xl text-center">
            {eyebrow && (
              <span className="mb-3 inline-block text-xs font-semibold uppercase tracking-widest text-bluemedium">
                {eyebrow}
              </span>
            )}
            {title && (
              <h2 className="text-3xl font-semibold text-navy dark:text-white lg:text-4xl">
                {title}
              </h2>
            )}
            {description && (
              <p className="mt-4 text-base leading-relaxed text-navy/60 dark:text-graylight/70">
                {description}
              </p>
            )}
          </div>
        )}
        {children}
      </Container>
    </section>
  );
}
