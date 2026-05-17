'use client';

import { useState, type FormEvent } from 'react';
import { Send, Check } from 'lucide-react';
import { motion } from 'framer-motion';

interface FormState {
  name: string;
  email: string;
  message: string;
}

export function ContactForm() {
  const [data, setData] = useState<FormState>({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState<Partial<FormState>>({});
  const [submitting, setSubmitting] = useState(false);
  const [sent, setSent] = useState(false);

  const validate = () => {
    const e: Partial<FormState> = {};
    if (!data.name.trim()) e.name = 'A name, please.';
    if (!data.email.trim()) e.email = 'An email so I can reply.';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) e.email = 'That email looks off.';
    if (!data.message.trim()) e.message = 'Tell me something.';
    else if (data.message.trim().length < 8) e.message = 'A few more words?';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const onSubmit = async (ev: FormEvent) => {
    ev.preventDefault();
    if (!validate()) return;
    setSubmitting(true);
    // No backend wired up — simulate a successful send.
    // To enable real submissions, point this at Formspree, Resend, or a Next.js route handler.
    await new Promise((r) => setTimeout(r, 700));
    setSubmitting(false);
    setSent(true);
  };

  if (sent) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-sm border border-terracotta-300 bg-terracotta-50 p-10 text-center dark:border-terracotta-700 dark:bg-terracotta-900/30"
      >
        <div className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-full bg-terracotta-500 text-white">
          <Check size={20} />
        </div>
        <h2 className="display mt-5 text-3xl text-ocean-950 dark:text-cream">Message sent.</h2>
        <p className="mt-3 text-ocean-700 dark:text-sand-200">
          I read everything that lands in my inbox. I&apos;ll reply when I&apos;m next near WiFi.
        </p>
      </motion.div>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      className="space-y-6 rounded-sm border border-sand-200/70 bg-cream/40 p-8 dark:border-ocean-800/60 dark:bg-ocean-900/40"
    >
      <Field
        id="name"
        label="Your name"
        value={data.name}
        onChange={(v) => setData((d) => ({ ...d, name: v }))}
        error={errors.name}
        autoComplete="name"
      />
      <Field
        id="email"
        type="email"
        label="Your email"
        value={data.email}
        onChange={(v) => setData((d) => ({ ...d, email: v }))}
        error={errors.email}
        autoComplete="email"
      />
      <div>
        <label htmlFor="message" className="eyebrow block">
          Your message
        </label>
        <textarea
          id="message"
          rows={6}
          value={data.message}
          onChange={(e) => setData((d) => ({ ...d, message: e.target.value }))}
          className="mt-2 w-full resize-none rounded-sm border border-sand-200 bg-white/70 px-4 py-3 text-sm text-ocean-900 placeholder:text-ocean-500/70 focus:border-terracotta-400 focus:outline-none focus:ring-2 focus:ring-terracotta-200 dark:border-ocean-700 dark:bg-ocean-950/40 dark:text-cream"
          placeholder="Where should I go next?"
        />
        {errors.message && <p className="mt-2 text-xs text-terracotta-600">{errors.message}</p>}
      </div>
      <button
        type="submit"
        disabled={submitting}
        className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-terracotta-500 px-6 py-3 text-sm uppercase tracking-[0.18em] text-white transition-colors hover:bg-terracotta-600 disabled:opacity-60"
      >
        {submitting ? 'Sending…' : 'Send message'}
        <Send size={14} />
      </button>
    </form>
  );
}

interface FieldProps {
  id: string;
  label: string;
  value: string;
  onChange: (v: string) => void;
  type?: string;
  error?: string;
  autoComplete?: string;
}

function Field({ id, label, value, onChange, type = 'text', error, autoComplete }: FieldProps) {
  return (
    <div>
      <label htmlFor={id} className="eyebrow block">
        {label}
      </label>
      <input
        id={id}
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        autoComplete={autoComplete}
        className="mt-2 w-full rounded-sm border border-sand-200 bg-white/70 px-4 py-3 text-sm text-ocean-900 placeholder:text-ocean-500/70 focus:border-terracotta-400 focus:outline-none focus:ring-2 focus:ring-terracotta-200 dark:border-ocean-700 dark:bg-ocean-950/40 dark:text-cream"
      />
      {error && <p className="mt-2 text-xs text-terracotta-600">{error}</p>}
    </div>
  );
}
