'use client';

import { motion } from 'framer-motion';
import { MapPin } from 'lucide-react';

interface Props {
  destinations: { country: string; count: number }[];
}

const COUNTRY_FLAGS: Record<string, string> = {
  Japan: '🇯🇵',
  Morocco: '🇲🇦',
  Iceland: '🇮🇸',
  Colombia: '🇨🇴',
  France: '🇫🇷',
  Italy: '🇮🇹',
  Greece: '🇬🇷',
  Thailand: '🇹🇭',
  Vietnam: '🇻🇳',
  Mexico: '🇲🇽',
  Peru: '🇵🇪',
  India: '🇮🇳',
  Portugal: '🇵🇹',
  Spain: '🇪🇸',
  Norway: '🇳🇴',
};

export function DestinationBadges({ destinations }: Props) {
  return (
    <div className="flex flex-wrap gap-3">
      {destinations.map((d, i) => (
        <motion.div
          key={d.country}
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: i * 0.06 }}
          whileHover={{ y: -3 }}
          className="group inline-flex items-center gap-2 rounded-full border border-sand-200 bg-cream/60 px-4 py-2 text-sm text-ocean-900 backdrop-blur transition-colors hover:border-terracotta-400 dark:border-ocean-700 dark:bg-ocean-900/50 dark:text-cream"
        >
          <span className="text-lg leading-none">{COUNTRY_FLAGS[d.country] ?? '🌍'}</span>
          <span className="font-medium">{d.country}</span>
          <span className="rounded-full bg-terracotta-50 px-2 py-0.5 text-[10px] uppercase tracking-[0.18em] text-terracotta-700 dark:bg-terracotta-900/40 dark:text-terracotta-300">
            {d.count}
          </span>
        </motion.div>
      ))}
      {destinations.length === 0 && (
        <p className="inline-flex items-center gap-2 text-sm text-ocean-700 dark:text-sand-200">
          <MapPin size={14} /> First stamp coming soon…
        </p>
      )}
    </div>
  );
}
