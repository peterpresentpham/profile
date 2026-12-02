import type { Metadata } from 'next';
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
}: {
  title: string;
  description: string;
  path: string;
  image?: { url: string; width: number; height: number; alt: string };
}): Metadata {
  const url = new URL(path, siteMetadata.url).toString();
  const { siteName, twitterHandle } = siteMetadata;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: 'website',
      url,
      siteName,
      title,
      description,
      locale: 'en_US',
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
