import type { MetadataRoute } from 'next';
import { LANGS, localPath } from 'src/configs/lang';
import { siteMetadata } from 'src/configs/siteMetadata';
import { caseStudies } from 'src/content/portfolio';

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date(siteMetadata.updated);
  const at = (path: string) => new URL(path, siteMetadata.url).toString();
  /** One entry per language, each naming the others. The home page has no trailing slash, like its canonical. */
  const inEveryLanguage = (path: string, priority: number) => {
    const url = (lang: (typeof LANGS)[number]) => at(localPath(lang, path)).replace(/\/$/, '');
    const languages = Object.fromEntries(LANGS.map((lang) => [lang, url(lang)]));
    return LANGS.map((lang) => ({
      url: url(lang),
      lastModified,
      priority,
      alternates: { languages },
    }));
  };
  return [
    // the home page first: tests rely on it
    ...inEveryLanguage('/', 1),
    ...caseStudies.flatMap((p) => inEveryLanguage(`/work/${p.slug}`, 0.8)),
    { url: at(siteMetadata.legacy.path), lastModified, priority: 0.5 },
  ];
}
