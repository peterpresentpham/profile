// Small building blocks shared by the portfolio pages. Server components only: the portfolio ships no client JS.
import Image from 'next/image';
import Link from 'next/link';
import type { ReactNode } from 'react';
import {
  profile,
  type Code,
  type Image as ImageData,
  type Metric,
  type Section,
} from 'src/content/portfolio';

const isExternal = (href: string) => /^(https?:|mailto:)/.test(href);

/** A link that opens external pages in a new tab and keeps internal ones on next/link. */
export function A({
  href,
  children,
  className,
  arrow = true,
}: {
  href: string;
  children: ReactNode;
  className?: string;
  /** Show the ↗ after an external link; turn off when the caller places it itself. */
  arrow?: boolean;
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
      {newTab && <span className="sr-only"> (opens in a new tab)</span>}
    </a>
  );
}

export function SectionHeading({ id, children }: { id?: string; children: ReactNode }) {
  return (
    <h2 id={id} className="text-pf-muted mb-6 scroll-mt-24 font-mono text-sm tracking-wide">
      <span className="text-pf-accent" aria-hidden="true">
        ##{' '}
      </span>
      {children}
    </h2>
  );
}

export function Tags({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap gap-1.5" aria-label="Technologies">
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

const NAV = [
  { href: '/#work', label: 'Work' },
  { href: '/#writing', label: 'Writing' },
  { href: '/#skills', label: 'Skills' },
  { href: '/#contact', label: 'Contact' },
];

/** Page frame: header, the page's own <main>, footer. The `pf` class lets globals.css restyle the body. */
export function Shell({ children }: { children: ReactNode }) {
  return (
    <div className="pf bg-pf-bg text-pf-text min-h-dvh font-sans antialiased">
      <a
        href="#content"
        className="focus:bg-pf-accent focus:text-pf-bg sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded focus:px-3 focus:py-2"
      >
        Skip to content
      </a>
      <header className="border-pf-line/60 bg-pf-bg/85 sticky top-0 z-40 border-b backdrop-blur">
        <div className="mx-auto flex max-w-3xl items-center justify-between gap-4 px-6 py-4">
          <Link href="/" className="text-pf-text hover:text-pf-accent font-mono text-sm">
            <span className="text-pf-accent">~/</span>peter-present
          </Link>
          <nav aria-label="Main">
            <ul className="text-pf-muted flex gap-4 font-mono text-sm sm:gap-6">
              {NAV.map((n) => (
                <li key={n.href} className={n.label === 'Writing' ? 'hidden sm:block' : undefined}>
                  <Link href={n.href} className="hover:text-pf-text">
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </header>
      <main id="content" className="mx-auto max-w-3xl px-6 pt-16 pb-24">
        {children}
      </main>
      <footer className="border-pf-line/60 border-t">
        <div className="text-pf-muted mx-auto flex max-w-3xl flex-col gap-2 px-6 py-8 font-mono text-xs sm:flex-row sm:justify-between">
          <p>
            © {new Date().getFullYear()} {profile.name}
          </p>
          <p>
            Prefer something playful?{' '}
            <Link href="/legacy" className="text-pf-accent hover:underline">
              Step into the room →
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
        <div key={m.label} className="bg-pf-surface flex flex-col-reverse gap-1 p-4">
          <dt className="text-pf-muted text-xs leading-snug">{m.label}</dt>
          <dd className="text-pf-accent font-mono text-2xl">{m.value}</dd>
        </div>
      ))}
    </dl>
  );
}

/** Steps left to right with arrows; stacks top to bottom on narrow screens. */
export function Flow({ steps }: { steps: NonNullable<Section['flow']> }) {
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

export function CodeBlock({ c }: { c: Code }) {
  return (
    <figure className="border-pf-line overflow-hidden rounded-lg border">
      <figcaption className="border-pf-line bg-pf-surface text-pf-muted flex items-center justify-between gap-4 border-b px-4 py-2 font-mono text-xs">
        <span>{c.caption}</span>
        {c.href && (
          <A href={c.href} className="text-pf-accent shrink-0 hover:underline">
            View source
          </A>
        )}
      </figcaption>
      <pre className="bg-pf-bg text-pf-text/90 overflow-x-auto p-4 font-mono text-xs leading-relaxed sm:text-[13px]">
        <code>{c.code}</code>
      </pre>
    </figure>
  );
}

export function Figure({ img, priority }: { img: ImageData; priority?: boolean }) {
  return (
    <figure>
      <Image
        src={img.src}
        alt={img.alt}
        width={img.width}
        height={img.height}
        priority={priority}
        sizes="(min-width: 768px) 720px, 100vw"
        className="border-pf-line rounded-lg border"
      />
      {img.caption && (
        <figcaption className="text-pf-muted mt-2 font-mono text-xs">{img.caption}</figcaption>
      )}
    </figure>
  );
}
