// The portfolio in another language. portfolio.ts stays the only place with the facts, the drawings and the links;
// a translation is a table from each English text to its translated one, so nothing else is written twice.
import type { Lang } from 'src/configs/lang';
import * as en from './portfolio';
import { vi } from './portfolio.vi';

/** Fields that hold text for the reader. Anything else (ids, links, code, stack) is the same in every language. */
const TEXT = new Set(
  'alt body caption cost decision detail gain group heading highlights intro items label note points pre role status sub summary tagline title why year'.split(
    ' '
  )
);

function walk(value: unknown, isText: boolean, tr: (text: string) => string): unknown {
  if (typeof value === 'string') return isText ? tr(value) : value;
  if (Array.isArray(value)) return value.map((v) => walk(v, isText, tr));
  if (value && typeof value === 'object')
    return Object.fromEntries(
      Object.entries(value).map(([key, v]) => [key, walk(v, TEXT.has(key), tr)])
    );
  return value;
}

const { profile, projects, otherWork, writing, skills } = en;
const source = { profile, projects, otherWork, writing, skills };

const translate = (tr: (text: string) => string) => {
  const t = walk(source, false, tr) as typeof source;
  return { ...t, caseStudies: t.projects.filter(en.hasCaseStudy) };
};

const content = {
  en: { ...source, caseStudies: en.caseStudies },
  // a text without a translation shows in English; tests/unit.test.ts lists the ones allowed to
  vi: translate((text) => vi[text] ?? text),
};

export const portfolio = (lang: Lang) => content[lang];

/** Every text a translation can cover, for the tests. */
export function sourceTexts() {
  const texts = new Set<string>();
  translate((text) => {
    texts.add(text);
    return text;
  });
  return [...texts];
}
