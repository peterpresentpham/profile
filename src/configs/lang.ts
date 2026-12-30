/** English keeps the plain addresses; other languages live under their own prefix. /legacy is English only. */
export const LANGS = ['en', 'vi'] as const;
export type Lang = (typeof LANGS)[number];

/** `/work/x` or `/#work` in a language: /vi/work/x, /vi#work. */
export const localPath = (lang: Lang, path: string) =>
  lang === 'en' ? path : `/${lang}${path.replace(/^\/(?=#|$)/, '')}`;
