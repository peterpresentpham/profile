import { IMAGES } from 'src/configs/images';
import { siteMetadata } from 'src/configs/siteMetadata';
import { profile, skills } from 'src/content/portfolio';
import Home from 'src/views/portfolio/Home';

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
      '@id': `${siteMetadata.origin}#person`,
      name: profile.name,
      alternateName: 'Peter',
      url: siteMetadata.origin,
      image: new URL(IMAGES.apple, siteMetadata.url).toString(),
      jobTitle: 'Software Engineer',
      knowsAbout: skills.flatMap((s) => s.items),
      sameAs: Object.values(siteMetadata.links),
    },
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
