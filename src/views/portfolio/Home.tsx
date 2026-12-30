import Link from 'next/link';
import { localPath, type Lang } from 'src/configs/lang';
import { portfolio } from 'src/content/localize';
import type { Project } from 'src/content/portfolio';
import { ui } from 'src/content/ui';
import styles from './ProjectCard.module.css';
import ProjectCardList from './ProjectCardList';
import { accentStyle } from './theme';
import { A, Diagram, Picture, SectionHeading, Shell, Tags } from './parts';

function ProjectCard({ p, n, wide, lang }: { p: Project; n: number; wide?: boolean; lang: Lang }) {
  const caseStudy = p.caseStudy ? localPath(lang, `/work/${p.slug}`) : null;
  return (
    <article
      style={accentStyle(p.slug)}
      className={`group border-pf-line border-t-pf-accent bg-pf-surface hover:border-pf-accent/50 focus-within:border-pf-accent/50 relative flex min-w-0 flex-col overflow-hidden rounded-lg border border-t-[3px] motion-safe:transition-colors ${wide ? 'sm:col-span-2' : ''} ${styles.frame}`}
    >
      {!p.image && p.cover && <Diagram d={p.cover} cover />}
      {p.image && (
        <Picture
          img={p.image}
          className="border-pf-line aspect-[16/7] w-full border-b object-cover object-top"
        />
      )}
      <div className={`flex grow flex-col ${wide ? 'p-6' : 'p-5'}`}>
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
          <Tags items={p.stack} lang={lang} />
        </div>
        {(caseStudy || p.links.length > 0) && (
          <p className="mt-5 flex flex-wrap gap-x-5 gap-y-6 font-mono text-sm">
            {caseStudy && (
              <Link
                href={caseStudy}
                className="group/study text-pf-accent relative z-10 -my-3 py-3 hover:underline focus-visible:underline"
              >
                {ui(lang).readCaseStudy}{' '}
                <span className="inline-block motion-safe:transition-transform motion-safe:group-hover/study:translate-x-0.5 motion-safe:group-focus-visible/study:translate-x-0.5">
                  →
                </span>
              </Link>
            )}
            {p.links.map((l) => (
              <A
                key={l.href}
                href={l.href}
                lang={lang}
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

function LinkRows({
  rows,
  lang,
}: {
  rows: { label: string; href: string; note: string }[];
  lang: Lang;
}) {
  return (
    <ul className="divide-pf-line border-pf-line divide-y border-y">
      {rows.map((r) => (
        <li key={r.href}>
          <A
            href={r.href}
            arrow={false}
            lang={lang}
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

export default function Home({ lang }: { lang: Lang }) {
  const t = ui(lang);
  const { profile, projects, otherWork, writing, skills } = portfolio(lang);
  // Featured projects first, full width; the rest follow two to a row.
  const ordered = [...projects.filter((p) => p.featured), ...projects.filter((p) => !p.featured)];
  // An odd last card has no neighbour, so it takes the whole row too.
  const alone = projects.filter((p) => !p.featured).length % 2 === 1;
  const contactLinks = [
    { label: t.email, href: `mailto:${profile.email}` },
    { label: 'GitHub', href: profile.links.github },
    { label: 'LinkedIn', href: profile.links.linkedin },
  ];
  return (
    <Shell lang={lang}>
      <section aria-labelledby="intro" className="mb-16">
        <p className="text-pf-accent mb-4 font-mono text-sm">{t.hello}</p>
        <h1 id="intro" className="text-pf-text text-4xl font-bold tracking-tight sm:text-5xl">
          {profile.name}
        </h1>
        <p className="text-pf-muted mt-3 font-mono text-sm">
          {t.callMe} <span className="text-pf-accent">{profile.nickname}</span>
        </p>
        <p className="text-pf-muted mt-3 text-lg sm:text-xl">{profile.role}</p>
        <div className="mt-8 max-w-2xl space-y-4 leading-relaxed">
          {profile.intro.map((text) => (
            <p key={text}>{text}</p>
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
              lang={lang}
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
        <SectionHeading id="work">{t.selectedWork}</SectionHeading>
        <ProjectCardList>
          {ordered.map((p, i) => (
            <ProjectCard
              key={p.slug}
              p={p}
              n={i + 1}
              wide={p.featured || (alone && i === ordered.length - 1)}
              lang={lang}
            />
          ))}
        </ProjectCardList>
      </section>

      <section aria-labelledby="other" className="mb-24">
        <SectionHeading id="other">{t.otherWork}</SectionHeading>
        <LinkRows rows={otherWork} lang={lang} />
      </section>

      <section aria-labelledby="writing" className="mb-24">
        <SectionHeading id="writing">{t.nav.writing}</SectionHeading>
        <LinkRows rows={writing} lang={lang} />
      </section>

      <section aria-labelledby="skills" className="mb-24">
        <SectionHeading id="skills">{t.nav.skills}</SectionHeading>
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
        <SectionHeading id="contact">{t.nav.contact}</SectionHeading>
        <p className="max-w-2xl leading-relaxed">
          {t.reachMe}{' '}
          <A href={`mailto:${profile.email}`} className="text-pf-accent hover:underline">
            {profile.email}
          </A>
          . {t.askForCv}
        </p>
        <p className="mt-6 flex flex-wrap gap-3 font-mono text-sm">
          {contactLinks.slice(1).map((l) => (
            <A
              key={l.href}
              href={l.href}
              lang={lang}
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
