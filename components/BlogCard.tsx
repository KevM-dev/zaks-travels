'use client';

import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { MapPin, Clock } from 'lucide-react';
import { formatDate } from '@/lib/utils';
import type { Post } from '@/lib/posts';

interface Props {
  post: Pick<
    Post,
    'slug' | 'title' | 'date' | 'location' | 'country' | 'tags' | 'coverImage' | 'excerpt' | 'readingMinutes'
  >;
  featured?: boolean;
  index?: number;
}

export function BlogCard({ post, featured = false, index = 0 }: Props) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6, delay: Math.min(index * 0.08, 0.4), ease: [0.22, 1, 0.36, 1] }}
      className={`group ${featured ? 'md:col-span-2' : ''}`}
    >
      <Link href={`/blog/${post.slug}`} className="block lift">
        <div
          className={`relative overflow-hidden rounded-sm ${
            featured ? 'aspect-[16/9]' : 'aspect-[4/5]'
          } bg-sand-100 dark:bg-ocean-900`}
        >
          {post.coverImage && (
            <Image
              src={post.coverImage}
              alt={post.title}
              fill
              sizes={featured ? '(max-width: 768px) 100vw, 66vw' : '(max-width: 768px) 100vw, 33vw'}
              className="object-cover transition-transform duration-[1500ms] group-hover:scale-105"
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-ocean-950/50 via-transparent to-transparent" />
          <div className="absolute left-4 top-4">
            <span className="rounded-full bg-cream/95 px-3 py-1 text-[10px] uppercase tracking-[0.18em] text-ocean-900 backdrop-blur">
              {post.country}
            </span>
          </div>
        </div>

        <div className="mt-5">
          <div className="flex items-center gap-3 text-xs uppercase tracking-[0.18em] text-ocean-600 dark:text-sand-300">
            <span>{formatDate(post.date)}</span>
            <span className="text-terracotta-500">·</span>
            <span className="inline-flex items-center gap-1">
              <MapPin size={12} strokeWidth={1.7} /> {post.location}
            </span>
            <span className="text-terracotta-500">·</span>
            <span className="inline-flex items-center gap-1">
              <Clock size={12} strokeWidth={1.7} /> {post.readingMinutes} min
            </span>
          </div>
          <h3
            className={`mt-2 font-serif tracking-tight text-ocean-950 transition-colors group-hover:text-terracotta-600 dark:text-cream ${
              featured ? 'text-3xl md:text-4xl' : 'text-xl md:text-2xl'
            }`}
          >
            {post.title}
          </h3>
          <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-ocean-700 dark:text-sand-200">
            {post.excerpt}
          </p>
          {post.tags.length > 0 && (
            <div className="mt-3 flex flex-wrap gap-2">
              {post.tags.slice(0, 3).map((t) => (
                <span
                  key={t}
                  className="text-[10px] uppercase tracking-[0.18em] text-terracotta-600 dark:text-terracotta-400"
                >
                  #{t}
                </span>
              ))}
            </div>
          )}
        </div>
      </Link>
    </motion.article>
  );
}
