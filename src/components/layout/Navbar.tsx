import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { NAV_ITEMS, ROUTES } from '@/constants/routes';
import { APP_NAME } from '@/constants/theme';
import { cn } from '@/utils/cn';
import { ThemeToggle } from './ThemeToggle';

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-navy/5 bg-white/80 backdrop-blur-md dark:border-white/5 dark:bg-navy/80">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6 lg:px-8">
        <NavLink
          to={ROUTES.home}
          className="flex items-center gap-2 font-display text-lg font-semibold text-navy dark:text-white"
        >
          <span className="flex size-8 items-center justify-center rounded-lg bg-navy font-display text-sm text-white dark:bg-bluemedium">
            B
          </span>
          {APP_NAME}
        </NavLink>

        <nav className="hidden items-center gap-1 lg:flex">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                cn(
                  'rounded-lg px-3.5 py-2 text-sm font-medium text-navy/60 transition-colors hover:bg-graylight hover:text-navy dark:text-graylight/60 dark:hover:bg-white/10 dark:hover:text-white',
                  isActive && 'bg-graylight text-navy dark:bg-white/10 dark:text-white',
                )
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <button
            className="flex size-10 items-center justify-center rounded-xl text-navy/60 hover:bg-graylight dark:text-graylight/60 dark:hover:bg-white/10 lg:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? 'Fechar menu' : 'Abrir menu'}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden border-t border-navy/5 bg-white dark:border-white/5 dark:bg-navy lg:hidden"
          >
            <div className="flex flex-col gap-1 px-6 py-4">
              {NAV_ITEMS.map((item) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  onClick={() => setOpen(false)}
                  className={({ isActive }) =>
                    cn(
                      'rounded-lg px-3.5 py-2.5 text-sm font-medium text-navy/60 dark:text-graylight/60',
                      isActive && 'bg-graylight text-navy dark:bg-white/10 dark:text-white',
                    )
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
