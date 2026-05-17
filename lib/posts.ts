import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import readingTime from 'reading-time';

export interface PostFrontmatter {
  title: string;
  date: string;
  location: string;
  country: string;
  tags: string[];
  coverImage: string;
  excerpt: string;
  gallery?: string[];
}

export interface Post extends PostFrontmatter {
  slug: string;
  content: string;
  readingMinutes: number;
}

const POSTS_DIR = path.join(process.cwd(), 'content', 'posts');

export function getAllPostSlugs(): string[] {
  if (!fs.existsSync(POSTS_DIR)) return [];
  return fs
    .readdirSync(POSTS_DIR)
    .filter((f) => f.endsWith('.mdx') || f.endsWith('.md'))
    .map((f) => f.replace(/\.mdx?$/, ''));
}

export function getPostBySlug(slug: string): Post | null {
  const mdxPath = path.join(POSTS_DIR, `${slug}.mdx`);
  const mdPath = path.join(POSTS_DIR, `${slug}.md`);
  const fullPath = fs.existsSync(mdxPath) ? mdxPath : mdPath;
  if (!fs.existsSync(fullPath)) return null;

  const fileContents = fs.readFileSync(fullPath, 'utf8');
  const { data, content } = matter(fileContents);
  const stats = readingTime(content);

  return {
    slug,
    content,
    readingMinutes: Math.max(1, Math.round(stats.minutes)),
    title: data.title ?? 'Untitled',
    date: data.date ?? new Date().toISOString(),
    location: data.location ?? '',
    country: data.country ?? '',
    tags: Array.isArray(data.tags) ? data.tags : [],
    coverImage: data.coverImage ?? '',
    excerpt: data.excerpt ?? '',
    gallery: Array.isArray(data.gallery) ? data.gallery : [],
  };
}

export function getAllPosts(): Post[] {
  return getAllPostSlugs()
    .map((slug) => getPostBySlug(slug))
    .filter((p): p is Post => p !== null)
    .sort((a, b) => (a.date < b.date ? 1 : -1));
}

export function getAdjacentPosts(slug: string): { prev: Post | null; next: Post | null } {
  const posts = getAllPosts();
  const idx = posts.findIndex((p) => p.slug === slug);
  if (idx === -1) return { prev: null, next: null };
  return {
    prev: idx < posts.length - 1 ? posts[idx + 1] : null,
    next: idx > 0 ? posts[idx - 1] : null,
  };
}

export function getAllCountries(): { country: string; count: number }[] {
  const posts = getAllPosts();
  const map = new Map<string, number>();
  for (const p of posts) {
    if (!p.country) continue;
    map.set(p.country, (map.get(p.country) ?? 0) + 1);
  }
  return Array.from(map.entries())
    .map(([country, count]) => ({ country, count }))
    .sort((a, b) => a.country.localeCompare(b.country));
}

export function getAllTags(): string[] {
  const tags = new Set<string>();
  for (const p of getAllPosts()) {
    for (const t of p.tags) tags.add(t);
  }
  return Array.from(tags).sort();
}
