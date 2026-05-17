import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, MapPin } from 'lucide-react';
import { getAllPosts, getAllCountries } from '@/lib/posts';
import { BlogCard } from '@/components/BlogCard';
import { DestinationBadges } from '@/components/DestinationBadges';
import { Reveal } from '@/components/Reveal';

const HERO_IMAGE =
  'https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=1920&q=80&auto=format&fit=crop';

const ABOUT_IMAGE =
  'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=900&q=80&auto=format&fit=crop';

export default function HomePage() {
  const posts = getAllPosts();
  const featured = posts[0];
  const rest = posts.slice(1, 4);
  const countries = getAllCountries();

  return (
    <>
      {/* Hero */}
      <section className="relative -mt-[72px] h-[100svh] min-h-[640px] w-full overflow-hidden">
        <Image
          src={HERO_IMAGE}
          alt="Sweeping coastline at golden hour"
          fill
          priority
          sizes="100vw"
          className="object-cover slow-zoom"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ocean-950/40 via-ocean-950/20 to-ocean-950/80" />
        <div className="absolute inset-0 flex items-end">
          <div className="mx-auto w-full max-w-6xl px-5 pb-20 lg:px-8">
            <Reveal>
              <p className="eyebrow text-sand-200">A travel journal · est. 2026</p>
            </Reveal>
            <Reveal delay={0.1}>
              <h1 className="display mt-4 max-w-4xl text-5xl text-cream md:text-7xl lg:text-8xl">
                Slow stories from the road,
                <span className="italic text-sand-200"> told quietly.</span>
              </h1>
            </Reveal>
            <Reveal delay={0.2}>
              <p className="mt-6 max-w-xl text-base leading-relaxed text-sand-100/90 md:text-lg">
                Postcards, photographs and field notes from Zak — a wanderer who&apos;d rather miss a train
                than rush a meal.
              </p>
            </Reveal>
            <Reveal delay={0.3}>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  href="/blog"
                  className="group inline-flex items-center gap-2 rounded-full bg-terracotta-500 px-6 py-3 text-sm uppercase tracking-[0.18em] text-white transition-colors hover:bg-terracotta-600"
                >
                  Read the journal
                  <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
                </Link>
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 rounded-full border border-cream/60 px-6 py-3 text-sm uppercase tracking-[0.18em] text-cream transition-colors hover:bg-cream hover:text-ocean-950"
                >
                  About Zak
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Latest stories */}
      <section className="mx-auto max-w-6xl px-5 py-24 lg:px-8">
        <div className="flex items-end justify-between gap-6 border-b border-sand-200/70 pb-6 dark:border-ocean-800/60">
          <div>
            <p className="eyebrow">The journal</p>
            <h2 className="display mt-2 text-4xl text-ocean-950 md:text-5xl dark:text-cream">
              Latest dispatches
            </h2>
          </div>
          <Link
            href="/blog"
            className="hidden text-sm uppercase tracking-[0.18em] text-terracotta-600 hover:underline md:inline-flex md:items-center md:gap-1"
          >
            All stories <ArrowRight size={14} />
          </Link>
        </div>

        {featured ? (
          <div className="mt-12 grid gap-12 md:grid-cols-3">
            <BlogCard post={featured} featured index={0} />
            <div className="grid gap-12">
              {rest.slice(0, 2).map((p, i) => (
                <BlogCard key={p.slug} post={p} index={i + 1} />
              ))}
            </div>
          </div>
        ) : (
          <p className="mt-12 text-ocean-700 dark:text-sand-200">
            No posts yet. Drop an .mdx file in <code>content/posts</code> to get started.
          </p>
        )}

        {rest.length > 2 && (
          <div className="mt-12 grid gap-12 sm:grid-cols-2 lg:grid-cols-3">
            {rest.slice(2).map((p, i) => (
              <BlogCard key={p.slug} post={p} index={i + 3} />
            ))}
          </div>
        )}

        <div className="mt-10 text-center md:hidden">
          <Link
            href="/blog"
            className="inline-flex items-center gap-1 text-sm uppercase tracking-[0.18em] text-terracotta-600 hover:underline"
          >
            All stories <ArrowRight size={14} />
          </Link>
        </div>
      </section>

      {/* Destinations */}
      <section className="relative overflow-hidden bg-ocean-900 py-24 text-cream dark:bg-ocean-950">
        <div className="absolute inset-0 opacity-20">
          <Image
            src="https://images.unsplash.com/photo-1530789253388-582c481c54b0?w=1600&q=80&auto=format&fit=crop"
            alt=""
            fill
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-ocean-950/70" />
        </div>
        <div className="relative mx-auto max-w-6xl px-5 lg:px-8">
          <Reveal>
            <p className="eyebrow text-terracotta-300">Stamps in the passport</p>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="display mt-3 text-4xl md:text-5xl">
              {countries.length} {countries.length === 1 ? 'country' : 'countries'},{' '}
              <span className="italic text-sand-200">and counting.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="mt-5 max-w-2xl text-sand-100/90">
              Not a sprint, not a checklist. Just places that quietly changed the way I see the rest of
              the world.
            </p>
          </Reveal>
          <div className="mt-10">
            <DestinationBadges destinations={countries} />
          </div>
        </div>
      </section>

      {/* About blurb */}
      <section className="mx-auto max-w-6xl px-5 py-24 lg:px-8">
        <div className="grid items-center gap-12 md:grid-cols-2">
          <Reveal>
            <div className="relative aspect-[4/5] overflow-hidden rounded-sm">
              <Image
                src={ABOUT_IMAGE}
                alt="Zak, somewhere on the road"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
              />
              <div className="absolute bottom-4 left-4 rounded-full bg-cream/95 px-3 py-1 text-[10px] uppercase tracking-[0.18em] text-ocean-900 backdrop-blur">
                <MapPin size={12} className="inline -mt-0.5 mr-1" strokeWidth={1.7} />
                Somewhere between flights
              </div>
            </div>
          </Reveal>
          <Reveal delay={0.15}>
            <div>
              <p className="eyebrow">About</p>
              <h2 className="display mt-3 text-4xl text-ocean-950 md:text-5xl dark:text-cream">
                I&apos;m Zak. I write what I see, slowly.
              </h2>
              <p className="mt-6 leading-relaxed text-ocean-800 dark:text-sand-200">
                I&apos;ve been carrying a notebook through markets, mountain passes and overnight trains for
                the better part of a decade. This is where I keep the bits worth keeping — the stranger who
                bought me coffee in Cartagena, the silence of an Icelandic glacier at 5am, the saffron light
                of Marrakech at dusk.
              </p>
              <p className="mt-4 leading-relaxed text-ocean-800 dark:text-sand-200">
                If something here makes you book a flight, that&apos;s the whole point.
              </p>
              <Link
                href="/about"
                className="mt-8 inline-flex items-center gap-2 text-sm uppercase tracking-[0.18em] text-terracotta-600 hover:underline"
              >
                Read my story <ArrowRight size={14} />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
