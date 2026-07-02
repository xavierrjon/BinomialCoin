import { useEffect, useRef } from 'react';
import katex from 'katex';
import { cn } from '@/utils/cn';

export interface FormulaProps {
  /** Expressão em LaTeX, ex.: "P(X=k) = \\binom{n}{k} p^k (1-p)^{n-k}" */
  tex: string;
  /** Renderiza como bloco centralizado (display) ou inline */
  display?: boolean;
  className?: string;
}

/**
 * Renderiza uma expressão matemática usando KaTeX.
 * Wrapper fino em torno de `katex.renderToString`, mantendo o CSS
 * do KaTeX importado globalmente em `styles/globals.css`.
 */
export function Formula({ tex, display = true, className }: FormulaProps) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!ref.current) return;
    try {
      katex.render(tex, ref.current, {
        throwOnError: false,
        displayMode: display,
      });
    } catch {
      if (ref.current) ref.current.textContent = tex;
    }
  }, [tex, display]);

  return (
    <span
      ref={ref}
      className={cn(display && 'flex justify-center overflow-x-auto py-1', className)}
    />
  );
}
