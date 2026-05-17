'use client';

import { useTheme } from 'next-themes';
import { Moon, Sun } from 'lucide-react';
import { useEffect, useState } from 'react';

export function ThemeToggle() {
  const { theme, setTheme, resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  const current = mounted ? resolvedTheme ?? theme : 'light';
  const next = current === 'dark' ? 'light' : 'dark';

  return (
    <button
      onClick={() => setTheme(next)}
      aria-label={`Switch to ${next} mode`}
      className="rounded-full border border-sand-200 bg-cream/50 p-2 text-ocean-800 transition-colors hover:bg-sand-100 hover:text-terracotta-600 dark:border-ocean-700 dark:bg-ocean-900/50 dark:text-sand-100 dark:hover:bg-ocean-800 dark:hover:text-terracotta-400"
    >
      {mounted && current === 'dark' ? (
        <Sun size={16} strokeWidth={1.6} />
      ) : (
        <Moon size={16} strokeWidth={1.6} />
      )}
    </button>
  );
}
