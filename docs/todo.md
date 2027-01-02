# To do

## Urgent

Peter will write the first two; do not draft or change them without being asked.

- **Positioning line** (`profile.role`): say what sets the work apart, not only the field.
- **"How I work" on the home page**: about three principles, each backed by a project on the page.

Suggested, not decided yet:

- **my-agent case study**: show an excerpt of a real report, run on a public repo. The other projects have live links.
- **"What I learned"** in each case study: one or two sentences, from Peter's own words.

## Portfolio (home page and /work, started 2026-12-02)

- **No CV and no work history on the site, on purpose (decided 2026-12-02).** The CV carries a phone number, address and
  photo; the Contact section asks people to email for it instead. Do not add a CV file or an Experience section.
  Exception (decided 2026-12-07): one card for the TeenCare mentor platform, named, under Selected work, with a case
  study at /work/teencare. Every claim in it is mapped to a file or commit in `teencare-mentor-applicant` in my private
  notes (`my-stuff/private/teencare/portfolio-case-study-draft.ts`, top comment). Left out on purpose: new market
  names, and open security work (credential rotation, tenant-aware authorization).
- **TeenCare card numbers** (2026-12-07). The repo is private, so no link can back them; re-measure before changing them.
  Git (`teencare-mentor-applicant`): 20 OpenAPI files on `main` at `a8f4ae65` (2026-12-29). The commit count and rank were
  taken off the card on 2026-12-30; do not add them back.
  Absolute volumes from the production DB stay out of this repo (it is public); they are in my private notes
  (`my-stuff/private/teencare/portfolio-numbers.md`). The card keeps only structure and ratios, from the `mentor-applicant` schema (read-only): 14 lifecycle states and 39 distinct
  transitions in `mentor_state_transitions`; 59% of transitions have actor SYSTEM; median 9.9 days from
  APPLICATION_SUBMITTED to ACTIVE. Lifecycle code: most commits are mine.
  "11 of 45 mentors" comes from the design lead's public case study
  (https://dyanvu2026.framer.website/projects/teencarementorportal). Job queue, dedupe, payroll modules, Neon → Supabase
  scripts, 30 migrations and ~60 `docs/changes/*/impact.md` are mine per git; details in my private notes
  (`my-stuff/private/teencare/system-map.md`, section 6).
- **TeenCare diagrams** (2026-12-07). Five inline SVG diagrams (`Section.diagram`, drawn by `Diagram` in
  `src/views/portfolio/parts.tsx`): context, architecture, notice queue, mentor lifecycle, pay. All simplified and
  without internal names. Sources: `teencare-mentor-applicant` (railway*.toml, `packages/core/src/db/schema.ts` lifecycle
  enum, worker stages) and the company architecture notes (`my-stuff/private/teencare/architecture-overview.md`).
  The "company platform" box is drawn as a black box on purpose: I did not build it. No product screenshots: they would
  show internal UI and mentor data; add one only with TeenCare's OK and blurred data.
- **TeenCare: three more diagrams** (2026-12-30): moving a session, a booking across two systems, the order of the pay
  questions. Drawn from my notes (`my-stuff/knowledge/so-do.md`) and checked in the code: `sessions/operations-service.ts`,
  `sessions/matching-booking.ts`, `payroll/one-to-one-pay.ts`, migration `0026`. Git shows teammates wrote most of these, so
  the page says so under "What I built". Left out on purpose: rates, thresholds and table names. Three older
  claims about the boundary between services were softened at the same time to match the code.
- **my-agent case study** (2026-12-30). From the public repo at commit 2026-12-20: README, `docs/agents/*.md`, the skills and
  scripts; the reasons also from `docs/plans/flow-analyst.md` and `PROTOTYPE.md` (removed on 2026-12-20, in git history). 114 tests = the test functions in `scripts/test_*` (101 Python, 13 Node), counted, not run.
- **AI Manager case study** (2026-12-30). From the public repo on 2026-12-15: `docs/PLAN.md`, `src/main/security/`,
  `src/main/adapters/`, `src/main/deleteConversation.ts`, `src/main/ipc.ts`. 72 tests = the `it`/`test` calls in `tests/`,
  counted, not run.
- **Decipher source.** The repo is private, so the case study has no "View source" link. Make it public or leave it.
- **NestJS backend.** `github.com/peterpresentpham/nestjs-project` is private or gone, so it was removed from the
  portfolio and from the room's computer drawer. Bring it back if the repo is made public.
- **Screenshots** in `public/work/` were taken from the live sites on 2026-12-21 (Fantasy World with seed `portfolio`).
  Retake them when the sites change.
  `cloud-bay.webp` (2026-12-23) joins two photos from the `townscaper` repo, `artifacts/gioi-thieu/anh/01-binh-minh.jpg` and
  `15-ngan-ha.jpg`, cropped to the town.
  `cloud-bay-day.mp4` (2026-12-30, 12 s, no sound) was rendered frame by frame from the game's working copy of that day,
  with the recording scripts in `artifacts/gioi-thieu/script` as a base: the time of day and the building are sped up.
  `ai-manager.webp` (2026-12-30) is the real app opened on a made-up profile; never use a real `~/.claude` for it.
  `my-agent.webp` (2026-12-30) shows steps 4 to 9 and the data diagram of a real flow-analyst report on `fantasy-world`
  (`.analysis/traces/world-overview.md`, not in git), with the paths shortened and the diagram turned top to bottom.
  `decipher-forest.svg` (2027-01-01) is a line of the game's interface in its forest script, as bare outlines. The repo is
  private: never publish the font, the character table or the code that builds the script.
- **Recovery wallet numbers** come from chapter 5 of the thesis (`experiment-web`, `MasterThesisView/chapter5/code.ts`).
  The screenshot is `documents/images/recovery.png` of `account-abstraction-app` (UI of 2027-01-01, Hardhat network), cropped.
  The diagrams are drawn from its `documents/diagrams.md` and checked against `guardian.circom` and `ZKGuardian.sol`.
- **Social images** are drawn by `app/og/[slug]/route.tsx` with the fonts and pictures in `assets/og/` (Inter, which has
  Vietnamese letters). The home one shows Cloud Bay at sunrise and Fantasy World in year 1000.

## Content

- **About me: add a few lines in my own voice** (what I care about, what I'm curious about, what I do away from the keyboard).
  The placeholder note ("Draft. Add a few lines…") was removed from the welcome card and the About me drawer on 2026-11-02, so
  the text now ends after the two intro paragraphs. Put the new lines in `ABOUT` in `src/views/room/content.ts`, after
  "This room is where I keep them…".
- **Master-thesis drawer: check it against the thesis.** The design decisions ("Keep guardians private", "Verify on-chain", the
  Gain/Cost boxes) were inferred from the project description, not written from the thesis. The "Draft" note saying so was
  removed on 2026-11-02, but the text itself has not been checked.
