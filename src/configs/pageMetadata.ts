import type { Metadata } from 'next';
import { LANGS, localPath, type Lang } from './lang';
import { siteMetadata } from './siteMetadata';

/**
 * Metadata for a page below the root. Next.js replaces (not merges) `openGraph` and `twitter` from the layout,
 * so each page needs the full objects, with its own URL and canonical.
 */
export function pageMetadata({
  title,
  description,
  path,
  image = siteMetadata.portfolioImage,
  markdown,
  lang,
}: {
  title: string;
  description: string;
  path: string;
  image?: { url: string; width: number; height: number; alt: string };
  /** Path of the same page as Markdown, advertised to AI agents. */
  markdown?: string;
  /** For pages that exist in every language: `path` is the English one, the others are linked with hreflang. */
  lang?: Lang;
}): Metadata {
  const address = (l: Lang) => new URL(localPath(l, path), siteMetadata.url).toString();
  const url = address(lang ?? 'en');
  const { siteName, twitterHandle } = siteMetadata;
  return {
    title,
    description,
    alternates: {
      canonical: url,
      types: markdown ? { 'text/markdown': markdown } : undefined,
      languages: lang && {
        ...Object.fromEntries(LANGS.map((l) => [l, address(l)])),
        'x-default': address('en'),
      },
    },
    openGraph: {
      type: 'website',
      url,
      siteName,
      title,
      description,
      locale: lang === 'vi' ? 'vi_VN' : 'en_US',
      images: [image],
    },
    twitter: {
      card: 'summary_large_image',
      site: twitterHandle,
      creator: twitterHandle,
      title,
      description,
      images: [image],
    },
  };
}
