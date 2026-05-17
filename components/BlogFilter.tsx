'use client';

import { useMemo, useState } from 'react';
import { Search, X } from 'lucide-react';
import { BlogCard } from './BlogCard';
import { cn } from '@/lib/utils';
import type { Post } from '@/lib/posts';

interface Props {
  posts: Post[];
  countries: string[];
  tags: string[];
}

export function BlogFilter({ posts, countries, tags }: Props) {
  const [query, setQuery] = useState('');
  const [country, setCountry] = useState<string | null>(null);
  const [tag, setTag] = useState<string | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return posts.filter((p) => {
      if (country && p.country !== country) return false;
      if (tag && !p.tags.includes(tag)) return false;
      if (!q) return true;
      return (
        p.title.toLowerCase().includes(q) ||
        p.excerpt.toLowerCase().includes(q) ||
        p.location.toLowerCase().includes(q) ||
        p.country.toLowerCase().includes(q) ||
        p.tags.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [posts, query, country, tag]);

  const clearAll = () => {
    setQuery('');
    setCountry(null);
    setTag(null);
  };

  const hasFilters = query || country || tag;

  return (
    <div>
      <div className="flex flex-col gap-6">
        <div className="relative max-w-xl">
          <Search
            size={16}
            className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-ocean-500 dark:text-sand-300"
            strokeWidth={1.7}
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search stories, places, themes…"
            className="w-full rounded-full border border-sand-200 bg-white/70 px-12 py-3 text-sm text-ocean-900 placeholder:text-ocean-500/70 focus:border-terracotta-400 focus:outline-none focus:ring-2 focus:ring-terracotta-200 dark:border-ocean-700 dark:bg-ocean-900/50 dark:text-cream dark:placeholder:text-sand-300/60 dark:focus:ring-terracotta-900"
          />
          {query && (
            <button
              onClick={() => setQuery('')}
              aria-label="Clear search"
              className="absolute right-4 top-1/2 -translate-y-1/2 text-ocean-500 hover:text-terracotta-600 dark:text-sand-300"
            >
              <X size={14} />
            </button>
          )}
        </div>

        <div>
          <p className="eyebrow">Destinations</p>
          <div className="mt-3 flex flex-wrap gap-2">
            <FilterChip active={country === null} onClick={() => setCountry(null)}>
              All
            </FilterChip>
            {countries.map((c) => (
              <FilterChip key={c} active={country === c} onClick={() => setCountry(c === country ? null : c)}>
                {c}
              </FilterChip>
            ))}
          </div>
        </div>

        {tags.length > 0 && (
          <div>
            <p className="eyebrow">Themes</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {tags.map((t) => (
                <FilterChip key={t} active={tag === t} onClick={() => setTag(t === tag ? null : t)}>
                  #{t}
                </FilterChip>
              ))}
            </div>
          </div>
        )}

        <div className="flex items-center justify-between border-t border-sand-200/70 pt-5 text-sm text-ocean-700 dark:border-ocean-800/60 dark:text-sand-200">
          <span>
            {filtered.length} {filtered.length === 1 ? 'story' : 'stories'}
          </span>
          {hasFilters && (
            <button
              onClick={clearAll}
              className="inline-flex items-center gap-1 text-xs uppercase tracking-[0.18em] text-terracotta-600 hover:underline"
            >
              Clear filters <X size={12} />
            </button>
          )}
        </div>
      </div>

      <div className="mt-10 grid gap-12 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((p, i) => (
          <BlogCard key={p.slug} post={p} index={i} />
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="mt-16 rounded-md border border-sand-200/70 bg-cream/60 p-10 text-center text-ocean-700 dark:border-ocean-800/60 dark:bg-ocean-900/40 dark:text-sand-200">
          No stories match that yet. Try fewer filters.
        </div>
      )}
    </div>
  );
}

function FilterChip({
  children,
  active,
  onClick,
}: {
  children: React.ReactNode;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className={cn(
        'rounded-full border px-4 py-1.5 text-xs uppercase tracking-[0.18em] transition-colors',
        active
          ? 'border-terracotta-500 bg-terracotta-500 text-white'
          : 'border-sand-200 bg-transparent text-ocean-800 hover:border-terracotta-400 hover:text-terracotta-600 dark:border-ocean-700 dark:text-sand-200'
      )}
    >
      {children}
    </button>
  );
}
