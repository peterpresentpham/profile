import { ImageResponse } from 'next/og';
import { notFound } from 'next/navigation';
import { caseStudies, profile } from 'src/content/portfolio';

// Social images for the portfolio: /og/home and /og/<case study>. Drawn once at build time.
export const dynamic = 'force-static';
export const dynamicParams = false;

export function generateStaticParams() {
  return [{ slug: 'home' }, ...caseStudies.map((p) => ({ slug: p.slug }))];
}

const C = {
  bg: '#0b0c0f',
  line: '#262a32',
  text: '#e7e9ee',
  muted: '#9aa1ad',
  accent: '#6ee7b7',
};

function card(eyebrow: string, title: string, sub: string, tags: string[]) {
  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        background: C.bg,
        color: C.text,
        padding: '64px 72px',
        borderTop: `8px solid ${C.accent}`,
      }}
    >
      <div style={{ display: 'flex', fontSize: 28, color: C.muted }}>
        <span style={{ color: C.accent }}>~/</span>peter-present
        <span style={{ marginLeft: 24, color: C.accent }}>{eyebrow}</span>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column' }}>
        <div style={{ fontSize: 68, fontWeight: 700, lineHeight: 1.1, letterSpacing: -1 }}>
          {title}
        </div>
        <div style={{ marginTop: 24, fontSize: 30, lineHeight: 1.35, color: C.muted }}>{sub}</div>
      </div>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
        {tags.slice(0, 6).map((t) => (
          <div
            key={t}
            style={{
              display: 'flex',
              border: `2px solid ${C.line}`,
              borderRadius: 8,
              padding: '6px 14px',
              fontSize: 22,
              color: C.muted,
            }}
          >
            {t}
          </div>
        ))}
      </div>
    </div>
  );
}

export async function GET(_req: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const size = { width: 1200, height: 630 };
  if (slug === 'home')
    return new ImageResponse(
      card('# portfolio', profile.name, profile.role, [
        'TypeScript',
        'PostgreSQL',
        'Graph algorithms',
        'zk-SNARKs',
        'Procedural generation',
      ]),
      size
    );
  const p = caseStudies.find((c) => c.slug === slug);
  if (!p) notFound();
  return new ImageResponse(card('# case study', p.ogTitle ?? p.title, p.tagline, p.stack), size);
}
