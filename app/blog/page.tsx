import type { Metadata } from 'next';
import { getAllPosts, getAllCountries, getAllTags } from '@/lib/posts';
import { BlogFilter } from '@/components/BlogFilter';

export const metadata: Metadata = {
  title: 'The Journal',
  description: 'All travel stories, dispatches and photographs from Zak.',
};

export default function BlogIndexPage() {
  const posts = getAllPosts();
  const countries = getAllCountries().map((c) => c.country);
  const tags = getAllTags();

  return (
    <div className="mx-auto max-w-6xl px-5 pb-24 pt-32 lg:px-8">
      <header className="mb-14 max-w-3xl">
        <p className="eyebrow">The Journal</p>
        <h1 className="display mt-3 text-5xl text-ocean-950 md:text-6xl dark:text-cream">
          Every dispatch, in one place.
        </h1>
        <p className="mt-5 text-lg leading-relaxed text-ocean-700 dark:text-sand-200">
          Filter by destination or theme. Search for a city, a flavour, a feeling. Whatever you&apos;re
          looking for, it&apos;s probably here.
        </p>
      </header>

      <BlogFilter posts={posts} countries={countries} tags={tags} />
    </div>
  );
}
