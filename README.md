# Zak's Travels

A personal travel blog — built with Next.js 14 (App Router), Tailwind CSS, MDX, and Framer Motion. Editorial magazine aesthetic; mobile-first; light + dark mode.

## Quick start

```bash
# 1. install
npm install

# 2. run the dev server
npm run dev

# 3. open
# → http://localhost:3000
```

Build for production:

```bash
npm run build
npm run start
```

## Writing a new post

Posts live in `content/posts/` as `.mdx` files. Filename becomes the URL slug, e.g. `content/posts/peru-machu-picchu.mdx` → `/blog/peru-machu-picchu`.

Each post needs YAML frontmatter at the top:

```mdx
---
title: "A short title in sentence case"
date: "2026-05-17"            # YYYY-MM-DD
location: "Cusco"               # city / region
country: "Peru"                 # country name
tags: ["mountains", "food"]    # any short slugs
coverImage: "https://images.unsplash.com/photo-..."
excerpt: "One sentence that makes someone want to read on."
gallery:                        # optional — extra photos at end of post
  - "https://images.unsplash.com/photo-..."
  - "https://images.unsplash.com/photo-..."
---

Write the body in plain markdown. Headings, **bold**, _italics_, > blockquotes, lists, links — all
work normally. You can also embed React components, e.g. `<Gallery images={[...]} />`.
```

That's it. Save the file, reload the dev server, and the post appears in the listing, filters, and on the homepage. The reading-time estimate is calculated automatically.

### Country flags on badges

Country emoji flags are mapped in `components/DestinationBadges.tsx`. To add a new one, append to the `COUNTRY_FLAGS` object — e.g. `Peru: '🇵🇪'`. A globe is used as a fallback.

## File structure

```
zaks-travels/
├── app/                       # Next.js App Router pages
│   ├── layout.tsx             # Root layout (fonts, theme, nav, footer)
│   ├── page.tsx               # Homepage
│   ├── globals.css            # Tailwind + custom CSS
│   ├── not-found.tsx          # 404
│   ├── blog/
│   │   ├── page.tsx           # Blog listing (with search + filters)
│   │   └── [slug]/page.tsx    # Individual post page
│   ├── about/page.tsx
│   └── contact/page.tsx
├── components/                # All reusable React components
│   ├── Navbar.tsx
│   ├── Footer.tsx
│   ├── ThemeProvider.tsx
│   ├── ThemeToggle.tsx        # Light / dark switch
│   ├── BlogCard.tsx
│   ├── BlogFilter.tsx         # Search + destination + tag filtering
│   ├── ReadingProgress.tsx    # Top progress bar on post pages
│   ├── ShareButtons.tsx       # Twitter, Instagram, copy link
│   ├── DestinationBadges.tsx
│   ├── Gallery.tsx            # Lightbox photo gallery (for MDX)
│   ├── Reveal.tsx             # Scroll-in animation wrapper
│   └── ContactForm.tsx
├── content/
│   └── posts/                 # Drop new .mdx files here
├── lib/
│   ├── posts.ts               # Reads + parses MDX frontmatter
│   └── utils.ts
├── public/images/             # Local images, if you want to ship any
├── tailwind.config.ts         # Custom palette: ocean / sand / terracotta
├── next.config.mjs            # Allows images.unsplash.com remote images
└── package.json
```

## Design notes

- **Fonts**: Playfair Display (serif, headings) + Inter (sans, body), both via `next/font`.
- **Palette**: deep ocean blues, warm sand, terracotta accents — see `tailwind.config.ts`.
- **Dark mode**: handled by `next-themes`, toggled in the navbar. Class-based.
- **Animations**: Framer Motion for scroll reveals, image zooms, hover lifts.
- **Date format**: UK English (DD Month YYYY) — see `lib/utils.ts`.

## Contact form

The contact form (`components/ContactForm.tsx`) validates client-side and currently simulates a successful send (no backend wired up). To hook it up:

- **Easiest**: change `onSubmit` to `POST` to a [Formspree](https://formspree.io) endpoint.
- **Serverful**: add `app/api/contact/route.ts` and `POST` there.
- **Email**: drop in [Resend](https://resend.com) or [Nodemailer] from that route.

## Deploying

This is a standard Next.js 14 app, so the easiest path is **Vercel**:

```bash
npx vercel
```

It also runs anywhere that supports Node 18+: Netlify, Railway, Fly.io, your own server with `npm run build && npm run start`.

For a fully static deploy (GitHub Pages, Cloudflare Pages), add `output: 'export'` to `next.config.mjs` and run `npm run build` — but note that this disables some server features (you'd swap the contact form for a third-party form service).

## Tech stack

- Next.js 14 (App Router) · React 18 · TypeScript
- Tailwind CSS + `@tailwindcss/typography`
- MDX via `next-mdx-remote` + `gray-matter`
- Framer Motion · Lucide icons · next-themes

---

Built by [Kevin Labs](https://kevwebdesign.com).
