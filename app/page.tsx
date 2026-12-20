import { IMAGES } from 'src/configs/images';
import { siteMetadata } from 'src/configs/siteMetadata';
import { profile, projects, skills } from 'src/content/portfolio';
import Home from 'src/views/portfolio/Home';

const personId = `${siteMetadata.origin}#person`;

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      '@id': `${siteMetadata.origin}#website`,
      url: siteMetadata.origin,
      name: siteMetadata.siteName,
      description: siteMetadata.description,
      inLanguage: 'en',
    },
    {
      '@type': 'Person',
      '@id': personId,
      name: profile.name,
      alternateName: 'Peter',
      url: siteMetadata.origin,
      image: new URL(IMAGES.apple, siteMetadata.url).toString(),
      jobTitle: 'Software Engineer',
      knowsAbout: skills.flatMap((s) => s.items),
      sameAs: Object.values(siteMetadata.links),
    },
    ...projects.map((p) => {
      const url = p.caseStudy ? `/work/${p.slug}` : p.links[0]?.href;
      return {
        '@type': 'CreativeWork',
        name: p.title,
        description: p.tagline,
        url: url && new URL(url, siteMetadata.url).toString(),
        keywords: p.stack.join(', '),
        // only solo work is claimed as authored; team work is a contribution
        [p.role.startsWith('Solo') ? 'author' : 'contributor']: { '@id': personId },
      };
    }),
  ],
};

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }}
      />
      <Home />
    </>
  );
}
