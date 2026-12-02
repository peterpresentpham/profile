# AGENTS.md

Rules for working in this repo. For what the site is and how to run it, see `README.md`; open content work is in
`docs/todo.md`.

## Priority

When rules conflict:

1. The existing architecture of the part you are changing
2. This document
3. Your own preference (lowest)

Consistency beats theoretical improvements.

---

## Architecture

The site has two independent parts. Do not merge them into shared abstractions.

- **Portfolio** (`/`, `/work/[slug]`, the 404 page, `/og/[slug]` social images): `src/views/portfolio/`, server
  components only, no client JS. All its text lives in `src/content/portfolio.ts`; the views only lay it out. A
  project with a `caseStudy` gets its page, its social image and its sitemap entry automatically.
- **The room** (`/legacy`, the previous site): an imperative engine in `src/views/room/`, `src/views/outside/` and
  `src/views/shared/`, ported from `concept/room2d-fullscreen.html`. Its files are deliberately compact and start with
  `/* eslint-disable */`. Keep their style; do not refactor them into React.
- Keep route files in `app/` thin: metadata and composition only. Page metadata goes through
  `src/configs/pageMetadata.ts`; site-wide values live in `src/configs/siteMetadata.ts`.

---

## Code rules

**Components**

- One primary component per file, one responsibility.
- Server Components by default; add `'use client'` only for hooks, browser APIs or interactivity.

**Imports**

- Use the `src/...` alias across folders, not deep relative paths (`../../`).

**Styling**

- Tailwind first, with the theme tokens in `src/styles/globals.css` (`pf-*` colours for the portfolio).
- The room keeps its own CSS, scoped under `.room-root` in `room.css`.
- Avoid arbitrary values (`w-[37px]`) when a token or utility exists.

**Formatting**

- Run Prettier only on the files you changed. Never run it (or `npm run format`) over `src/views/room/`,
  `src/views/outside/` or `src/views/shared/`: it rewrites thousands of lines of the compact engine code.

**Text and content**

- The site is in English. Comments, JSDoc and TODOs are in English too.
- Comments explain intent, constraints and non-obvious decisions; do not repeat the code.
- Every claim on the portfolio must be checkable: numbers and features come from the linked repo, its docs or the
  thesis, never from guesses. Say where a new number comes from in the commit or in `docs/todo.md`.
- Personal data: only the email, GitHub and LinkedIn appear on the site. No CV, no work history, no phone number,
  address or photo (decided 2026-12-02; people email for the CV).

---

## Changes

Make the smallest change that solves the problem, fits the existing architecture, preserves behaviour and stays easy
to maintain.

- No module rewrites, large abstractions or architecture changes unless asked.
- When a route, a label or visible text that a test looks for changes, update the test in the same change
  (`e2e/` matches room objects by their `aria-label`).
- When pure logic changes, add or update a test in `tests/`.

---

## Validation

Static checks need no permission; run them on every `.ts`/`.tsx` change:

```bash
npx tsc --noEmit
npx eslint --config ./eslint.config.js <changed files>
npx prettier --check <changed files>
```

Report failures as they are; do not claim a check you did not run.

---

## Tests

- Never run any test on your own: `npm test`, `npm run test:e2e`, `npx playwright test` (including a single file or a
  single case), or `tsx --test`. They are slow and use a lot of resources.
- To run a test, ask first and wait for a clear yes. Each time: an earlier yes does not cover the next run.
- Where the tests live: `tests/` (pure logic, `npm test`) and `e2e/` (Playwright, `npm run test:e2e`). The e2e run
  builds into `.next` and serves the build on port 5192; it can run while `next dev` is up, because `next dev` writes
  to `.next/dev`.

---

## Dev server

- Ports 3000 and 3001 belong to other projects on this machine. Never stop them, and never kill all `next dev`
  processes.
- If this project's dev server is already running, use it: Next.js refuses a second one in the same folder. Otherwise
  start one on a free port (`npx next dev -p 3002`) and stop it when you are done.

---

## Git

- Never commit unless the user explicitly asks in that message. A plan step or "go ahead" is not a request to commit.
- The same goes for staging (`git add`), branching to commit, amending, rebasing and pushing. Never force-push or
  rewrite pushed history.
- Never discard uncommitted changes (`git checkout -- <file>`, `git restore`, `git reset --hard`) without asking: they
  may be the user's work.
- When work is done, summarise what changed and how it was checked, then ask whether to commit.
- When asked to commit, stage everything (`git add -A`: modified, new and deleted files) and make a single commit,
  unless the user asks to split them or to leave some files out. Check `git status` first and ask before committing
  anything that looks like a secret or a stray file.
- Commit messages follow Conventional Commits (`feat:`, `fix:` …); the `commit-msg` hook checks it, and `pre-commit`
  runs `tsc` and `eslint`.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
