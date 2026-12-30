import { notFound } from 'next/navigation';
import { caseStudies } from 'src/content/portfolio';
import { llmsCaseStudy } from 'src/views/portfolio/llms';

export const dynamic = 'force-static';
export const dynamicParams = false;

export function generateStaticParams() {
  return caseStudies.map((p) => ({ slug: p.slug }));
}

export async function GET(_req: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = caseStudies.find((c) => c.slug === slug);
  if (!p) notFound();
  return new Response(llmsCaseStudy(p), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
