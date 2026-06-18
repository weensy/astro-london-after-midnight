import type { CollectionEntry } from 'astro:content';

export type BlogEntry = CollectionEntry<'blog'>;

export function getPostSlug(post: BlogEntry): string {
  return post.id.replace(/\/index\.md$/, '').replace(/\.md$/, '');
}

export function sortPosts(posts: BlogEntry[]): BlogEntry[] {
  return [...posts].sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}

export function slugifyTag(tag: string): string {
  return tag
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9가-힣\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-');
}

export function extractExcerpt(body: string, maxLength = 180): string {
  const withoutCode = body.replace(/```[\s\S]*?```/g, ' ');
  const withoutImages = withoutCode.replace(/!\[[^\]]*\]\([^)]*\)/g, ' ');
  const withoutLinks = withoutImages.replace(/\[([^\]]+)\]\([^)]*\)/g, '$1');
  const withoutMarkdown = withoutLinks
    .replace(/^>+/gm, ' ')
    .replace(/[#*_`~>-]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

  if (withoutMarkdown.length <= maxLength) {
    return withoutMarkdown;
  }

  const pruned = withoutMarkdown.slice(0, maxLength + 1).replace(/\s+\S*$/, '').trim();
  return `${pruned || withoutMarkdown.slice(0, maxLength).trim()}…`;
}

export function formatDisplayDate(date: Date): string {
  return date.toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });
}

export function getAllTags(posts: BlogEntry[]): string[] {
  return [...new Set(posts.flatMap((post) => post.data.tags ?? []))].sort((a, b) =>
    a.localeCompare(b),
  );
}
