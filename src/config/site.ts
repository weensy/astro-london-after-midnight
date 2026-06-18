export const SITE = {
  title: 'London After Midnight',
  shortName: 'LAM',
  description:
    'A bold, minimal theme for Gatsby, focused on clean typography & beautiful imagery',
  url: 'https://gatsby-lam.weensy.co',
  prefix: '/',
  author: 'weensykim',
  twitter: '',
  repo: 'https://github.com/weensy/astro-london-after-midnight',
  sourceRepo: 'https://github.com/weensy/gatsby-london-after-midnight',
  nav: [
    { href: '/about', label: 'About' },
    { href: '/elements', label: 'Elements' },
    { href: '/tags', label: 'Tags' },
  ],
  socials: [
    { href: 'https://www.facebook.com', label: 'Facebook' },
    { href: 'https://twitter.com', label: 'Twitter' },
    { href: '/rss.xml', label: 'RSS' },
    { href: 'https://github.com/weensy/astro-london-after-midnight', label: 'GitHub' },
  ],
} as const;
