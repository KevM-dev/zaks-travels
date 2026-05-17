import Link from 'next/link';
import { Instagram, Twitter, Mail, Compass } from 'lucide-react';

export function Footer() {
  return (
    <footer className="mt-24 border-t border-sand-200/70 bg-cream dark:border-ocean-800/60 dark:bg-ocean-950">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 py-16 md:grid-cols-3 lg:px-8">
        <div>
          <Link href="/" className="flex items-center gap-2">
            <Compass className="h-5 w-5 text-terracotta-600" strokeWidth={1.6} />
            <span className="font-serif text-xl text-ocean-900 dark:text-cream">
              Zak&apos;s Travels
            </span>
          </Link>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-ocean-700 dark:text-sand-200">
            A slow travel journal. Photographs, dispatches, and the quiet between flights.
          </p>
        </div>

        <div>
          <p className="eyebrow">Wander</p>
          <ul className="mt-4 space-y-2 text-sm">
            <li>
              <Link href="/blog" className="text-ocean-800 hover:text-terracotta-600 dark:text-sand-200">
                The Journal
              </Link>
            </li>
            <li>
              <Link href="/about" className="text-ocean-800 hover:text-terracotta-600 dark:text-sand-200">
                About Zak
              </Link>
            </li>
            <li>
              <Link href="/contact" className="text-ocean-800 hover:text-terracotta-600 dark:text-sand-200">
                Send a postcard
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <p className="eyebrow">Elsewhere</p>
          <div className="mt-4 flex items-center gap-4">
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer noopener"
              aria-label="Instagram"
              className="rounded-full border border-sand-200 p-2 text-ocean-800 transition-colors hover:bg-sand-100 hover:text-terracotta-600 dark:border-ocean-700 dark:text-sand-200"
            >
              <Instagram size={16} strokeWidth={1.6} />
            </a>
            <a
              href="https://twitter.com"
              target="_blank"
              rel="noreferrer noopener"
              aria-label="Twitter"
              className="rounded-full border border-sand-200 p-2 text-ocean-800 transition-colors hover:bg-sand-100 hover:text-terracotta-600 dark:border-ocean-700 dark:text-sand-200"
            >
              <Twitter size={16} strokeWidth={1.6} />
            </a>
            <a
              href="mailto:hello@zakstravels.example"
              aria-label="Email"
              className="rounded-full border border-sand-200 p-2 text-ocean-800 transition-colors hover:bg-sand-100 hover:text-terracotta-600 dark:border-ocean-700 dark:text-sand-200"
            >
              <Mail size={16} strokeWidth={1.6} />
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-sand-200/70 dark:border-ocean-800/60">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-5 py-6 text-xs text-ocean-600 dark:text-sand-300 md:flex-row lg:px-8">
          <p>© {new Date().getFullYear()} Zak&apos;s Travels. Wander gently.</p>
          <p>
            Built by{' '}
            <a
              href="https://kevwebdesign.com"
              target="_blank"
              rel="noreferrer noopener"
              className="text-terracotta-600 hover:underline"
            >
              Kevin Labs
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
