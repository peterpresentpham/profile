// Colours that code outside Tailwind needs. The page tokens live in src/styles/globals.css; keep the two in step.
import type { CSSProperties } from 'react';

/** Each project has its own accent, readable as text on the light background. Others keep the default green. */
const ACCENTS: Record<string, string> = {
  'my-agent': '#6b3fc4',
  'ai-manager': '#1662b0',
  'recovery-wallet': '#9a5b00',
  'fantasy-world': '#b0306a',
  'cloud-bay': '#0b6f86',
  decipher: '#b4441c',
};

export const PAGE = {
  bg: '#faf6ef',
  line: '#e4dac8',
  text: '#211d17',
  muted: '#655d50',
  accent: '#0f7a55',
};

export const accentOf = (slug: string) => ACCENTS[slug] ?? PAGE.accent;

/** Re-points the accent token for everything inside the element. */
export const accentStyle = (slug: string) =>
  ({ '--color-pf-accent': accentOf(slug) }) as CSSProperties;
