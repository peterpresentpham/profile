import Link from 'next/link';
import { otherWork, profile, projects, skills, writing, type Project } from 'src/content/portfolio';
import styles from './ProjectCard.module.css';
import ProjectCardList from './ProjectCardList';
import { accentStyle } from './theme';
import { A, Diagram, Picture, SectionHeading, Shell, Tags } from './parts';

const contactLinks = [
  { label: 'Email', href: `mailto:${profile.email}` },
  { label: 'GitHub', href: profile.links.github },
  { label: 'LinkedIn', href: profile.links.linkedin },
];

// Featured projects first, full width; the rest follow two to a row.
const ordered = [...projects.filter((p) => p.featured), ...projects.filter((p) => !p.featured)];

function ProjectCard({ p, n }: { p: Project; n: number }) {
  const caseStudy = p.caseStudy ? `/work/${p.slug}` : null;
  return (
    <article
      style={accentStyle(p.slug)}
      className={`group border-pf-line border-t-pf-accent bg-pf-surface hover:border-pf-accent/50 focus-within:border-pf-accent/50 relative flex min-w-0 flex-col overflow-hidden rounded-lg border border-t-[3px] motion-safe:transition-colors ${p.featured ? 'sm:col-span-2' : ''} ${styles.frame}`}
    >
      {!p.image && p.cover && <Diagram d={p.cover} cover />}
      {p.image && (
        <Picture
          img={p.image}
          className="border-pf-line aspect-[16/7] w-full border-b object-cover object-top"
        />
      )}
      <div className={`flex grow flex-col ${p.featured ? 'p-6' : 'p-5'}`}>
        <div className="text-pf-muted mb-3 flex items-baseline justify-between gap-4 font-mono text-xs">
          <span>{String(n).padStart(2, '0')}</span>
          {p.year && <span>{p.year}</span>}
        </div>
        <h3 className="text-pf-text text-lg font-semibold">
          {caseStudy ? (
            <Link
              href={caseStudy}
              className="group-hover:text-pf-accent focus-visible:text-pf-accent after:absolute after:inset-0 motion-safe:transition-colors"
            >
              {p.title}
            </Link>
          ) : (
            p.title
          )}
        </h3>
        <p className="text-pf-muted mt-2">{p.tagline}</p>
        <p className="text-pf-muted mt-2 font-mono text-xs">{p.role}</p>
        <ul className="mt-4 space-y-1.5 text-sm">
          {p.highlights.map((h) => (
            <li key={h} className="flex gap-2">
              <span className="text-pf-accent" aria-hidden="true">
                ›
              </span>
              <span>{h}</span>
            </li>
          ))}
        </ul>
        <div className="mt-auto pt-5">
          <Tags items={p.stack} />
        </div>
        {(caseStudy || p.links.length > 0) && (
          <p className="mt-5 flex flex-wrap gap-x-5 gap-y-6 font-mono text-sm">
            {caseStudy && (
              <Link
                href={caseStudy}
                className="group/study text-pf-accent relative z-10 -my-3 py-3 hover:underline focus-visible:underline"
              >
                Read the case study{' '}
                <span className="inline-block motion-safe:transition-transform motion-safe:group-hover/study:translate-x-0.5 motion-safe:group-focus-visible/study:translate-x-0.5">
                  →
                </span>
              </Link>
            )}
            {p.links.map((l) => (
              <A
                key={l.href}
                href={l.href}
                className="text-pf-muted hover:text-pf-text relative z-10 -my-3 py-3"
              >
                {l.label}
              </A>
            ))}
          </p>
        )}
      </div>
    </article>
  );
}

function LinkRows({ rows }: { rows: { label: string; href: string; note: string }[] }) {
  return (
    <ul className="divide-pf-line border-pf-line divide-y border-y">
      {rows.map((r) => (
        <li key={r.href}>
          <A
            href={r.href}
            arrow={false}
            className="hover:text-pf-accent flex flex-col gap-0.5 py-3 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6"
          >
            <span>
              {r.label}
              {r.href.startsWith('http') && <span aria-hidden="true"> ↗</span>}
            </span>
            <span className="text-pf-muted font-mono text-xs">{r.note}</span>
          </A>
        </li>
      ))}
    </ul>
  );
}

export default function Home() {
  return (
    <Shell>
      <section aria-labelledby="intro" className="mb-16">
        <p className="text-pf-accent mb-4 font-mono text-sm">Hi, my name is</p>
        <h1 id="intro" className="text-pf-text text-4xl font-bold tracking-tight sm:text-5xl">
          {profile.name}
        </h1>
        <p className="text-pf-muted mt-3 font-mono text-sm">
          but you can call me <span className="text-pf-accent">{profile.nickname}</span>
        </p>
        <p className="text-pf-muted mt-3 text-lg sm:text-xl">{profile.role}</p>
        <div className="mt-8 max-w-2xl space-y-4 leading-relaxed">
          {profile.intro.map((t) => (
            <p key={t}>{t}</p>
          ))}
        </div>
        <p className="text-pf-muted mt-6 flex items-center gap-2 font-mono text-sm">
          <span className="bg-pf-accent relative size-2 shrink-0 rounded-full" aria-hidden="true">
            <span className="bg-pf-accent absolute inset-0 rounded-full opacity-0 motion-safe:animate-[ping_650ms_ease-out_1_forwards] motion-safe:opacity-50" />
          </span>
          {profile.status}
        </p>
        <p className="mt-8 flex flex-wrap gap-3 font-mono text-sm">
          {contactLinks.map((l, i) => (
            <A
              key={l.href}
              href={l.href}
              className={
                i === 0
                  ? 'border-pf-accent bg-pf-accent text-pf-bg hover:bg-pf-accent/85 rounded border px-4 py-2'
                  : 'border-pf-line hover:border-pf-accent hover:text-pf-accent rounded border px-4 py-2'
              }
            >
              {l.label}
            </A>
          ))}
        </p>
      </section>

      <section aria-labelledby="work" className="mb-24">
        <SectionHeading id="work">Selected work</SectionHeading>
        <ProjectCardList>
          {ordered.map((p, i) => (
            <ProjectCard key={p.slug} p={p} n={i + 1} />
          ))}
        </ProjectCardList>
      </section>

      <section aria-labelledby="other" className="mb-24">
        <SectionHeading id="other">Other work</SectionHeading>
        <LinkRows rows={otherWork} />
      </section>

      <section aria-labelledby="writing" className="mb-24">
        <SectionHeading id="writing">Writing</SectionHeading>
        <LinkRows rows={writing} />
      </section>

      <section aria-labelledby="skills" className="mb-24">
        <SectionHeading id="skills">Skills</SectionHeading>
        <dl className="grid gap-x-8 gap-y-5 sm:grid-cols-[10rem_1fr]">
          {skills.map((s) => (
            <div key={s.group} className="contents">
              <dt className="text-pf-muted font-mono text-sm">{s.group}</dt>
              <dd>{s.items.join(' · ')}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section aria-labelledby="contact">
        <SectionHeading id="contact">Contact</SectionHeading>
        <p className="max-w-2xl leading-relaxed">
          The fastest way to reach me is email:{' '}
          <A href={`mailto:${profile.email}`} className="text-pf-accent hover:underline">
            {profile.email}
          </A>
          . For my CV and work history, send me a line and I&apos;ll reply with it. I&apos;m also
          happy to walk through any of these projects in more depth.
        </p>
        <p className="mt-6 flex flex-wrap gap-3 font-mono text-sm">
          {contactLinks.slice(1).map((l) => (
            <A
              key={l.href}
              href={l.href}
              className="border-pf-line hover:border-pf-accent hover:text-pf-accent rounded border px-4 py-2"
            >
              {l.label}
            </A>
          ))}
        </p>
      </section>
    </Shell>
  );
}
