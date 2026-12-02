import type { MetadataRoute } from 'next';
import { siteMetadata } from 'src/configs/siteMetadata';
import { caseStudies } from 'src/content/portfolio';

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date(siteMetadata.updated);
  const at = (path: string) => new URL(path, siteMetadata.url).toString();
  // the home page first: tests rely on it
  return [
    { url: siteMetadata.origin, lastModified, priority: 1 },
    ...caseStudies.map((p) => ({ url: at(`/work/${p.slug}`), lastModified, priority: 0.8 })),
    { url: at(siteMetadata.legacy.path), lastModified, priority: 0.5 },
  ];
}
