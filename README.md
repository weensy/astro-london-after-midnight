# Astro London After Midnight

An Astro migration of `gatsby-london-after-midnight`, preserving the original dark, image-centric theme while replacing Gatsby-specific routing and GraphQL with Astro content collections and file-based pages.

## Commands

```sh
npm install
npm run dev
npm run build
npm run preview
```

## Project structure

- `src/content/blog/` — blog posts migrated from the Gatsby source repo
- `src/content/assets/` — shared image assets used by pages
- `src/styles/css/` — theme CSS ported from the Gatsby theme
- `src/pages/` — Astro routes for home, posts, tags, RSS, and static pages
- `src/layouts/` / `src/components/` — Astro-native layout and UI components
