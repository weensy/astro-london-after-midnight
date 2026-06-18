import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://gatsby-lam.weensy.co',
  integrations: [mdx(), sitemap()],
  markdown: {
    syntaxHighlight: 'shiki',
  },
});
