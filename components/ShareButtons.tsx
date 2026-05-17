'use client';

import { useState } from 'react';
import { Link as LinkIcon, Twitter, Check } from 'lucide-react';

interface Props {
  title: string;
  slug: string;
}

export function ShareButtons({ title, slug }: Props) {
  const [copied, setCopied] = useState(false);
  const url = typeof window !== 'undefined' ? `${window.location.origin}/blog/${slug}` : '';

  const tweetUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(title)}&url=${encodeURIComponent(url)}`;

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      /* no-op */
    }
  };

  return (
    <div className="flex flex-wrap items-center gap-3">
      <p className="eyebrow">Share</p>
      <a
        href={tweetUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Share on Twitter / X"
        className="inline-flex items-center gap-2 rounded-full border border-sand-200 bg-cream/60 px-4 py-2 text-xs uppercase tracking-[0.18em] text-ocean-800 transition-colors hover:bg-terracotta-500 hover:text-white dark:border-ocean-700 dark:bg-ocean-900/50 dark:text-sand-200"
      >
        <Twitter size={14} strokeWidth={1.7} /> Twitter / X
      </a>
      <a
        href="https://instagram.com"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Visit Instagram"
        className="inline-flex items-center gap-2 rounded-full border border-sand-200 bg-cream/60 px-4 py-2 text-xs uppercase tracking-[0.18em] text-ocean-800 transition-colors hover:bg-terracotta-500 hover:text-white dark:border-ocean-700 dark:bg-ocean-900/50 dark:text-sand-200"
      >
        Instagram
      </a>
      <button
        onClick={copy}
        aria-label="Copy link"
        className="inline-flex items-center gap-2 rounded-full border border-sand-200 bg-cream/60 px-4 py-2 text-xs uppercase tracking-[0.18em] text-ocean-800 transition-colors hover:bg-terracotta-500 hover:text-white dark:border-ocean-700 dark:bg-ocean-900/50 dark:text-sand-200"
      >
        {copied ? <Check size={14} strokeWidth={1.7} /> : <LinkIcon size={14} strokeWidth={1.7} />}
        {copied ? 'Copied' : 'Copy link'}
      </button>
    </div>
  );
}
