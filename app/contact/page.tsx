import type { Metadata } from 'next';
import { ContactForm } from '@/components/ContactForm';
import { Mail, Instagram, Twitter } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Send Zak a message — questions, kind words, or country recommendations.',
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-5xl px-5 pb-24 pt-32 lg:px-8">
      <div className="grid items-start gap-16 md:grid-cols-2">
        <div>
          <p className="eyebrow">Get in touch</p>
          <h1 className="display mt-3 text-5xl text-ocean-950 md:text-6xl dark:text-cream">
            Drop me a line.
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-ocean-700 dark:text-sand-200">
            Whether you want to swap travel notes, ask where to eat in Tokyo, or tell me about a country I
            haven&apos;t been to yet — I&apos;d love to hear from you.
          </p>

          <div className="mt-10 space-y-4">
            <a
              href="mailto:hello@zakstravels.example"
              className="group inline-flex items-center gap-3 text-ocean-800 hover:text-terracotta-600 dark:text-sand-200"
            >
              <span className="rounded-full border border-sand-200 p-2 transition-colors group-hover:border-terracotta-400 dark:border-ocean-700">
                <Mail size={16} strokeWidth={1.7} />
              </span>
              hello@zakstravels.example
            </a>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer noopener"
              className="group inline-flex items-center gap-3 text-ocean-800 hover:text-terracotta-600 dark:text-sand-200"
            >
              <span className="rounded-full border border-sand-200 p-2 transition-colors group-hover:border-terracotta-400 dark:border-ocean-700">
                <Instagram size={16} strokeWidth={1.7} />
              </span>
              @zakstravels
            </a>
            <a
              href="https://twitter.com"
              target="_blank"
              rel="noreferrer noopener"
              className="group inline-flex items-center gap-3 text-ocean-800 hover:text-terracotta-600 dark:text-sand-200"
            >
              <span className="rounded-full border border-sand-200 p-2 transition-colors group-hover:border-terracotta-400 dark:border-ocean-700">
                <Twitter size={16} strokeWidth={1.7} />
              </span>
              @zakstravels
            </a>
          </div>
        </div>

        <ContactForm />
      </div>
    </div>
  );
}
