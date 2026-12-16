import { IMAGES } from './images';

export const siteMetadata = {
  title: 'Peter Present — Software Engineer',
  description:
    'Peter Present is a full-stack software engineer. Case studies: a sourced knowledge graph of history on Postgres, private wallet recovery with zero-knowledge proofs, procedural worlds.',
  url: 'https://peter-present.xyz/',
  // the same address without the trailing slash, which is how Next.js writes the canonical and og:url tags
  origin: 'https://peter-present.xyz',
  siteName: 'Peter Present',
  // bump when the content changes in a way worth telling crawlers about (used as the sitemap's lastModified)
  updated: '2026-12-02',
  twitterHandle: '@PhamHon08928762',
  keywords: [
    'software engineer',
    'full stack',
    'TypeScript',
    'PostgreSQL',
    'knowledge graph',
    'ERC-4337',
    'zero-knowledge',
    'procedural generation',
  ],
  icons: {
    icon: [
      { url: IMAGES.ico, sizes: '16x16 32x32 48x48' },
      { url: IMAGES.icon, sizes: 'any', type: 'image/svg+xml' },
    ],
    apple: IMAGES.apple,
  },
  // social image of the portfolio pages, drawn by app/og/[slug]/route.tsx; \`image\` below stays the room's
  portfolioImage: {
    url: '/og/home',
    width: 1200,
    height: 630,
    alt: 'Peter Present, software engineer: selected work and case studies',
  },
  image: {
    url: IMAGES.og,
    width: 1200,
    height: 630,
    alt: 'A cosy room with a window onto today’s world',
  },
  // the previous site, an interactive room, kept at its own path
  legacy: {
    path: '/legacy',
    title: 'Peter Present — The Room',
    description:
      'A cosy interactive room that follows your clock: the lamp comes on when it gets dark, the window shows a world that changes every day, and each object opens a project.',
  },
  links: {
    github: 'https://github.com/peterpresentpham',
    linkedin: 'https://www.linkedin.com/in/peter-present/',
  },
  gtmId: process.env.NEXT_PUBLIC_GTM_ID ?? 'GTM-W6VHX4S7',
};
