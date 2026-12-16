# To do

## Portfolio (home page and /work, started 2026-12-02)

- **No CV and no work history on the site, on purpose (decided 2026-12-02).** The CV carries a phone number, address and
  photo; the Contact section asks people to email for it instead. Do not add a CV file or an Experience section.
  Exception (decided 2026-12-07): one card for the TeenCare mentor platform, named, under Selected work, with a case
  study at /work/teencare. Every claim in it is mapped to a file or commit in `teencare-mentor-applicant` in my private
  notes (`my-stuff/personal-docs/teencare/portfolio-case-study-draft.ts`, top comment). Left out on purpose: new market
  names, and open security work (credential rotation, tenant-aware authorization).
- **TeenCare card numbers** (2026-12-07). The repo is private, so no link can back them; re-measure before changing them.
  Git (`teencare-mentor-applicant`): 285 commits by me, 2026-09-15 to 2026-12-07, second of 10+ authors.
  Absolute volumes from the production DB stay out of this repo (it is public); they are in my private notes
  (`my-stuff/personal-docs/teencare/portfolio-numbers.md`). The card keeps only structure and ratios, from the `mentor-applicant` schema (read-only): 14 lifecycle states and 39 distinct
  transitions in `mentor_state_transitions`; 59% of transitions have actor SYSTEM; median 9.9 days from
  APPLICATION_SUBMITTED to ACTIVE. Lifecycle code: most commits are mine.
  "11 of 45 mentors" comes from the design lead's public case study
  (https://dyanvu2026.framer.website/projects/teencarementorportal). Job queue, dedupe, payroll modules, Neon → Supabase
  scripts, 30 migrations and ~60 `docs/changes/*/impact.md` are mine per git; details in my private notes
  (`my-stuff/personal-docs/teencare/system-map.md`, section 6).
- **TeenCare diagrams** (2026-12-07). Five inline SVG diagrams (`Section.diagram`, drawn by `Diagram` in
  `src/views/portfolio/parts.tsx`): context, architecture, notice queue, mentor lifecycle, pay. All simplified and
  without internal names. Sources: `teencare-mentor-applicant` (railway*.toml, `packages/core/src/db/schema.ts` lifecycle
  enum, worker stages) and the company architecture notes (`my-stuff/personal-docs/teencare/architecture-overview.md`).
  The "company platform" box is drawn as a black box on purpose: I did not build it. No product screenshots: they would
  show internal UI and mentor data; add one only with TeenCare's OK and blurred data.
- **Sử Phả demo and screenshot.** The case study links only to the source and has no picture; add the deployed site to its
  `links` and a screenshot of the graph or family tree (`image`) once it is public. Before featuring the repo: remove the
  local path in its `docs/README.md` (line 47), and fix its README, which says the code is private and unlicensed although
  the repo is public.
- **Decipher source.** The repo is private, so the case study has no "View source" link. Make it public or leave it.
- **NestJS backend.** `github.com/peterpresentpham/nestjs-project` is private or gone, so it was removed from the
  portfolio and from the room's computer drawer. Bring it back if the repo is made public.
- **Screenshots** in `public/work/` were taken from the live sites on 2026-12-02 (Fantasy World with seed `portfolio`).
  Retake them when the sites change.
- **Recovery wallet numbers** come from chapter 5 of the thesis (`experiment-web`, `MasterThesisView/chapter5/code.ts`).
- **Social images** are drawn by `app/og/[slug]/route.tsx`; its font has Latin letters only, so a title with Vietnamese
  diacritics needs `ogTitle` (see Sử Phả).

## Content

- **About me: add a few lines in my own voice** (what I care about, what I'm curious about, what I do away from the keyboard).
  The placeholder note ("Draft. Add a few lines…") was removed from the welcome card and the About me drawer on 2026-11-02, so
  the text now ends after the two intro paragraphs. Put the new lines in `ABOUT` in `src/views/room/content.ts`, after
  "This room is where I keep them…".
- **Master-thesis drawer: check it against the thesis.** The design decisions ("Keep guardians private", "Verify on-chain", the
  Gain/Cost boxes) were inferred from the project description, not written from the thesis. The "Draft" note saying so was
  removed on 2026-11-02, but the text itself has not been checked.
