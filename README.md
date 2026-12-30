# Peter's profile

My personal site and portfolio: selected projects with case studies, plus contact links. Live at https://peter-present.xyz/.

- `/`: the portfolio.
- `/work/[slug]`: a case study for each main project.
- `/legacy`: the previous site, an interactive room.
- `/llms.txt`, `/llms-full.txt`: the portfolio as Markdown for AI agents.

All portfolio text lives in `src/content/` (`portfolio.ts` in English, `portfolio.vi.ts` in Vietnamese); the views in `src/views/portfolio/` only lay it out.

## Run locally

Needs Node 24 (see `.nvmrc`).

```shell
npm install
npm run dev      # http://localhost:3000, or: npx next dev -p 3002
```

Production build: `npm run build && npm start`.

Optional: copy `.env.example` to `.env`. `NEXT_PUBLIC_SHOW_TIME_CONTROLS=true` adds a time and date scrubber to the room;
`NEXT_PUBLIC_GTM_ID` sets the Google Tag Manager id. `NEXT_PUBLIC_*` values are read at build time.

## Checks

```shell
npm run typecheck
npm test          # pure logic
npm run test:e2e  # Playwright
```

Rules for contributors and AI agents are in `AGENTS.md`.
