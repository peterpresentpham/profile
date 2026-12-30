// Small server components shared by the portfolio pages.
import Image from 'next/image';
import Link from 'next/link';
import type { ReactNode } from 'react';
import { LANGS, localPath, type Lang } from 'src/configs/lang';
import {
  profile,
  type Code,
  type Diagram as DiagramData,
  type Image as ImageData,
  type Metric,
  type Section,
} from 'src/content/portfolio';
import { ui } from 'src/content/ui';

const isExternal = (href: string) => /^(https?:|mailto:)/.test(href);

/** A link that opens external pages in a new tab and keeps internal ones on next/link. */
export function A({
  href,
  children,
  className,
  arrow = true,
  lang = 'en',
}: {
  href: string;
  children: ReactNode;
  className?: string;
  /** Show the ↗ after an external link; turn off when the caller places it itself. */
  arrow?: boolean;
  lang?: Lang;
}) {
  if (!isExternal(href))
    return (
      <Link href={href} className={className}>
        {children}
      </Link>
    );
  const newTab = href.startsWith('http');
  return (
    <a
      href={href}
      className={className}
      {...(newTab ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
    >
      {children}
      {newTab && arrow && <span aria-hidden="true"> ↗</span>}
      {newTab && <span className="sr-only"> {ui(lang).newTab}</span>}
    </a>
  );
}

export function SectionHeading({ id, children }: { id?: string; children: ReactNode }) {
  return (
    <h2 id={id} className="text-pf-text mb-6 scroll-mt-24 font-mono text-lg font-medium sm:text-xl">
      <span className="text-pf-accent" aria-hidden="true">
        ##{' '}
      </span>
      {children}
    </h2>
  );
}

export function Tags({ items, lang = 'en' }: { items: string[]; lang?: Lang }) {
  return (
    <ul className="flex flex-wrap gap-1.5" aria-label={ui(lang).technologies}>
      {items.map((t) => (
        <li
          key={t}
          className="border-pf-line text-pf-muted rounded border px-1.5 py-0.5 font-mono text-xs"
        >
          {t}
        </li>
      ))}
    </ul>
  );
}

const NAV = ['work', 'writing', 'skills', 'contact'] as const;

const LANG_NAMES: Record<Lang, string> = { en: 'English', vi: 'Tiếng Việt' };

/** Links to this page in the other languages. */
function LangSwitch({ lang, path }: { lang: Lang; path: string }) {
  return LANGS.filter((l) => l !== lang).map((l) => (
    <Link
      key={l}
      href={localPath(l, path)}
      hrefLang={l}
      lang={l}
      aria-label={LANG_NAMES[l]}
      title={LANG_NAMES[l]}
      className="text-pf-accent flex min-h-11 items-center font-mono text-sm hover:underline"
    >
      {l.toUpperCase()}
    </Link>
  ));
}

/** Page frame: header, the page's own <main>, footer. The `pf` class lets globals.css restyle the body. */
export function Shell({
  children,
  lang = 'en',
  path = '/',
}: {
  children: ReactNode;
  lang?: Lang;
  /** The page's English address, for the link to the other language. */
  path?: string;
}) {
  const t = ui(lang);
  return (
    // The root layout says lang="en" for the whole site, so a page in another language says so here.
    <div lang={lang} className="pf bg-pf-bg text-pf-text min-h-dvh font-sans antialiased">
      <a
        href="#content"
        className="focus:bg-pf-accent focus:text-pf-bg sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded focus:px-3 focus:py-2"
      >
        {t.skip}
      </a>
      <header className="border-pf-line/60 bg-pf-bg/85 sticky top-0 z-40 border-b backdrop-blur">
        <div className="mx-auto flex max-w-3xl items-center justify-between gap-4 px-6 py-1">
          <Link
            href={localPath(lang, '/')}
            className="text-pf-text hover:text-pf-accent inline-flex min-h-11 min-w-6 items-center font-mono text-sm"
          >
            <span className="text-pf-accent">~/</span>
            <span className="sr-only sm:not-sr-only">peter-present</span>
          </Link>
          <div className="flex gap-3 sm:gap-6">
            <nav aria-label={t.mainNav}>
              <ul className="text-pf-muted flex gap-3 font-mono text-sm sm:gap-6">
                {NAV.map((id) => (
                  <li key={id}>
                    <Link
                      href={localPath(lang, `/#${id}`)}
                      className="hover:text-pf-text flex min-h-11 items-center"
                    >
                      {t.nav[id]}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
            <LangSwitch lang={lang} path={path} />
          </div>
        </div>
      </header>
      <main id="content" className="relative mx-auto max-w-3xl px-6 pt-10 pb-24 sm:pt-12">
        {children}
      </main>
      <footer className="border-pf-line/60 border-t">
        <div className="text-pf-muted mx-auto flex max-w-3xl flex-col gap-2 px-6 py-8 font-mono text-xs sm:flex-row sm:justify-between">
          <p>
            © {new Date().getFullYear()} {profile.name}
          </p>
          <p>
            {t.playful}{' '}
            <Link href="/legacy" className="text-pf-accent hover:underline">
              {t.room}
            </Link>
          </p>
        </div>
      </footer>
    </div>
  );
}

export function Metrics({ items }: { items: Metric[] }) {
  return (
    <dl className="border-pf-line bg-pf-line grid grid-cols-2 gap-px overflow-hidden rounded-lg border sm:grid-cols-4">
      {items.map((m) => (
        <div key={m.label} className="bg-pf-surface flex flex-col-reverse justify-end gap-1 p-4">
          <dt className="text-pf-muted text-xs leading-snug">{m.label}</dt>
          <dd className="text-pf-accent font-mono text-2xl">{m.value}</dd>
        </div>
      ))}
    </dl>
  );
}

/** Steps left to right with arrows; stacks top to bottom on narrow screens. Long flows wrap into a numbered grid. */
export function Flow({ steps }: { steps: NonNullable<Section['flow']> }) {
  if (steps.length > 4)
    return (
      <ol className="grid gap-3 sm:grid-cols-2 md:grid-cols-3">
        {steps.map((s, i) => (
          <li key={s.title} className="border-pf-line bg-pf-surface rounded-lg border p-3">
            <p className="text-pf-accent font-mono text-sm">
              <span className="text-pf-muted">{String(i + 1).padStart(2, '0')} </span>
              {s.title}
              {i < steps.length - 1 && (
                <span className="text-pf-muted" aria-hidden="true">
                  {' '}
                  →
                </span>
              )}
            </p>
            {s.detail && <p className="text-pf-muted mt-1 text-xs leading-snug">{s.detail}</p>}
          </li>
        ))}
      </ol>
    );
  return (
    <ol className="flex flex-col items-stretch gap-2 md:flex-row md:items-stretch">
      {steps.map((s, i) => (
        <li key={s.title} className="flex flex-col items-center gap-2 md:flex-1 md:flex-row">
          <div className="border-pf-line bg-pf-surface w-full flex-1 self-stretch rounded-lg border p-3">
            <p className="text-pf-accent font-mono text-sm">{s.title}</p>
            {s.detail && <p className="text-pf-muted mt-1 text-xs leading-snug">{s.detail}</p>}
          </div>
          {i < steps.length - 1 && (
            <span className="text-pf-muted font-mono" aria-hidden="true">
              <span className="md:hidden">↓</span>
              <span className="hidden md:inline">→</span>
            </span>
          )}
        </li>
      ))}
    </ol>
  );
}

export function CodeBlock({ c, lang = 'en' }: { c: Code; lang?: Lang }) {
  return (
    <figure className="border-pf-line overflow-hidden rounded-lg border">
      <figcaption className="border-pf-line bg-pf-surface text-pf-muted flex items-center justify-between gap-4 border-b px-4 py-2 font-mono text-xs">
        <span className="min-w-0 [overflow-wrap:anywhere] break-words">{c.caption}</span>
        {c.href && (
          <A href={c.href} lang={lang} className="text-pf-accent shrink-0 hover:underline">
            {ui(lang).viewSource}
          </A>
        )}
      </figcaption>
      <pre className="bg-pf-bg text-pf-text/90 overflow-x-auto p-4 font-mono text-xs leading-relaxed sm:text-[13px]">
        <code>{c.code}</code>
      </pre>
    </figure>
  );
}

/** An image that moves when it has an animation and the visitor has not asked for reduced motion. */
export function Picture({
  img,
  priority,
  className,
}: {
  img: ImageData;
  priority?: boolean;
  className?: string;
}) {
  const { animation } = img;
  const still = (
    <Image
      src={img.src}
      alt={img.alt}
      width={img.width}
      height={img.height}
      // `priority` would preload the still even when the animation is the one shown.
      priority={priority && !animation}
      loading={priority && animation ? 'eager' : undefined}
      sizes="(min-width: 768px) 720px, 100vw"
      className={className}
    />
  );
  if (!animation) return still;
  if (animation.src.endsWith('.mp4'))
    return (
      // With reduced motion no source matches, so only the poster shows.
      <video
        autoPlay
        muted
        loop
        playsInline
        disablePictureInPicture
        poster={img.src}
        width={animation.width}
        height={animation.height}
        role="img"
        aria-label={animation.alt ?? img.alt}
        className={className}
      >
        <source
          media="(prefers-reduced-motion: no-preference)"
          src={animation.src}
          type="video/mp4"
        />
      </video>
    );
  return (
    <picture>
      <source
        media="(prefers-reduced-motion: no-preference)"
        srcSet={animation.src}
        width={animation.width}
        height={animation.height}
      />
      {still}
    </picture>
  );
}

export function Figure({ img, priority }: { img: ImageData; priority?: boolean }) {
  return (
    <figure>
      <Picture img={img} priority={priority} className="border-pf-line rounded-lg border" />
      {img.caption && (
        <figcaption className="text-pf-muted mt-2 font-mono text-xs">{img.caption}</figcaption>
      )}
    </figure>
  );
}

type Pt = [number, number];
type Box = DiagramData['nodes'][number];

const centre = (b: Box): Pt => [b.x + b.w / 2, b.y + b.h / 2];

/** Where the ray from the centre of `b` towards `p` leaves the box, pulled back by `gap`. */
function edgePoint(b: Box, p: Pt, gap = 0): Pt {
  const [cx, cy] = centre(b);
  const dx = p[0] - cx;
  const dy = p[1] - cy;
  if (dx === 0 && dy === 0) return [cx, cy];
  const t = Math.min(
    dx ? b.w / 2 / Math.abs(dx) : Infinity,
    dy ? b.h / 2 / Math.abs(dy) : Infinity
  );
  const len = Math.hypot(dx, dy);
  const k = t + gap / len;
  return [cx + dx * k, cy + dy * k];
}

/** Meet a bend point straight on when it lines up with the box, otherwise aim at the centre. */
function attach(b: Box, p: Pt, gap = 0): Pt {
  const [px, py] = p;
  if (px >= b.x && px <= b.x + b.w) return [px, py < b.y + b.h / 2 ? b.y - gap : b.y + b.h + gap];
  if (py >= b.y && py <= b.y + b.h) return [px < b.x + b.w / 2 ? b.x - gap : b.x + b.w + gap, py];
  return edgePoint(b, p, gap);
}

const TONE = {
  accent: { box: 'stroke-pf-accent', label: 'fill-pf-accent', dash: undefined },
  muted: { box: 'stroke-pf-muted/50', label: 'fill-pf-muted', dash: '4 4' },
  default: { box: 'stroke-pf-muted/60', label: 'fill-pf-text', dash: undefined },
};

/** Boxes and arrows from data, as inline SVG. Scrolls sideways on narrow screens instead of shrinking the text. */
export function Diagram({ d, cover }: { d: DiagramData; cover?: boolean }) {
  const byId = new Map(d.nodes.map((n) => [n.id, n]));
  const arrow = `${d.id}-arrow`;

  return (
    <figure>
      <div
        className={
          cover
            ? 'border-pf-line bg-pf-bg/60 border-b'
            : 'border-pf-line bg-pf-surface/40 overflow-x-auto rounded-lg border p-3'
        }
      >
        <svg
          viewBox={`0 0 ${d.width} ${d.height}`}
          role="img"
          aria-label={d.alt}
          className={cover ? 'h-auto w-full font-sans' : 'h-auto w-full min-w-[620px] font-sans'}
        >
          <defs>
            <marker
              id={arrow}
              viewBox="0 0 10 10"
              refX="9"
              refY="5"
              markerWidth="7"
              markerHeight="7"
              orient="auto-start-reverse"
            >
              <path d="M0 0 L10 5 L0 10 z" className="fill-pf-muted" />
            </marker>
          </defs>

          {d.groups?.map((g) => (
            <g key={g.label}>
              <rect
                x={g.x}
                y={g.y}
                width={g.w}
                height={g.h}
                rx={12}
                strokeDasharray="6 5"
                className={`fill-none ${g.tone === 'accent' ? 'stroke-pf-accent/60' : 'stroke-pf-line'}`}
              />
              <text
                x={g.x + 12}
                y={g.y + 18}
                className={`font-mono text-[11px] ${g.tone === 'accent' ? 'fill-pf-accent' : 'fill-pf-muted'}`}
              >
                {g.label}
              </text>
            </g>
          ))}

          {d.edges.map((e) => {
            const a = byId.get(e.from);
            const b = byId.get(e.to);
            if (!a || !b) throw new Error(`Diagram ${d.id}: unknown node in ${e.from} -> ${e.to}`);
            const via = e.via ?? [];
            const pts: Pt[] = [
              via.length
                ? attach(a, via[0], e.both ? 3 : 0)
                : edgePoint(a, centre(b), e.both ? 3 : 0),
              ...via,
              via.length ? attach(b, via[via.length - 1], 3) : edgePoint(b, centre(a), 3),
            ];
            // Label on the middle of the longest straight piece, unless placed by hand.
            let at = e.labelAt;
            if (e.label && !at) {
              let best = 0;
              for (let i = 1; i < pts.length; i++) {
                const len = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
                if (len > best) {
                  best = len;
                  at = [(pts[i][0] + pts[i - 1][0]) / 2, (pts[i][1] + pts[i - 1][1]) / 2];
                }
              }
            }
            const lw = (e.label?.length ?? 0) * 5.6 + 10;
            return (
              <g key={`${e.from}-${e.to}`}>
                <polyline
                  points={pts.map((p) => p.join(',')).join(' ')}
                  fill="none"
                  strokeWidth={1.25}
                  strokeDasharray={e.dashed ? '5 4' : undefined}
                  markerEnd={`url(#${arrow})`}
                  markerStart={e.both ? `url(#${arrow})` : undefined}
                  className="stroke-pf-muted"
                />
                {e.label && at && (
                  <g>
                    <rect
                      x={at[0] - lw / 2}
                      y={at[1] - 9}
                      width={lw}
                      height={18}
                      rx={4}
                      className="fill-pf-bg"
                    />
                    <text
                      x={at[0]}
                      y={at[1] + 3.5}
                      textAnchor="middle"
                      className="fill-pf-muted font-mono text-[10px]"
                    >
                      {e.label}
                    </text>
                  </g>
                )}
              </g>
            );
          })}

          {d.nodes.map((n) => {
            const t = TONE[n.tone ?? 'default'];
            const subs = n.sub ? n.sub.split('\n') : [];
            const top = n.y + n.h / 2 - (subs.length * 14) / 2 + 4.5;
            return (
              <g key={n.id}>
                <rect
                  x={n.x}
                  y={n.y}
                  width={n.w}
                  height={n.h}
                  rx={8}
                  strokeWidth={1.25}
                  strokeDasharray={t.dash}
                  className={`fill-pf-surface ${t.box}`}
                />
                <text
                  x={n.x + n.w / 2}
                  y={top}
                  textAnchor="middle"
                  className={`text-[13px] font-semibold ${t.label}`}
                >
                  {n.label}
                </text>
                {subs.map((line, i) => (
                  <text
                    key={line}
                    x={n.x + n.w / 2}
                    y={top + 15 + i * 14}
                    textAnchor="middle"
                    className="fill-pf-muted text-[11px]"
                  >
                    {line}
                  </text>
                ))}
              </g>
            );
          })}
        </svg>
      </div>
      {!cover && (
        <p className="text-pf-accent mt-2 font-mono text-xs md:hidden" aria-hidden="true">
          ← swipe to see the whole diagram →
        </p>
      )}
      {d.caption && (
        <figcaption className="text-pf-muted mt-2 font-mono text-xs">{d.caption}</figcaption>
      )}
    </figure>
  );
}
