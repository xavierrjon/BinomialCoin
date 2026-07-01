import { Moon, Sun } from 'lucide-react';
import { useTheme } from '@/hooks/useTheme';

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      aria-label={theme === 'light' ? 'Ativar modo escuro' : 'Ativar modo claro'}
      className="flex size-10 items-center justify-center rounded-xl text-navy/60 transition-colors hover:bg-graylight hover:text-navy dark:text-graylight/60 dark:hover:bg-white/10 dark:hover:text-white"
    >
      {theme === 'light' ? <Moon className="size-[18px]" /> : <Sun className="size-[18px]" />}
    </button>
  );
}
