import { getCollection } from 'astro:content';
import rss from '@astrojs/rss';
import { marked } from 'marked';
import { SITE } from '../config/site';
import { extractExcerpt, getPostSlug, sortPosts } from '../utils/content';

export async function GET(context) {
  const posts = sortPosts(await getCollection('blog'));
  const items = await Promise.all(
    posts.map(async (post) => {
      const html = marked.parse(post.body);
      return {
        title: post.data.title,
        description: post.data.description || extractExcerpt(post.body),
        pubDate: post.data.date,
        link: `/${getPostSlug(post)}/`,
        content: typeof html === 'string' ? html : await html,
      };
    }),
  );

  return rss({
    title: `${SITE.title} RSS Feed`,
    description: SITE.description,
    site: context.site,
    items,
    customData: `<language>en</language>`,
  });
}
