import Link from 'next/link';
import { caseStudies, type Section } from 'src/content/portfolio';
import { A, CodeBlock, Diagram, Figure, Flow, Metrics, SectionHeading, Shell, Tags } from './parts';
import { accentStyle } from './theme';

type Study = (typeof caseStudies)[number];

const anchor = (heading: string) =>
  heading
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

/** Sits in the empty margin beside the text, so only on screens wide enough to have one. */
function Contents({ headings }: { headings: string[] }) {
  return (
    <nav
      aria-label="On this page"
      className="absolute top-12 bottom-24 left-full ml-6 hidden w-48 xl:block"
    >
      <div className="sticky top-24">
        <p className="text-pf-muted mb-2 font-mono text-xs">On this page</p>
        <ul className="border-pf-line border-l">
          {headings.map((h) => (
            <li key={h}>
              <a
                href={`#${anchor(h)}`}
                className="text-pf-muted hover:text-pf-accent hover:border-pf-accent -ml-px block border-l border-transparent py-1.5 pl-3 text-xs leading-snug"
              >
                {h}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}

function Block({ s }: { s: Section }) {
  return (
    <section className="mb-14">
      <SectionHeading id={anchor(s.heading)}>{s.heading}</SectionHeading>
      <div className="space-y-5 leading-relaxed">
        {s.body?.map((t) => (
          <p key={t}>{t}</p>
        ))}
        {s.diagram && <Diagram d={s.diagram} />}
        {s.flow && <Flow steps={s.flow} />}
        {s.points && (
          <ul className="space-y-3">
            {s.points.map((t) => (
              <li key={t} className="flex gap-3">
                <span className="text-pf-accent mt-0.5 font-mono" aria-hidden="true">
                  ›
                </span>
                <span>{t}</span>
              </li>
            ))}
          </ul>
        )}
        {s.pre && (
          <pre className="border-pf-line bg-pf-surface text-pf-muted overflow-x-auto rounded-lg border p-4 font-mono text-xs leading-relaxed sm:text-sm">
            {s.pre}
          </pre>
        )}
        {s.code && <CodeBlock c={s.code} />}
        {s.image && <Figure img={s.image} />}
      </div>
    </section>
  );
}

export default function CaseStudy({ p }: { p: Study }) {
  const { caseStudy: cs } = p;
  const i = caseStudies.findIndex((c) => c.slug === p.slug);
  const next = caseStudies[(i + 1) % caseStudies.length];

  return (
    <Shell>
      <div style={accentStyle(p.slug)}>
        <Contents
          headings={[...cs.sections.map((s) => s.heading), 'Trade-offs', cs.status.heading]}
        />
        <p className="mb-7 font-mono text-sm">
          <Link
            href="/#work"
            className="text-pf-muted hover:text-pf-accent inline-flex min-h-11 items-center"
          >
            ← All work
          </Link>
        </p>

        <header className="mb-14">
          <p className="text-pf-accent mb-3 font-mono text-sm">Case study</p>
          <h1 className="text-pf-text text-3xl font-bold tracking-tight sm:text-4xl">{p.title}</h1>
          <p className="text-pf-muted mt-4 text-lg">{p.tagline}</p>

          <dl className="border-pf-line mt-8 grid gap-x-8 gap-y-4 border-y py-6 text-sm sm:grid-cols-[6rem_1fr]">
            <dt className="text-pf-muted font-mono">Role</dt>
            <dd>{p.role}</dd>
            {p.year && (
              <>
                <dt className="text-pf-muted font-mono">Year</dt>
                <dd>{p.year}</dd>
              </>
            )}
            <dt className="text-pf-muted font-mono">Stack</dt>
            <dd>
              <Tags items={p.stack} />
            </dd>
            {p.links.length > 0 && (
              <>
                <dt className="text-pf-muted font-mono">Links</dt>
                <dd className="flex flex-wrap gap-x-5 gap-y-1 font-mono">
                  {p.links.map((l) => (
                    <A key={l.href} href={l.href} className="text-pf-accent hover:underline">
                      {l.label}
                    </A>
                  ))}
                </dd>
              </>
            )}
          </dl>
        </header>

        {p.image && (
          <div className="mb-14">
            <Figure img={p.image} priority />
          </div>
        )}

        <p className="mb-10 text-lg leading-relaxed">{cs.summary}</p>

        <div className="mb-16">
          <Metrics items={cs.metrics} />
        </div>

        {cs.sections.map((s) => (
          <Block key={s.heading} s={s} />
        ))}

        <section className="mb-14">
          <SectionHeading id={anchor('Trade-offs')}>Trade-offs</SectionHeading>
          <div className="space-y-6">
            {cs.tradeOffs.map((t) => (
              <article
                key={t.decision}
                className="border-pf-line bg-pf-surface rounded-lg border p-5"
              >
                <h3 className="text-pf-text font-semibold">{t.decision}</h3>
                <p className="text-pf-muted mt-2">{t.why}</p>
                <dl className="mt-4 grid gap-3 text-sm sm:grid-cols-2">
                  <div className="border-pf-accent/30 rounded border p-3">
                    <dt className="text-pf-accent font-mono text-xs">Gain</dt>
                    <dd className="mt-1">{t.gain}</dd>
                  </div>
                  <div className="border-pf-warn/30 rounded border p-3">
                    <dt className="text-pf-warn font-mono text-xs">Cost</dt>
                    <dd className="mt-1">{t.cost}</dd>
                  </div>
                </dl>
              </article>
            ))}
          </div>
        </section>

        <Block s={cs.status} />

        {next.slug !== p.slug && (
          <nav aria-label="Next case study" className="border-pf-line border-t pt-8">
            <Link href={`/work/${next.slug}`} className="group block">
              <span className="text-pf-muted font-mono text-sm">Next case study →</span>
              <span className="group-hover:text-pf-accent mt-1 block text-lg font-semibold">
                {next.title}
              </span>
            </Link>
          </nav>
        )}
      </div>
    </Shell>
  );
}
