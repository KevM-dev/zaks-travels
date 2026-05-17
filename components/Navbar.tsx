'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { Menu, X, Compass } from 'lucide-react';
import { ThemeToggle } from './ThemeToggle';
import { cn } from '@/lib/utils';

const links = [
  { href: '/', label: 'Home' },
  { href: '/blog', label: 'Journal' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
];

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  return (
    <header
      className={cn(
        'sticky top-0 z-40 w-full transition-all',
        scrolled
          ? 'backdrop-blur-md bg-cream/80 dark:bg-ocean-950/80 border-b border-sand-200/60 dark:border-ocean-800/60'
          : 'bg-transparent'
      )}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 lg:px-8">
        <Link href="/" className="group flex items-center gap-2">
          <Compass
            className="h-5 w-5 text-terracotta-600 transition-transform group-hover:rotate-45"
            strokeWidth={1.6}
          />
          <span className="font-serif text-xl tracking-tight text-ocean-900 dark:text-cream">
            Zak&apos;s Travels
          </span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {links.map((l) => {
            const active = pathname === l.href || (l.href !== '/' && pathname.startsWith(l.href));
            return (
              <Link
                key={l.href}
                href={l.href}
                className={cn(
                  'relative text-sm uppercase tracking-[0.18em] transition-colors',
                  active
                    ? 'text-terracotta-600'
                    : 'text-ocean-800 hover:text-terracotta-600 dark:text-sand-200 dark:hover:text-terracotta-400'
                )}
              >
                {l.label}
                {active && (
                  <span className="absolute -bottom-1 left-1/2 h-px w-6 -translate-x-1/2 bg-terracotta-500" />
                )}
              </Link>
            );
          })}
          <ThemeToggle />
        </nav>

        <div className="flex items-center gap-3 md:hidden">
          <ThemeToggle />
          <button
            onClick={() => setOpen((o) => !o)}
            aria-label="Toggle menu"
            className="rounded-md p-2 text-ocean-900 dark:text-cream"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {open && (
        <div className="md:hidden border-t border-sand-200/60 dark:border-ocean-800/60 bg-cream dark:bg-ocean-950">
          <nav className="mx-auto flex max-w-6xl flex-col gap-1 px-5 py-4">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="rounded-md px-3 py-3 text-sm uppercase tracking-[0.18em] text-ocean-900 hover:bg-sand-100 dark:text-cream dark:hover:bg-ocean-800/50"
              >
                {l.label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
