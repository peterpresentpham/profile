import { notFound } from 'next/navigation';
import { caseStudies } from 'src/content/portfolio';
import CaseStudy from 'src/views/portfolio/CaseStudy';
import { JsonLd } from 'src/views/portfolio/JsonLd';
import { caseStudyJsonLd, caseStudyMetadata, findStudy } from 'src/views/portfolio/seo';

type Props = { params: Promise<{ slug: string }> };

// Only the case studies listed in src/content/portfolio.ts exist; anything else is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return caseStudies.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props) {
  const p = findStudy('vi', (await params).slug);
  return p ? caseStudyMetadata('vi', p) : {};
}

export default async function Page({ params }: Props) {
  const p = findStudy('vi', (await params).slug);
  if (!p) notFound();
  return (
    <>
      <JsonLd data={caseStudyJsonLd('vi', p)} />
      <CaseStudy p={p} lang="vi" />
    </>
  );
}
