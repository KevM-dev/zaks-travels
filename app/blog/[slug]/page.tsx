import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, Calendar, Clock, MapPin } from 'lucide-react';
import { MDXRemote } from 'next-mdx-remote/rsc';
import remarkGfm from 'remark-gfm';
import rehypeSlug from 'rehype-slug';
import { getAllPostSlugs, getPostBySlug, getAdjacentPosts } from '@/lib/posts';
import { formatDate } from '@/lib/utils';
import { ReadingProgress } from '@/components/ReadingProgress';
import { ShareButtons } from '@/components/ShareButtons';
import { Gallery } from '@/components/Gallery';

interface Params {
  params: { slug: string };
}

export function generateStaticParams() {
  return getAllPostSlugs().map((slug) => ({ slug }));
}

export function generateMetadata({ params }: Params): Metadata {
  const post = getPostBySlug(params.slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      images: post.coverImage ? [post.coverImage] : undefined,
      type: 'article',
    },
  };
}

const mdxComponents = {
  Gallery,
  img: (props: any) => (
    // eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text
    <img {...props} className="my-8 w-full rounded-sm" loading="lazy" />
  ),
  h2: (props: any) => (
    <h2 {...props} className="font-serif text-3xl tracking-tight text-ocean-950 dark:text-cream mt-12 mb-4" />
  ),
  h3: (props: any) => (
    <h3 {...props} className="font-serif text-2xl tracking-tight text-ocean-950 dark:text-cream mt-10 mb-3" />
  ),
  blockquote: (props: any) => (
    <blockquote
      {...props}
      className="my-8 border-l-2 border-terracotta-400 pl-6 font-serif text-xl italic text-ocean-800 dark:text-sand-200"
    />
  ),
};

export default function PostPage({ params }: Params) {
  const post = getPostBySlug(params.slug);
  if (!post) notFound();

  const { prev, next } = getAdjacentPosts(params.slug);

  return (
    <article>
      <ReadingProgress />

      {/* Hero */}
      <section className="relative -mt-[72px] h-[88svh] min-h-[560px] w-full overflow-hidden">
        {post.coverImage && (
          <Image
            src={post.coverImage}
            alt={post.title}
            fill
            priority
            sizes="100vw"
            className="object-cover slow-zoom"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-b from-ocean-950/40 via-ocean-950/20 to-ocean-950/85" />
        <div className="absolute inset-0 flex items-end">
          <div className="mx-auto w-full max-w-4xl px-5 pb-16 lg:px-8">
            <div className="flex flex-wrap items-center gap-3 text-xs uppercase tracking-[0.18em] text-sand-200">
              <span className="rounded-full bg-cream/95 px-3 py-1 text-ocean-900">{post.country}</span>
              <span className="inline-flex items-center gap-1">
                <Calendar size={12} strokeWidth={1.7} /> {formatDate(post.date)}
              </span>
              <span className="inline-flex items-center gap-1">
                <MapPin size={12} strokeWidth={1.7} /> {post.location}
              </span>
              <span className="inline-flex items-center gap-1">
                <Clock size={12} strokeWidth={1.7} /> {post.readingMinutes} min read
              </span>
            </div>
            <h1 className="display mt-5 max-w-4xl text-4xl text-cream md:text-6xl lg:text-7xl">
              {post.title}
            </h1>
            <p className="mt-5 max-w-2xl text-base text-sand-100/90 md:text-lg">{post.excerpt}</p>
          </div>
        </div>
      </section>

      {/* Body */}
      <div className="mx-auto max-w-3xl px-5 py-16 lg:px-8">
        <div className="prose prose-editorial prose-lg dark:prose-invert max-w-none">
          <MDXRemote
            source={post.content}
            components={mdxComponents}
            options={{
              mdxOptions: {
                remarkPlugins: [remarkGfm],
                rehypePlugins: [rehypeSlug],
              },
            }}
          />
        </div>

        {post.gallery && post.gallery.length > 0 && (
          <div className="mt-14">
            <p className="eyebrow">Photographs</p>
            <h3 className="display mt-2 text-3xl text-ocean-950 dark:text-cream">From the field</h3>
            <Gallery images={post.gallery} alt={post.title} />
          </div>
        )}

        <div className="mt-14 border-t border-sand-200/70 pt-8 dark:border-ocean-800/60">
          <ShareButtons title={post.title} slug={post.slug} />
        </div>

        {post.tags.length > 0 && (
          <div className="mt-8 flex flex-wrap gap-2">
            {post.tags.map((t) => (
              <span
                key={t}
                className="rounded-full border border-sand-200 px-3 py-1 text-[10px] uppercase tracking-[0.18em] text-ocean-800 dark:border-ocean-700 dark:text-sand-200"
              >
                #{t}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Prev / Next */}
      <nav className="mx-auto max-w-6xl border-t border-sand-200/70 px-5 py-16 dark:border-ocean-800/60 lg:px-8">
        <div className="grid gap-8 md:grid-cols-2">
          {prev ? (
            <Link href={`/blog/${prev.slug}`} className="group block">
              <p className="eyebrow inline-flex items-center gap-2">
                <ArrowLeft size={12} /> Previous
              </p>
              <p className="mt-2 font-serif text-2xl text-ocean-950 group-hover:text-terracotta-600 dark:text-cream">
                {prev.title}
              </p>
              <p className="mt-1 text-sm text-ocean-600 dark:text-sand-300">{prev.country}</p>
            </Link>
          ) : (
            <div />
          )}
          {next ? (
            <Link href={`/blog/${next.slug}`} className="group block text-right md:text-right">
              <p className="eyebrow inline-flex items-center gap-2 justify-end">
                Next <ArrowRight size={12} />
              </p>
              <p className="mt-2 font-serif text-2xl text-ocean-950 group-hover:text-terracotta-600 dark:text-cream">
                {next.title}
              </p>
              <p className="mt-1 text-sm text-ocean-600 dark:text-sand-300">{next.country}</p>
            </Link>
          ) : (
            <div />
          )}
        </div>
      </nav>
    </article>
  );
}
