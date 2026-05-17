import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { getAllCountries, getAllPosts } from '@/lib/posts';
import { DestinationBadges } from '@/components/DestinationBadges';
import { Reveal } from '@/components/Reveal';

export const metadata: Metadata = {
  title: 'About Zak',
  description: 'A few words about the human behind the journal.',
};

const PORTRAIT =
  'https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=900&q=80&auto=format&fit=crop';

export default function AboutPage() {
  const countries = getAllCountries();
  const posts = getAllPosts();

  return (
    <div className="mx-auto max-w-5xl px-5 pb-24 pt-32 lg:px-8">
      <div className="grid items-start gap-12 md:grid-cols-5">
        <Reveal className="md:col-span-2">
          <div className="relative aspect-[4/5] overflow-hidden rounded-sm">
            <Image
              src={PORTRAIT}
              alt="Zak"
              fill
              sizes="(max-width: 768px) 100vw, 40vw"
              className="object-cover"
            />
          </div>
        </Reveal>

        <Reveal delay={0.1} className="md:col-span-3">
          <p className="eyebrow">About the wanderer</p>
          <h1 className="display mt-3 text-5xl text-ocean-950 md:text-6xl dark:text-cream">
            Hello, I&apos;m Zak.
          </h1>
          <div className="mt-6 space-y-5 text-lg leading-relaxed text-ocean-800 dark:text-sand-200">
            <p>
              I grew up somewhere small and made a deal with myself, age 18, that I&apos;d spend the rest of
              my life trying to feel slightly out of place. So far, so good.
            </p>
            <p>
              I travel slowly. I&apos;d rather spend a week in one neighbourhood than tick off seven cities.
              I think the best stories live behind the second door — past the obvious viewpoint, in the
              market at 6am, in the bus station no one writes about.
            </p>
            <p>
              This journal is a quiet place to keep those stories. No affiliate links, no top-ten lists,
              no clickbait. Just postcards from places I&apos;ve loved.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-3 gap-6 border-y border-sand-200/70 py-8 dark:border-ocean-800/60">
            <Stat label="Countries" value={countries.length.toString()} />
            <Stat label="Stories" value={posts.length.toString()} />
            <Stat label="Notebooks filled" value="14" />
          </div>
        </Reveal>
      </div>

      <section className="mt-24">
        <Reveal>
          <p className="eyebrow">Travel philosophy</p>
          <h2 className="display mt-3 text-4xl text-ocean-950 md:text-5xl dark:text-cream">
            How I move.
          </h2>
        </Reveal>
        <div className="mt-10 grid gap-10 md:grid-cols-3">
          <Reveal delay={0.1}>
            <h3 className="font-serif text-2xl text-ocean-950 dark:text-cream">Slow over fast.</h3>
            <p className="mt-3 text-ocean-700 dark:text-sand-200">
              The bus over the flight, the side street over the boulevard, the long lunch over the rushed
              dinner. The good stuff is usually one wrong turn away.
            </p>
          </Reveal>
          <Reveal delay={0.2}>
            <h3 className="font-serif text-2xl text-ocean-950 dark:text-cream">Eat where they eat.</h3>
            <p className="mt-3 text-ocean-700 dark:text-sand-200">
              The plastic stool always wins. If grandmas are queuing, I&apos;m queuing. Bonus points if
              there&apos;s no menu and no English.
            </p>
          </Reveal>
          <Reveal delay={0.3}>
            <h3 className="font-serif text-2xl text-ocean-950 dark:text-cream">Leave it better.</h3>
            <p className="mt-3 text-ocean-700 dark:text-sand-200">
              Tread lightly, tip well, learn ten words. The privilege of crossing borders comes with the
              responsibility of being a decent guest.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="mt-24 rounded-sm bg-ocean-900 p-10 text-cream dark:bg-ocean-950 md:p-14">
        <p className="eyebrow text-terracotta-300">Where I&apos;ve been</p>
        <h2 className="display mt-3 text-3xl md:text-4xl">
          {countries.length} {countries.length === 1 ? 'country' : 'countries'} so far.
        </h2>
        <p className="mt-3 max-w-xl text-sand-100/90">
          Each one earned a small piece of who I am. Here&apos;s the running list.
        </p>
        <div className="mt-8">
          <DestinationBadges destinations={countries} />
        </div>
      </section>

      <section className="mt-24 text-center">
        <p className="eyebrow">Say hello</p>
        <h2 className="display mt-3 text-4xl text-ocean-950 md:text-5xl dark:text-cream">
          Got a question, a tip, or a country I should visit next?
        </h2>
        <Link
          href="/contact"
          className="mt-8 inline-flex items-center gap-2 rounded-full bg-terracotta-500 px-6 py-3 text-sm uppercase tracking-[0.18em] text-white transition-colors hover:bg-terracotta-600"
        >
          Send a postcard <ArrowRight size={14} />
        </Link>
      </section>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="font-serif text-5xl text-terracotta-600 dark:text-terracotta-400">{value}</p>
      <p className="mt-1 text-xs uppercase tracking-[0.18em] text-ocean-700 dark:text-sand-200">{label}</p>
    </div>
  );
}
