import { motion } from 'framer-motion';
import { Formula } from './Formula';

export interface Step {
  title: string;
  description?: string;
  tex: string;
}

export function StepByStep({ steps }: { steps: Step[] }) {
  return (
    <ol className="space-y-4">
      {steps.map((step, i) => (
        <motion.li
          key={step.title}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.08, duration: 0.35 }}
          className="rounded-xl border border-navy/10 p-4 dark:border-white/10"
        >
          <div className="flex items-start gap-3">
            <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-bluemedium-light font-mono text-xs font-semibold text-bluemedium dark:bg-bluemedium/15">
              {i + 1}
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-medium text-navy dark:text-graylight">{step.title}</p>
              {step.description && (
                <p className="mt-0.5 text-xs text-navy/50 dark:text-graylight/50">
                  {step.description}
                </p>
              )}
              <div className="mt-2 rounded-lg bg-graylight/60 px-3 py-2 dark:bg-navy-dark">
                <Formula tex={step.tex} />
              </div>
            </div>
          </div>
        </motion.li>
      ))}
    </ol>
  );
}
