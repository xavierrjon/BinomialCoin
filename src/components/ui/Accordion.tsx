import { useState, type ReactNode } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { cn } from '@/utils/cn';

export interface AccordionItemData {
  id: string;
  icon?: ReactNode;
  tag?: string;
  title: string;
  content: ReactNode;
}

export function Accordion({
  items,
  defaultOpenId,
}: {
  items: AccordionItemData[];
  defaultOpenId?: string;
}) {
  const [openId, setOpenId] = useState<string | null>(defaultOpenId ?? items[0]?.id ?? null);

  return (
    <div className="space-y-3">
      {items.map((item) => {
        const isOpen = openId === item.id;
        return (
          <div
            key={item.id}
            className="overflow-hidden rounded-2xl border border-navy/5 bg-white dark:border-white/5 dark:bg-navy-light"
          >
            <button
              onClick={() => setOpenId(isOpen ? null : item.id)}
              className="flex w-full items-center gap-4 p-5 text-left"
              aria-expanded={isOpen}
            >
              {item.icon && (
                <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-bluemedium-light dark:bg-bluemedium/15">
                  {item.icon}
                </div>
              )}
              <div className="min-w-0 flex-1">
                {item.tag && (
                  <span className="text-[11px] font-semibold uppercase tracking-wide text-bluemedium">
                    {item.tag}
                  </span>
                )}
                <h3 className="font-display text-base font-semibold text-navy dark:text-white">
                  {item.title}
                </h3>
              </div>
              <ChevronDown
                className={cn(
                  'size-4 shrink-0 text-navy/40 transition-transform dark:text-graylight/40',
                  isOpen && 'rotate-180',
                )}
              />
            </button>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.25, ease: 'easeInOut' }}
                  className="overflow-hidden"
                >
                  <div className="border-t border-navy/5 px-5 pb-6 pt-4 dark:border-white/5">
                    {item.content}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
