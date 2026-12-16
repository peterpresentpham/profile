// `?v=` busts caches: next.config.mjs serves these files with a one-year immutable cache, so bump it when you replace one.
const ICON_VERSION = '?v=5';

export const IMAGES = {
  icon: `/icon.svg${ICON_VERSION}`,
  ico: `/favicon.ico${ICON_VERSION}`,
  apple: `/apple-touch-icon.png${ICON_VERSION}`,
  og: '/og.jpg?v=3',
};
