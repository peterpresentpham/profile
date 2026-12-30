import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { ImageResponse } from 'next/og';
import { notFound } from 'next/navigation';
import { siteMetadata } from 'src/configs/siteMetadata';
import { LANGS, type Lang } from 'src/configs/lang';
import { portfolio } from 'src/content/localize';
import { caseStudies, type Project } from 'src/content/portfolio';
import { ui } from 'src/content/ui';
import { ogName } from 'src/views/portfolio/seo';
import { accentOf, PAGE as C } from 'src/views/portfolio/theme';

// Social images for the portfolio: /og/home and /og/<case study>, and /og/vi-… for Vietnamese. Drawn once at build time.
export const dynamic = 'force-static';
export const dynamicParams = false;

const asset = (name: string) => readFile(join(process.cwd(), 'assets/og', name));
// Pictures are palette PNGs: the result is a lossless PNG, and some chat apps skip previews over about 600 KB.
const png = async (name: string) =>
  `data:image/png;base64,${(await asset(name)).toString('base64')}`;

export function generateStaticParams() {
  return LANGS.flatMap((lang) =>
    ['home', ...caseStudies.map((p) => p.slug)].map((name) => ({ slug: ogName(lang, name) }))
  );
}

/** The home page: who and what on the left, two of the projects on the right. Must still read at 300px wide. */
function homeCard(profile: ReturnType<typeof portfolio>['profile'], pictures: string[]) {
  const [job, focus] = profile.role.split(': ');
  return (
    <div style={{ width: '100%', height: '100%', display: 'flex', background: C.bg }}>
      <div
        style={{
          width: 652,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '56px 24px 52px 60px',
          borderLeft: `12px solid ${C.accent}`,
          color: C.text,
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ fontSize: 104, fontWeight: 700, lineHeight: 1.12, letterSpacing: -3 }}>
            {profile.name}
          </div>
          <div style={{ marginTop: 28, fontSize: 46, fontWeight: 700, color: C.accent }}>{job}</div>
          <div style={{ marginTop: 10, fontSize: 34, lineHeight: 1.3, color: C.muted }}>
            {focus[0].toUpperCase() + focus.slice(1)}
          </div>
        </div>
        <div style={{ fontSize: 30, color: C.muted }}>{new URL(siteMetadata.url).host}</div>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginLeft: 8 }}>
        {pictures.map((src) => (
          <img key={src} src={src} width={540} height={311} />
        ))}
      </div>
    </div>
  );
}

function card(eyebrow: string, title: string, sub: string, tags: string[], accent = C.accent) {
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
        borderTop: `8px solid ${accent}`,
      }}
    >
      <div style={{ display: 'flex', fontSize: 28, color: C.muted }}>
        <span style={{ color: accent }}>~/</span>peter-present
        <span style={{ marginLeft: 24, color: accent }}>{eyebrow}</span>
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
  const lang: Lang = slug.startsWith('vi-') ? 'vi' : 'en';
  const { profile, caseStudies: studies } = portfolio(lang);
  const [medium, bold] = await Promise.all([asset('Inter-Medium.ttf'), asset('Inter-Bold.ttf')]);
  const options = {
    width: 1200,
    height: 630,
    fonts: [
      { name: 'Inter', data: medium, weight: 500 as const },
      { name: 'Inter', data: bold, weight: 700 as const },
    ],
  };
  if (slug === ogName(lang, 'home'))
    return new ImageResponse(
      homeCard(profile, await Promise.all([png('cloud-bay.png'), png('fantasy-world.png')])),
      options
    );
  const p: Project | undefined = studies.find((c) => ogName(lang, c.slug) === slug);
  if (!p) notFound();
  return new ImageResponse(
    card(`# ${ui(lang).caseStudy.toLowerCase()}`, p.title, p.tagline, p.stack, accentOf(p.slug)),
    options
  );
}
