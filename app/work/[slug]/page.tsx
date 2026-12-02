import { notFound } from 'next/navigation';
import { pageMetadata } from 'src/configs/pageMetadata';
import { caseStudies } from 'src/content/portfolio';
import CaseStudy from 'src/views/portfolio/CaseStudy';

type Props = { params: Promise<{ slug: string }> };

// Only the case studies listed in src/content/portfolio.ts exist; anything else is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return caseStudies.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const p = caseStudies.find((c) => c.slug === slug);
  if (!p) return {};
  return pageMetadata({
    title: `${p.title} — Peter Present`,
    description: p.tagline,
    path: `/work/${p.slug}`,
    image: {
      url: `/og/${p.slug}`,
      width: 1200,
      height: 630,
      alt: `${p.title}: a case study by Peter Present`,
    },
  });
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  const p = caseStudies.find((c) => c.slug === slug);
  if (!p) notFound();
  return <CaseStudy p={p} />;
}
