import Link from 'next/link';
import { Compass } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-2xl flex-col items-center px-5 pb-24 pt-40 text-center">
      <Compass className="h-10 w-10 text-terracotta-500" strokeWidth={1.4} />
      <p className="eyebrow mt-6">404</p>
      <h1 className="display mt-3 text-5xl text-ocean-950 dark:text-cream">
        This road leads nowhere.
      </h1>
      <p className="mt-4 text-ocean-700 dark:text-sand-200">
        The page you&apos;re looking for isn&apos;t on the map. Probably for the best.
      </p>
      <Link
        href="/"
        className="mt-8 inline-flex items-center gap-2 rounded-full bg-terracotta-500 px-6 py-3 text-sm uppercase tracking-[0.18em] text-white hover:bg-terracotta-600"
      >
        Back to the start
      </Link>
    </div>
  );
}
