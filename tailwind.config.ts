import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: 'class',
  content: [
    './app/**/*.{ts,tsx,mdx}',
    './components/**/*.{ts,tsx}',
    './content/**/*.{md,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        ocean: {
          50: '#f0f7fb',
          100: '#dceaf2',
          200: '#bfd6e6',
          300: '#92b9d2',
          400: '#5e94b7',
          500: '#3f779e',
          600: '#326086',
          700: '#2a4f6e',
          800: '#26425c',
          900: '#1e3a5f',
          950: '#0f2238',
        },
        sand: {
          50: '#fdf9f0',
          100: '#faf0d8',
          200: '#f4dfae',
          300: '#ecc97c',
          400: '#e3b04f',
          500: '#d99830',
          600: '#bd7c25',
          700: '#9c6021',
          800: '#7f4d22',
          900: '#693f1f',
        },
        terracotta: {
          50: '#fcf5f1',
          100: '#f8e7dc',
          200: '#f0ccba',
          300: '#e6a98b',
          400: '#d97f5b',
          500: '#c1574a',
          600: '#b94a36',
          700: '#9b3a2c',
          800: '#7f3128',
          900: '#682b25',
        },
        cream: '#faf6ee',
        ink: '#1a1614',
      },
      fontFamily: {
        serif: ['var(--font-playfair)', 'Georgia', 'serif'],
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
      },
      typography: ({ theme }: any) => ({
        DEFAULT: {
          css: {
            '--tw-prose-body': theme('colors.ocean.900'),
            '--tw-prose-headings': theme('colors.ocean.950'),
            '--tw-prose-lead': theme('colors.ocean.800'),
            '--tw-prose-links': theme('colors.terracotta.600'),
            '--tw-prose-bold': theme('colors.ocean.950'),
            '--tw-prose-quotes': theme('colors.ocean.800'),
            '--tw-prose-quote-borders': theme('colors.terracotta.400'),
            '--tw-prose-invert-body': theme('colors.sand.100'),
            '--tw-prose-invert-headings': theme('colors.cream'),
            '--tw-prose-invert-lead': theme('colors.sand.200'),
            '--tw-prose-invert-links': theme('colors.terracotta.300'),
            '--tw-prose-invert-bold': theme('colors.cream'),
            '--tw-prose-invert-quotes': theme('colors.sand.200'),
            '--tw-prose-invert-quote-borders': theme('colors.terracotta.400'),
            fontFamily: theme('fontFamily.sans').join(', '),
            h1: { fontFamily: theme('fontFamily.serif').join(', ') },
            h2: { fontFamily: theme('fontFamily.serif').join(', ') },
            h3: { fontFamily: theme('fontFamily.serif').join(', ') },
            h4: { fontFamily: theme('fontFamily.serif').join(', ') },
          },
        },
      }),
    },
  },
  plugins: [require('@tailwindcss/typography')],
};

export default config;
