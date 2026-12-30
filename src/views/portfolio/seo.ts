// Metadata and structured data (schema.org) of the portfolio pages, in each language.
import { IMAGES } from 'src/configs/images';
import { localPath, type Lang } from 'src/configs/lang';
import { pageMetadata } from 'src/configs/pageMetadata';
import { siteMetadata } from 'src/configs/siteMetadata';
import { portfolio } from 'src/content/localize';
import { projects as english } from 'src/content/portfolio';
import { ui } from 'src/content/ui';

type Study = ReturnType<typeof portfolio>['caseStudies'][number];

const personId = `${siteMetadata.origin}#person`;
const absolute = (path: string) => new URL(path, siteMetadata.url).toString();
/** Address of a page as the canonical tag writes it: the home page without a trailing slash. */
const address = (lang: Lang, path: string) => absolute(localPath(lang, path)).replace(/\/$/, '');
/** Social images: /og/home, /og/vi-home, /og/<slug>, /og/vi-<slug>. */
export const ogName = (lang: Lang, name: string) => (lang === 'en' ? name : `${lang}-${name}`);

export const findStudy = (lang: Lang, slug: string) =>
  portfolio(lang).caseStudies.find((p) => p.slug === slug);

export function homeMetadata(lang: Lang) {
  const t = ui(lang);
  const image = siteMetadata.portfolioImage;
  return pageMetadata({
    title: t.title,
    description: t.description,
    path: '/',
    lang,
    image: { ...image, url: image.url.replace('home', ogName(lang, 'home')), alt: t.imageAlt },
    markdown: '/llms.txt',
  });
}

export function caseStudyMetadata(lang: Lang, p: Study) {
  return pageMetadata({
    title: `${p.title} — Peter Present`,
    description: p.tagline,
    path: `/work/${p.slug}`,
    lang,
    image: {
      url: `/og/${ogName(lang, p.slug)}`,
      width: 1200,
      height: 630,
      alt: `${p.title}: ${ui(lang).caseStudyBy}`,
    },
    markdown: `/work/${p.slug}/llms.txt`,
  });
}

export function homeJsonLd(lang: Lang) {
  const { profile, projects, skills } = portfolio(lang);
  const home = address(lang, '/');
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': `${siteMetadata.origin}#website`,
        url: siteMetadata.origin,
        name: siteMetadata.siteName,
        description: ui(lang).description,
        inLanguage: ['en', 'vi'],
      },
      {
        '@type': 'ProfilePage',
        '@id': `${home}#profile`,
        url: home,
        inLanguage: lang,
        dateModified: siteMetadata.updated,
        mainEntity: { '@id': personId },
      },
      {
        '@type': 'Person',
        '@id': personId,
        name: profile.name,
        alternateName: ['Pham Hong Phuc', 'Peter Present', 'Peter'],
        description: profile.role,
        url: siteMetadata.origin,
        image: absolute(IMAGES.apple),
        jobTitle: 'Software Engineer',
        knowsAbout: skills.flatMap((s) => s.items),
        sameAs: Object.values(siteMetadata.links),
      },
      ...projects.map((p, i) => ({
        '@type': 'CreativeWork',
        name: p.title,
        description: p.tagline,
        url: p.caseStudy ? address(lang, `/work/${p.slug}`) : p.links[0]?.href,
        keywords: p.stack.join(', '),
        // only solo work is claimed as authored; team work is a contribution
        [english[i].role.startsWith('Solo') ? 'author' : 'contributor']: { '@id': personId },
      })),
    ],
  };
}

export function caseStudyJsonLd(lang: Lang, p: Study) {
  const url = address(lang, `/work/${p.slug}`);
  const { profile } = portfolio(lang);
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'TechArticle',
        '@id': `${url}#article`,
        url,
        mainEntityOfPage: url,
        headline: p.title,
        description: p.tagline,
        abstract: p.caseStudy.summary,
        image: absolute(`/og/${ogName(lang, p.slug)}`),
        keywords: p.stack.join(', '),
        inLanguage: lang,
        dateModified: siteMetadata.updated,
        // the write-up is always mine, even when the project is team work
        author: {
          '@type': 'Person',
          '@id': personId,
          name: profile.name,
          url: siteMetadata.origin,
        },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Portfolio', item: address(lang, '/') },
          { '@type': 'ListItem', position: 2, name: p.title, item: url },
        ],
      },
    ],
  };
}
