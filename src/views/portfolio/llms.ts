// The portfolio as Markdown, for AI agents: /llms.txt is the index (https://llmstxt.org), /llms-full.txt has
// everything, and /work/<slug>/llms.txt one case study. All are built from src/content/portfolio.ts, so there is no second copy of the text to keep up to date.
import { siteMetadata } from 'src/configs/siteMetadata';
import {
  caseStudies,
  otherWork,
  profile,
  projects,
  skills,
  writing,
  type Project,
  type Section,
} from 'src/content/portfolio';

const absolute = (href: string) => new URL(href, siteMetadata.url).toString();

const link = (label: string, href: string) => `[${label}](${absolute(href)})`;

const bullets = (items: string[]) => items.map((i) => `- ${i}`).join('\n');

/** Blank-line separated, skipping the parts a page does not have. */
const blocks = (...parts: (string | false | undefined)[]) => parts.filter(Boolean).join('\n\n');

const projectUrl = (p: Project) => (p.caseStudy ? `/work/${p.slug}` : p.links[0]?.href);

const header = () =>
  blocks(
    `# ${profile.name}`,
    `> ${profile.role}. ${profile.status}`,
    `Also goes by ${profile.nickname}. Without accents: Pham Hong Phuc.`,
    profile.intro.join('\n\n'),
    '## Contact',
    bullets([
      `Email: ${profile.email}`,
      `GitHub: ${profile.links.github}`,
      `LinkedIn: ${profile.links.linkedin}`,
      link('This site in Vietnamese', '/vi'),
    ])
  );

const lists = () =>
  blocks(
    '## Other work',
    bullets(otherWork.map((w) => `${link(w.label, w.href)}: ${w.note}`)),
    '## Writing',
    bullets(writing.map((w) => `${link(w.label, w.href)}: ${w.note}`)),
    '## Skills',
    bullets(skills.map((s) => `${s.group}: ${s.items.join(', ')}`))
  );

export function llmsIndex() {
  return (
    blocks(
      header(),
      '## Selected work',
      bullets(
        projects.map((p) => {
          const url = projectUrl(p);
          return `${url ? link(p.title, url) : p.title}: ${p.tagline}`;
        })
      ),
      lists(),
      '## Full text',
      bullets([
        `${link('llms-full.txt', '/llms-full.txt')}: every case study in one file`,
        ...caseStudies.map(
          (p) => `${link(p.title, `/work/${p.slug}/llms.txt`)}: this case study only`
        ),
      ])
    ) + '\n'
  );
}

const section = (s: Section) =>
  blocks(
    `#### ${s.heading}`,
    s.body?.join('\n\n'),
    s.diagram && `Diagram: ${s.diagram.alt}`,
    s.flow &&
      s.flow.map((f, i) => `${i + 1}. ${f.title}${f.detail ? `: ${f.detail}` : ''}`).join('\n'),
    s.points && bullets(s.points),
    s.image && `Image: ${s.image.alt}`,
    s.links && bullets(s.links.map((l) => link(l.label, l.href))),
    s.pre && `\`\`\`\n${s.pre}\n\`\`\``,
    s.code && `${s.code.caption}\n\n\`\`\`\n${s.code.code}\n\`\`\``
  );

function project(p: Project) {
  const cs = caseStudies.find((c) => c.slug === p.slug)?.caseStudy;
  return blocks(
    `### ${p.title}`,
    p.tagline,
    bullets(
      [
        `Role: ${p.role}`,
        p.year && `Year: ${p.year}`,
        `Stack: ${p.stack.join(', ')}`,
        cs && `Case study: ${absolute(`/work/${p.slug}`)}`,
        ...p.links.map((l) => `${l.label}: ${absolute(l.href)}`),
      ].filter((i): i is string => !!i)
    ),
    bullets(p.highlights),
    cs?.summary,
    cs && bullets(cs.metrics.map((m) => `${m.value}: ${m.label}`)),
    ...(cs?.sections.map(section) ?? []),
    cs && '#### Trade-offs',
    cs &&
      bullets(
        cs.tradeOffs.map((t) => `${t.decision}. Why: ${t.why} Gain: ${t.gain}. Cost: ${t.cost}.`)
      ),
    cs && section(cs.status)
  );
}

/** One case study on its own, with who wrote it. */
export function llmsCaseStudy(p: Project) {
  return (
    blocks(`# ${p.title}`, `By ${link(profile.name, '/')}. ${profile.role}.`, project(p)) + '\n'
  );
}

export function llmsFull() {
  return blocks(header(), '## Selected work', ...projects.map(project), lists()) + '\n';
}
