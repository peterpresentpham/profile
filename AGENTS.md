# AGENTS.md

Rules for working in this repo. For what the site is and how to run it, see `README.md`; open content work is in
`docs/todo.md`.

## Priority

When rules conflict:

1. The rules here on Git, tests, the dev server and personal data: existing code never overrides them
2. The existing architecture and style of the part you are changing
3. The rest of this document
4. Your own preference (lowest)

---

## Architecture

The site has two independent parts. Do not merge them into shared abstractions.

- **Portfolio** (`src/views/portfolio/`): `/`, `/work/[slug]`, both again under `/vi`, the 404 page and the
  `/og/[slug]` social images.
  - Server components only, except `ProjectCardList.tsx` (the pointer spotlight). Ask before adding more client JS.
  - All text lives in `src/content/`; the views only lay it out. `portfolio.ts` is the English text, `portfolio.vi.ts`
    maps each English text to Vietnamese, `ui.ts` is the interface text in both languages.
  - Fields of a project in `portfolio.ts`:
    - `caseStudy` gives it a page, a social image and a sitemap entry in both languages.
    - `featured` makes its home card full width; the others share a two-column grid (an odd last one fills its row).
    - `image` replaces the `cover` drawing on the card.
    - `highlights` show on the card and in the Markdown for AI agents (`/llms-full.txt`, `/work/[slug]/llms.txt`).
- **The room** (`/legacy`, the previous site): an imperative engine in `src/views/room/`, `src/views/outside/` and
  `src/views/shared/`. Its files are deliberately compact and start with
  `/* eslint-disable */`. Keep their style; do not refactor them into React.
- Keep route files in `app/` thin: metadata and composition only. Portfolio pages get their metadata and structured data
  from `src/views/portfolio/seo.ts`, which builds on `src/configs/pageMetadata.ts`; site-wide values live in
  `src/configs/siteMetadata.ts`.

---

## Code rules

**Components**

- One responsibility per file; small helpers may sit next to the component that uses them.

**Imports**

- Use the `src/...` alias across folders, not deep relative paths (`../../`).

**Styling**

- Tailwind first, with the theme tokens in `src/styles/globals.css` (`pf-*` colours for the portfolio).
- The room keeps its own CSS, scoped under `.room-root` in `room.css`.
- Avoid arbitrary values (`w-[37px]`) when a token or utility exists.

**Text and content**

- The portfolio is in English and Vietnamese. The room, the 404 page and the `llms.txt` files are English only.
- When you add or change a text in `portfolio.ts`, update `portfolio.vi.ts` in the same change. Names and terms that stay
  the same go in its `sameInVietnamese` list; a unit test fails on a text that is in neither.
- Write comments, JSDoc and TODOs in English.
- Comments explain intent, constraints and non-obvious decisions; do not repeat the code.
- Every claim on the portfolio must be checkable: numbers and features come from the linked repo, its docs or the
  thesis, never from guesses. Record where a new number comes from in `docs/todo.md`.
- Personal data: only the email, GitHub and LinkedIn appear on the site. No CV, no work history, no phone number,
  address or photo (decided 2026-12-02; people email for the CV).
- The TeenCare project is the one deliberate exception to both rules above: a work project with a private repo. Keep it,
  and read its notes in `docs/todo.md` before changing any of its claims.

---

## Changes

- Make the smallest change that solves the problem. No module rewrites, large abstractions or architecture changes
  unless asked.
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

- Run Prettier only on the files you changed, and never (nor `npm run format`) on `src/views/room/`,
  `src/views/outside/` or `src/views/shared/`: it rewrites thousands of lines of the compact engine code.
- Ask before running `npm run build`, as for tests: it is slow and heavy.
- Report failures as they are; do not claim a check you did not run.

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

- Other projects on this machine run dev servers too, often on ports 3000 and 3001. Never stop a server you did not
  start, and never kill all `next dev` processes.
- If this project's dev server is already running, use it: Next.js refuses a second one in the same folder, and
  `.next/dev/lock` gives its port. Otherwise start one on a free port (`npx next dev -p 3002`) and stop it when you are
  done.

---

## Git

- Never commit or push on your own. Do it only when the user's own message says to commit (or push). "OK", "go ahead" or
  "do it" is not a request to commit, even in reply to a question that mentioned committing.
- The same goes for staging (`git add`), branching to commit, amending, rebasing and pushing. Never force-push or
  rewrite pushed history.
- Never discard uncommitted changes (`git checkout -- <file>`, `git restore`, `git reset --hard`) without asking: they
  may be the user's work.
- When work is done, summarise what changed and how it was checked, and say that it is not committed. Never put a commit
  or a push into the same question as other work.
- When asked to commit with no further instructions, stage every change (`git add -A`: modified, new and deleted files)
  and put it all in one single commit. Check `git status` first and ask before committing anything that looks like a
  secret or a stray file.
- Write commit messages in English: a summary of at most 2 short sentences, including the subject (trailers do not
  count). Keep every line within 100 characters; the hook rejects longer ones.
- Commit messages follow Conventional Commits (`feat:`, `fix:` …); the `commit-msg` hook checks it.
- The `pre-commit` hook runs `tsc` and `eslint --fix`. Its fixes are not part of the commit, so check `git status`
  afterwards.
- Pushing to `main` deploys the live site (Vercel).

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
