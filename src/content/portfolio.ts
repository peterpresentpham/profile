// Everything the portfolio says, in one place. Pages under app/ only lay it out.
// Keep claims checkable: every number and feature here comes from the linked repo, its docs, or the thesis.

export type Link = { label: string; href: string };

export type Image = { src: string; alt: string; width: number; height: number; caption?: string };

export type Code = {
  /** Shown above the block, e.g. the file it comes from. */
  caption: string;
  /** Link to the file, when the repo is public. */
  href?: string;
  code: string;
};

type Tone = 'accent' | 'muted';

/** A boxes-and-arrows drawing, rendered as inline SVG in the page's colours. Coordinates are viewBox units. */
export type Diagram = {
  /** Unique on the page; prefixes the SVG ids. */
  id: string;
  /** What the drawing says, read by screen readers instead of it. */
  alt: string;
  caption?: string;
  width: number;
  height: number;
  /** Dashed frames drawn behind the boxes, label at the top left. */
  groups?: { label: string; x: number; y: number; w: number; h: number; tone?: Tone }[];
  /** `sub` is a smaller second line; `\n` starts another. accent = highlighted, muted = outside the system. */
  nodes: {
    id: string;
    label: string;
    sub?: string;
    x: number;
    y: number;
    w: number;
    h: number;
    tone?: Tone;
  }[];
  /** Arrows between box centres, cut at the box edges; `via` adds bends. */
  edges: {
    from: string;
    to: string;
    label?: string;
    labelAt?: [number, number];
    via?: [number, number][];
    dashed?: boolean;
    /** Arrowheads at both ends. */
    both?: boolean;
  }[];
};

export type Section = {
  heading: string;
  /** Paragraphs. */
  body?: string[];
  /** A left-to-right flow of steps, drawn as boxes and arrows. */
  flow?: { title: string; detail?: string }[];
  /** Bullet points, shown after the paragraphs. */
  points?: string[];
  /** Pre-formatted block (a directory tree or a short listing). */
  pre?: string;
  code?: Code;
  image?: Image;
  /** Drawn after the paragraphs. */
  diagram?: Diagram;
};

export type Metric = { value: string; label: string };

export type TradeOff = { decision: string; why: string; gain: string; cost: string };

export type Project = {
  slug: string;
  title: string;
  /** Title for the social image, when \`title\` has characters its font lacks (the OG renderer has Latin only). */
  ogTitle?: string;
  /** One line under the title: what it is. */
  tagline: string;
  /** Only when known for sure. */
  year?: string;
  role: string;
  stack: string[];
  /** Three short lines for the card on the home page: what makes it worth a look. */
  highlights: string[];
  links: Link[];
  /** Shown on the home card and at the top of the case study. */
  image?: Image;
  /** A small drawing for the top of the home card, for projects with no screenshot. 16:7. */
  cover?: Diagram;
  /** Present only for projects with a full case study page at /work/[slug]. */
  caseStudy?: {
    summary: string;
    metrics: Metric[];
    sections: Section[];
    tradeOffs: TradeOff[];
    status: Section;
  };
};

export const profile = {
  name: 'Phạm Hồng Phúc',
  nickname: 'Peter (Present)',
  role: 'Software engineer: full-stack web, backend systems and data',
  intro: [
    'I build web systems end to end: Postgres schemas, APIs, interfaces, background jobs, CI and deploys.',
    'At TeenCare I work on the platform that recruits, schedules and pays its mentors, in production: job queues in Postgres, versioned pay rules, role-based access and Google Meet integration.',
    'Outside work I like problems that need a real algorithm: graph search over a history database, zero-knowledge proofs for wallet recovery, worlds and languages generated from a seed.',
  ],
  status: 'Open to software engineering roles.',
  email: 'phamhongphuc.present@gmail.com',
  links: {
    github: 'https://github.com/peterpresentpham',
    linkedin: 'https://www.linkedin.com/in/peter-present/',
  },
};

const GH = 'https://github.com/peterpresentpham';

export const projects: Project[] = [
  {
    // Work project: the repo is private, so there are no links and no code hrefs.
    // Numbers come from the production database, git history and the design lead's public
    // case study; see docs/todo.md.
    slug: 'teencare',
    cover: {
      id: 'cover-teencare',
      alt: 'Recruiting, scheduling and pay, all running on one Postgres with job queues.',
      width: 480,
      height: 210,
      nodes: [
        { id: 'recruit', label: 'Recruiting', sub: '14 states', x: 25, y: 35, w: 122, h: 54 },
        {
          id: 'schedule',
          label: 'Scheduling',
          sub: 'Calendar + Meet',
          x: 179,
          y: 35,
          w: 122,
          h: 54,
        },
        { id: 'pay', label: 'Pay', sub: 'versioned rules', x: 333, y: 35, w: 122, h: 54 },
        {
          id: 'db',
          label: 'Postgres',
          sub: 'job queues',
          x: 149,
          y: 135,
          w: 182,
          h: 52,
          tone: 'accent',
        },
      ],
      edges: [
        { from: 'recruit', to: 'schedule' },
        { from: 'schedule', to: 'pay' },
        { from: 'recruit', to: 'db' },
        { from: 'schedule', to: 'db' },
        { from: 'pay', to: 'db' },
      ],
    },
    title: 'TeenCare: mentor platform',
    tagline:
      'Recruiting, scheduling and payroll for the mentors of an online education company, in production.',
    year: '2026 – now',
    role: 'Full-stack engineer; second-largest contributor (285 commits) of 10+',
    stack: [
      'TypeScript',
      'Next.js',
      'React',
      'Express',
      'PostgreSQL',
      'Drizzle',
      'Supabase',
      'Google APIs',
      'Vitest',
      'Playwright',
      'Railway',
    ],
    highlights: [
      'Pay mentors could trust: at launch only 11 of 45 mentors said the portal matched their pay. I turned 1:1 pay, group-class attendance rate and penalties into rule modules, tested against the operations spec.',
      'Recruitment as a 14-state lifecycle with 39 allowed moves, each logged with who made it: ~60% happen automatically, and the median applicant is ready to teach ~10 days after applying.',
      'Notices that arrive once: a Postgres job queue (SKIP LOCKED leases, retries, dead letters) with dedupe keys. Moved the live apps from Neon to Supabase with copy-and-verify scripts and a rollback plan.',
    ],
    links: [],
    caseStudy: {
      summary:
        'TeenCare pairs teenagers with mentors for 1:1 coaching and small group classes taught over Google Meet. The mentor platform runs the mentor side end to end: recruiting and training applicants, scheduling classes, collecting attendance evidence from Meet, reports for parents, and mentor pay. I work across all of it as a full-stack engineer. This page is about the architecture that lets it grow: services that each own their data, job queues in Postgres, pay rules stored as versioned data, and written contracts between services.',
      metrics: [
        { value: '6', label: 'deployable services from one monorepo' },
        { value: '160+', label: 'forward-only SQL migrations' },
        { value: '19', label: 'versioned OpenAPI contracts' },
        { value: '14 / 39', label: 'mentor lifecycle states and audited transitions' },
      ],
      sections: [
        {
          heading: 'The problem',
          body: [
            'A mentor goes through many steps before teaching: an application, an interview, a group training, a test, a mock lesson, a contract, a profile. After that they teach several kinds of class, and each kind has its own rules for attendance, reports and pay.',
            'The old system kept these rules in code branches and spread the data over several databases. Each new program or pay rule meant edits in many places, and mentors could not always see why they were paid what they were paid.',
          ],
        },
        {
          heading: 'Where it fits',
          body: [
            'The company runs two platforms. Other teams build the one for sales, subscriptions and families. My team builds the mentor platform, which owns everything about mentors, classes and sessions. The two talk only over HTTP contracts, never through each other’s database.',
          ],
          diagram: {
            id: 'tc-context',
            alt: 'Context diagram. On the left, the mentor platform: the mentor portal and staff admin call an applicant API and an LMS API, each with its own Postgres schema, and a worker claims jobs from the learning data. On the right, outside it: parent and sales apps call a core service, which calls the LMS API over an HTTP contract; a Meet extension sends attendance to the LMS API; the worker drives Google Calendar and Meet.',
            caption: 'Simplified. Green: the platform I work on. Dashed boxes: systems outside it.',
            width: 760,
            height: 380,
            groups: [
              { label: 'mentor platform', x: 20, y: 20, w: 310, h: 345, tone: 'accent' },
              { label: 'company platform (other teams)', x: 400, y: 20, w: 340, h: 175 },
            ],
            nodes: [
              {
                id: 'front',
                label: 'Mentor portal · Staff admin',
                sub: 'Next.js',
                x: 40,
                y: 45,
                w: 270,
                h: 48,
              },
              {
                id: 'appApi',
                label: 'Applicant API',
                sub: 'Express',
                x: 40,
                y: 135,
                w: 125,
                h: 48,
              },
              {
                id: 'lmsApi',
                label: 'LMS API',
                sub: 'Express · OpenAPI',
                x: 185,
                y: 135,
                w: 125,
                h: 48,
              },
              {
                id: 'recDb',
                label: 'Recruitment',
                sub: 'Postgres schema',
                x: 40,
                y: 220,
                w: 125,
                h: 48,
              },
              {
                id: 'lmsDb',
                label: 'Learning',
                sub: 'Postgres schema',
                x: 185,
                y: 220,
                w: 125,
                h: 48,
              },
              {
                id: 'worker',
                label: 'Worker',
                sub: 'job queues in Postgres',
                x: 40,
                y: 300,
                w: 270,
                h: 48,
                tone: 'accent',
              },
              {
                id: 'apps',
                label: 'Parent and sales apps',
                x: 420,
                y: 45,
                w: 300,
                h: 40,
                tone: 'muted',
              },
              {
                id: 'core',
                label: 'Core service',
                sub: 'sales, subscriptions, families',
                x: 420,
                y: 120,
                w: 300,
                h: 52,
                tone: 'muted',
              },
              {
                id: 'ext',
                label: 'Meet extension',
                sub: 'in the mentor’s browser',
                x: 420,
                y: 215,
                w: 300,
                h: 48,
                tone: 'muted',
              },
              {
                id: 'google',
                label: 'Google Calendar & Meet',
                sub: 'events, Meet links, presence',
                x: 420,
                y: 300,
                w: 300,
                h: 48,
                tone: 'muted',
              },
            ],
            edges: [
              { from: 'front', to: 'appApi' },
              { from: 'front', to: 'lmsApi' },
              { from: 'appApi', to: 'recDb' },
              { from: 'lmsApi', to: 'lmsDb' },
              { from: 'worker', to: 'lmsDb', label: 'claims jobs', labelAt: [262, 284] },
              { from: 'apps', to: 'core' },
              { from: 'core', to: 'lmsApi', label: 'HTTP contract', labelAt: [365, 152] },
              { from: 'ext', to: 'lmsApi', label: 'attendance', labelAt: [372, 212] },
              { from: 'worker', to: 'google', label: 'jobs' },
            ],
          },
        },
        {
          heading: 'Architecture',
          body: [
            'Five apps and three shared packages in one pnpm monorepo, deployed as six services. Two backends each own one Postgres schema. The frontends never touch a database. One worker runs every background queue, and the queues are tables in Postgres.',
          ],
          diagram: {
            id: 'tc-arch',
            alt: 'Architecture diagram. The mentor portal and the staff admin both call the applicant API and the LMS API, which talk to each other over HTTP. Other services reach the LMS API over HTTP only. The applicant API owns the recruitment schema and the LMS API owns the learning schema; a migrator alone changes the learning schema. One worker claims jobs from the learning schema and drives Google Calendar and Meet, email and the in-app bell.',
            caption: 'Six services: two frontends, two APIs, the migrator and the worker.',
            width: 760,
            height: 420,
            nodes: [
              {
                id: 'portal',
                label: 'Mentor portal',
                sub: 'Next.js · applicants and mentors',
                x: 20,
                y: 20,
                w: 220,
                h: 52,
              },
              {
                id: 'admin',
                label: 'Staff admin',
                sub: 'Next.js · recruiting, classes, pay',
                x: 270,
                y: 20,
                w: 220,
                h: 52,
              },
              {
                id: 'appApi',
                label: 'Applicant API',
                sub: 'Express · lifecycle, roles',
                x: 20,
                y: 125,
                w: 220,
                h: 52,
              },
              {
                id: 'lmsApi',
                label: 'LMS API',
                sub: 'Express · OpenAPI contracts',
                x: 270,
                y: 125,
                w: 220,
                h: 52,
              },
              {
                id: 'others',
                label: 'Other services',
                sub: 'core service, Meet extension,\nparent app',
                x: 540,
                y: 119,
                w: 200,
                h: 64,
                tone: 'muted',
              },
              {
                id: 'recDb',
                label: 'Recruitment schema',
                sub: 'lifecycle, events, permissions',
                x: 20,
                y: 230,
                w: 220,
                h: 52,
              },
              {
                id: 'lmsDb',
                label: 'Learning schema',
                sub: 'classes, sessions, evidence, pay',
                x: 270,
                y: 230,
                w: 220,
                h: 52,
              },
              {
                id: 'migrator',
                label: 'Migrator',
                sub: 'runs once per deploy, then exits',
                x: 540,
                y: 230,
                w: 200,
                h: 52,
              },
              {
                id: 'worker',
                label: 'Worker',
                sub: 'one process, every queue: calendar, evidence, notices, ops',
                x: 20,
                y: 340,
                w: 470,
                h: 52,
              },
              {
                id: 'google',
                label: 'Google Calendar & Meet',
                x: 540,
                y: 322,
                w: 200,
                h: 40,
                tone: 'muted',
              },
              {
                id: 'mail',
                label: 'Email + in-app bell',
                x: 540,
                y: 372,
                w: 200,
                h: 40,
                tone: 'muted',
              },
            ],
            edges: [
              { from: 'portal', to: 'appApi' },
              { from: 'portal', to: 'lmsApi' },
              { from: 'admin', to: 'appApi' },
              { from: 'admin', to: 'lmsApi' },
              { from: 'appApi', to: 'lmsApi', both: true },
              { from: 'others', to: 'lmsApi', label: 'HTTP only', labelAt: [515, 112] },
              { from: 'appApi', to: 'recDb' },
              { from: 'lmsApi', to: 'lmsDb' },
              { from: 'migrator', to: 'lmsDb', label: 'DDL', labelAt: [515, 246] },
              {
                from: 'worker',
                to: 'lmsDb',
                via: [[380, 340]],
                label: 'SKIP LOCKED',
                labelAt: [380, 311],
              },
              { from: 'worker', to: 'google' },
              { from: 'worker', to: 'mail' },
            ],
          },
        },
        {
          heading: 'One owner per database',
          points: [
            'Each service connects only to the data it owns. Reads and writes across domains go through an HTTP contract owned by the other service, keyed by stable ids.',
            'A CI check fails the build when a service gains direct access to another service’s database.',
            'Only a dedicated migrator holds the right to change the schema. It applies the ordered migrations once and exits; the other services wait until the migration they need exists, so services can deploy in any order.',
            'The schema location comes from configuration, so moving the data to a new Postgres provider, or running two environments side by side, was a configuration change.',
          ],
        },
        {
          heading: 'Background work without a message broker',
          body: [
            'Most background work starts from a row written in the same database, so the queues are Postgres tables too. Every queue follows one pattern: claim a batch with FOR UPDATE SKIP LOCKED, take back a claim whose lock is too old, retry on a schedule, and stop at a dead state that a person can inspect.',
            'I built the mentor notice queue: email plus an in-app bell when a class is assigned, changes teacher, is cancelled or is about to end. It does not touch any code that writes schedules. It reads the session event log a little behind real time and re-reads a short window in case a long transaction committed late. Each notice has a dedupe key, so reading the same event twice is harmless.',
          ],
          diagram: {
            id: 'tc-notices',
            alt: 'Data flow of the notice queue. Schedule changes from the admin, the APIs and scripts land in the session event log. A notice reader follows the log with a cursor and a re-read window and writes notice jobs with a unique dedupe key. The worker claims jobs with SKIP LOCKED and sends email with the same idempotency key on every attempt, plus an in-app bell. A failed job waits and goes back to the queue; after a fixed number of attempts it is marked dead for a person to inspect.',
            caption:
              'Green: the parts I built. Nothing on the write path of a schedule change waits for a notice.',
            width: 815,
            height: 350,
            nodes: [
              {
                id: 'writers',
                label: 'Schedule changes',
                sub: 'admin, APIs, scripts',
                x: 20,
                y: 20,
                w: 160,
                h: 52,
              },
              {
                id: 'log',
                label: 'Session event log',
                sub: 'one row per change',
                x: 200,
                y: 20,
                w: 160,
                h: 52,
              },
              {
                id: 'reader',
                label: 'Notice reader',
                sub: 'cursor + re-read window',
                x: 380,
                y: 20,
                w: 170,
                h: 52,
                tone: 'accent',
              },
              {
                id: 'jobs',
                label: 'Notice jobs',
                sub: 'unique dedupe key',
                x: 580,
                y: 20,
                w: 160,
                h: 52,
                tone: 'accent',
              },
              {
                id: 'worker',
                label: 'Worker',
                sub: 'claim with SKIP LOCKED',
                x: 580,
                y: 140,
                w: 160,
                h: 52,
                tone: 'accent',
              },
              {
                id: 'email',
                label: 'Email',
                sub: 'same idempotency key',
                x: 380,
                y: 122,
                w: 170,
                h: 48,
                tone: 'muted',
              },
              { id: 'bell', label: 'In-app bell', x: 380, y: 192, w: 170, h: 40, tone: 'muted' },
              {
                id: 'retry',
                label: 'Retry later',
                sub: 'backoff: minutes to hours',
                x: 580,
                y: 270,
                w: 160,
                h: 52,
              },
              {
                id: 'dead',
                label: 'Dead',
                sub: 'kept for a person to inspect',
                x: 320,
                y: 270,
                w: 170,
                h: 52,
              },
            ],
            edges: [
              { from: 'writers', to: 'log' },
              { from: 'log', to: 'reader' },
              { from: 'reader', to: 'jobs' },
              { from: 'jobs', to: 'worker', label: 'claim' },
              { from: 'worker', to: 'email' },
              { from: 'worker', to: 'bell' },
              { from: 'worker', to: 'retry', label: 'failed' },
              {
                from: 'retry',
                to: 'jobs',
                via: [
                  [778, 296],
                  [778, 46],
                ],
                label: 'when due',
                labelAt: [778, 170],
              },
              { from: 'retry', to: 'dead', label: 'max tries', dashed: true },
            ],
          },
          points: [
            'Retries back off from minutes to hours; after a fixed number of attempts the job is marked dead.',
            'A provider quota error waits for the next quota window without using up an attempt.',
            'Every attempt sends the same email idempotency key, so a worker that crashes after sending cannot mail twice.',
          ],
          code: {
            caption: 'Claiming jobs from a Postgres queue (simplified)',
            code: `UPDATE job SET status = 'processing', locked_at = now(), locked_by = $worker
WHERE id IN (
  SELECT id FROM job
  WHERE (status IN ('pending', 'failed') AND available_at <= now())
     OR (status = 'processing' AND locked_at < now() - interval '10 minutes')
  ORDER BY available_at, id
  LIMIT $limit
  FOR UPDATE SKIP LOCKED
)
RETURNING id, kind, dedupe_key, attempt_count;`,
          },
        },
        {
          heading: 'A session, end to end',
          body: [
            'Each step writes facts, and the next step reads them. No step calls an outside service in the middle of a user request.',
          ],
          flow: [
            {
              title: 'Schedule',
              detail:
                'Staff create a class and its sessions; each session stores the policy version in force',
            },
            {
              title: 'Calendar',
              detail:
                'A queued job creates the calendar event and Meet link; an idempotency key stops duplicates on retry',
            },
            {
              title: 'Evidence',
              detail: 'Jobs read Meet presence and recordings on a fixed schedule, then stop',
            },
            {
              title: 'Attendance',
              detail:
                'The mentor marks the roster; the Meet extension fills only marks nobody has set',
            },
            {
              title: 'Report',
              detail:
                'Group classes need full attendance and ratings before the report can be sent',
            },
            {
              title: 'Pay',
              detail:
                'Pay and penalties come from the session’s policy version; mentors can appeal',
            },
          ],
        },
        {
          heading: 'The mentor lifecycle',
          body: [
            'The mentor lifecycle has 14 states in use and 39 allowed transitions. One function performs every move: it updates the mentor, writes a transition and an event in one transaction, needs a reason, and never lets an AI recommendation change a state on its own. I added the rule that limits where each onboarding state can be entered from.',
            'About 60% of transitions happen without staff action, and the median applicant is ready to teach about 10 days after applying.',
          ],
          diagram: {
            id: 'tc-lifecycle',
            alt: 'The mentor lifecycle, simplified. Apply, then an AI interview, group training with a test, and a mock lesson; then contract, profile, launch and active. Any step before active can end in rejected or withdrawn, with a 30-day pool for re-applying. An active mentor can move to and from paused, on leave, restricted or suspended.',
            caption: 'Simplified: the real lifecycle has more states between these steps.',
            width: 760,
            height: 330,
            nodes: [
              {
                id: 'apply',
                label: 'Apply',
                sub: 'form, CV, intro video',
                x: 20,
                y: 20,
                w: 165,
                h: 52,
              },
              {
                id: 'interview',
                label: 'AI interview',
                sub: 'about 10 minutes',
                x: 205,
                y: 20,
                w: 165,
                h: 52,
              },
              {
                id: 'training',
                label: 'Training + test',
                sub: 'group session on Meet',
                x: 390,
                y: 20,
                w: 165,
                h: 52,
              },
              {
                id: 'mock',
                label: 'Mock lesson',
                sub: '45-minute trial',
                x: 575,
                y: 20,
                w: 165,
                h: 52,
              },
              {
                id: 'contract',
                label: 'Contract',
                sub: 'contract and ID',
                x: 575,
                y: 135,
                w: 165,
                h: 52,
              },
              {
                id: 'profile',
                label: 'Profile',
                sub: 'payment, profile, hours',
                x: 390,
                y: 135,
                w: 165,
                h: 52,
              },
              {
                id: 'launch',
                label: 'Launch',
                sub: 'staff sign-off',
                x: 205,
                y: 135,
                w: 165,
                h: 52,
              },
              {
                id: 'active',
                label: 'Active',
                sub: 'teaching',
                x: 20,
                y: 135,
                w: 165,
                h: 52,
                tone: 'accent',
              },
              {
                id: 'paused',
                label: 'Paused · on leave',
                sub: 'restricted, suspended',
                x: 20,
                y: 255,
                w: 165,
                h: 52,
                tone: 'muted',
              },
              {
                id: 'out',
                label: 'Rejected or withdrawn',
                sub: '30-day pool, then re-apply',
                x: 390,
                y: 255,
                w: 350,
                h: 52,
                tone: 'muted',
              },
            ],
            edges: [
              { from: 'apply', to: 'interview' },
              { from: 'interview', to: 'training' },
              { from: 'training', to: 'mock' },
              { from: 'mock', to: 'contract' },
              { from: 'contract', to: 'profile' },
              { from: 'profile', to: 'launch' },
              { from: 'launch', to: 'active' },
              { from: 'active', to: 'paused', both: true, dashed: true },
              {
                from: 'profile',
                to: 'out',
                via: [[472, 255]],
                dashed: true,
                label: 'from any earlier step',
                labelAt: [565, 221],
              },
            ],
          },
        },
        {
          heading: 'Rules stored as data',
          diagram: {
            id: 'tc-pay',
            alt: 'Data flow of mentor pay. The session with its policy version, the attendance from the roster and Meet evidence, and versioned violations feed the pay rules, one module per program. The rules produce pay lines stored as integer minor units with a currency. The mentor sees each line on the earnings page and can appeal one; staff review the appeal and adjust the pay lines.',
            caption:
              'Green: the rule modules. Every input is a stored fact, so pay can be recomputed and explained.',
            width: 760,
            height: 330,
            nodes: [
              {
                id: 'session',
                label: 'Session',
                sub: 'keeps its policy version',
                x: 20,
                y: 20,
                w: 200,
                h: 52,
              },
              {
                id: 'attend',
                label: 'Attendance',
                sub: 'roster + Meet evidence',
                x: 20,
                y: 95,
                w: 200,
                h: 52,
              },
              {
                id: 'viol',
                label: 'Violations',
                sub: 'versioned types',
                x: 20,
                y: 170,
                w: 200,
                h: 52,
              },
              {
                id: 'rules',
                label: 'Pay rules',
                sub: 'one module per program',
                x: 290,
                y: 95,
                w: 180,
                h: 52,
                tone: 'accent',
              },
              {
                id: 'lines',
                label: 'Pay lines',
                sub: 'integer minor units + currency',
                x: 540,
                y: 95,
                w: 200,
                h: 52,
              },
              {
                id: 'earn',
                label: 'Earnings page',
                sub: 'the mentor sees each line',
                x: 540,
                y: 260,
                w: 200,
                h: 52,
              },
              {
                id: 'appeal',
                label: 'Appeal',
                sub: 'the mentor disputes a line',
                x: 290,
                y: 260,
                w: 180,
                h: 52,
              },
              {
                id: 'review',
                label: 'Staff review',
                sub: 'decide, then confirm',
                x: 20,
                y: 260,
                w: 200,
                h: 52,
              },
            ],
            edges: [
              { from: 'session', to: 'rules' },
              { from: 'attend', to: 'rules' },
              { from: 'viol', to: 'rules' },
              { from: 'rules', to: 'lines' },
              { from: 'lines', to: 'earn' },
              { from: 'earn', to: 'appeal' },
              { from: 'appeal', to: 'review' },
              {
                from: 'review',
                to: 'lines',
                via: [
                  [120, 241],
                  [600, 241],
                ],
                label: 'adjusts',
                dashed: true,
              },
            ],
          },
          points: [
            'Program policies have effective date ranges, and the database rejects overlapping ranges. A session keeps the policy version it was scheduled under, so a new pay rule never changes old pay.',
            'Penalties are violation types with their own versions, and money is stored as integer minor units with a currency code.',
            'Permissions are named resource.action with a risk level, and roles are only sets of permissions, so access changes need no deploy. A staff route not bound to a permission returns 403, and role changes are written to an audit log.',
          ],
        },
        {
          heading: 'Built to grow',
          points: [
            'New program: rows that set capacity, duration, schedule rules and pay, not a code branch.',
            'New pay rule or penalty: a new policy version or violation type; old sessions keep their old rules.',
            'New market: market rows with their own prices and pay.',
            'New background job: a queue table and the same claim pattern, behind its own flag.',
            'New notice kind: a mapping from lifecycle events to jobs, plus a template.',
            'New consumer service: an OpenAPI contract and an authenticated client, never a database credential.',
            'New staff permission or role: a catalog entry and a route binding.',
            'New language for the mentor portal: one more locale folder next to Vietnamese and English.',
          ],
        },
        {
          heading: 'Changing it safely',
          points: [
            'Every change that touches data gets a written impact note: who writes and reads the tables, the flags, the rollout and the rollback. CI rejects a data-sensitive change without one. I wrote about 50 of them.',
            'Risky behaviour ships behind a flag that is off by default, and fake side effects are refused in production.',
            'Cross-repo features roll out in order. For schedule-change notices I added the endpoint and its contract in the core service, a gateway route, then the caller behind a flag. If the core service fails or is slow, the schedule change still goes through and the error is logged.',
            'Tests in layers: pure-function unit tests, integration tests against a real Postgres, tests named after requirement documents, and Playwright end-to-end tests.',
            'Schema changes are additive. Old columns stay until a later cleanup migration, and fixes go forward rather than down.',
          ],
        },
        {
          heading: 'What I built',
          points: [
            'The mentor notice queue, its migrations and worker stage, and the cross-repo schedule and pause notices.',
            'Most of the applicant funnel and mentor portal: the new applicant flow, training and mock-call booking, the teaching schedule with Google Calendar sync, earnings, AI-assisted session reports, lesson plans, and the portal in Vietnamese and English.',
            'Trainer reminders and co-host alerts, with unique indexes on the event log so an alert is sent once even with several API replicas.',
            'Group-class rules: matching Meet rooms to the exact class occurrence instead of guessing, the attendance gate before reports, and attendance rate by class and teacher.',
            'The move from Neon to Supabase with both environments usable, the move from Cloudinary to Google Cloud Storage, and N+1 query and streaming fixes.',
          ],
        },
      ],
      tradeOffs: [
        {
          decision: 'Job queues in Postgres instead of Redis or a broker',
          why: 'The jobs come from rows in the same database, and the team runs a small set of managed services.',
          gain: 'A job is created in the same transaction as the fact behind it, and anyone can inspect a queue with SQL',
          cost: 'The worker polls, so work starts seconds to a minute late, and throughput is bounded by the database',
        },
        {
          decision: 'Notices read the event log instead of hooking every writer',
          why: 'Schedules change from several apps and scripts; changing all of them was risky.',
          gain: 'Every entry point is covered without touching it',
          cost: 'Notices arrive a few minutes late, and the re-read window only works because of dedupe keys',
        },
        {
          decision: 'A separate migrator that alone can change the schema',
          why: 'Running services should not be able to change the schema, and services deploy in no fixed order.',
          gain: 'Least privilege, and services can deploy in any order because they wait for the migration they need',
          cost: 'One more service, and deploys can wait while migrations run',
        },
        {
          decision: 'HTTP contracts between services instead of shared SQL',
          why: 'A database credential lets a service skip the owner’s authorization, transactions and audit.',
          gain: 'Each schema can change behind its contract, and the boundary is enforced in CI',
          cost: 'More latency and more failure cases to handle; a few shared reads remain as recorded exceptions',
        },
      ],
      status: {
        heading: 'Status',
        body: [
          'In production: the applicant funnel, the mentor portal, staff tools, the LMS API and the worker. Recent changes ship behind flags and roll out one by one.',
          'The data model is mid-migration: programs move to the new model one at a time, with a full payroll cycle of old and new calculations side by side before each switch. At launch, 11 of 45 mentors said the portal matched their pay; making pay explainable is the goal of that work.',
        ],
      },
    },
  },
  {
    slug: 'su-pha',
    cover: {
      id: 'cover-su-pha',
      alt: 'Two people linked through their nearest common ancestor in a graph.',
      width: 480,
      height: 210,
      nodes: [
        {
          id: 'root',
          label: 'common ancestor',
          sub: 'source + confidence',
          x: 155,
          y: 22,
          w: 170,
          h: 54,
          tone: 'accent',
        },
        { id: 'a1', label: 'parent', x: 70, y: 105, w: 110, h: 34 },
        { id: 'b1', label: 'parent', x: 300, y: 105, w: 110, h: 34 },
        { id: 'a', label: 'person A', x: 25, y: 165, w: 120, h: 34 },
        { id: 'b', label: 'person B', x: 335, y: 165, w: 120, h: 34 },
      ],
      edges: [
        { from: 'root', to: 'a1' },
        { from: 'root', to: 'b1' },
        { from: 'a1', to: 'a' },
        { from: 'b1', to: 'b' },
        { from: 'a', to: 'b', dashed: true, both: true, label: 'how related?' },
      ],
    },
    title: 'Sử Phả: a knowledge graph of history',
    ogTitle: 'A knowledge graph of history',
    tagline:
      'People, dynasties and events as a sourced graph: who descends from whom, who succeeded whom, and how sure we are.',
    year: '2026',
    role: 'Solo: design, data model, API, web, admin, CI/CD',
    stack: [
      'TypeScript',
      'PostgreSQL',
      'Drizzle',
      'Express',
      'Next.js',
      'React',
      'Vite',
      'React Flow',
      'Docker',
      'GitHub Actions',
    ],
    highlights: [
      'Every fact carries a source and a confidence level; when sources disagree, both are shown.',
      'Kinship inference and a bounded shortest-paths search between any two people, written as pure functions with golden tests.',
      'pnpm monorepo of API, public site and admin app; CI runs 230 tests against a real Postgres and builds three Docker images.',
    ],
    links: [{ label: 'Source', href: `${GH}/lineagraph` }],
    caseStudy: {
      summary:
        'History is usually taught as a timeline, which hides the structure that explains it: families, successions, alliances. Sử Phả stores history as a graph instead, and treats uncertainty as data: each relationship has a source, a confidence level and, where historians disagree, a note saying so.',
      metrics: [
        { value: '3 + 2', label: 'apps and shared packages' },
        { value: '230', label: 'tests, run in CI on a real Postgres' },
        { value: '10', label: 'additive migrations' },
        { value: '3', label: 'Postgres schemas: kg, history, learning' },
      ],
      sections: [
        {
          heading: 'The problem',
          body: [
            'Questions like "how is this king related to that one?" or "who ruled between these two dates?" are hard to answer from books, because the answer is spread over many pages and the sources do not always agree. Dates are often approximate ("around 1010", "before 1225") and people go by several names: a birth name, a temple name, a posthumous name, a reign name.',
            'I wanted a site where you can walk along those relationships, see where each fact comes from, and never be shown a guess as if it were certain.',
          ],
        },
        {
          heading: 'Architecture',
          body: [
            'A pnpm monorepo with three deployable apps and two shared packages. The core package owns the schema, the migrations and the graph algorithms, so the API, the public site and the admin app all use the same rules.',
          ],
          flow: [
            { title: 'web · admin', detail: 'Next.js public site, Vite + React editor' },
            { title: 'api', detail: 'Express: auth, rate limits, validation' },
            { title: 'core', detail: 'schema, services, graph algorithms' },
            { title: 'PostgreSQL', detail: 'kg · history · learning' },
          ],
          pre: `apps/
  api/     Express REST API: public reads, admin-only writes
  web/     Next.js public site: people, polities, events,
           timelines, graphs, "how are A and B related?"
  admin/   Vite + React admin for editing the data
packages/
  core/    Drizzle schema, migrations, services, graph algorithms
  ui/      design tokens and graph components (no Next or Vite)`,
        },
        {
          heading: 'Data model',
          body: [
            'The database has three Postgres schemas with separate jobs. kg is the domain-free core: identity, names, sources, citations, fuzzy dates and relations. history holds what only history needs: people, polities, tenures, places, events. learning (designed, not built yet) only references kg node ids.',
          ],
          points: [
            'One supertype table (kg.node) plus a table per kind sharing its primary key, so names, sources and citations are written once while domain rules stay real foreign keys and CHECK constraints.',
            'Registry tables instead of Postgres ENUMs: a new relationship type, name kind or calendar is an INSERT, not a migration.',
            'Relationship types know their inverse and whether they are symmetric, so only one direction is stored; is_acyclic types are checked for cycles with a recursive CTE.',
            'Dates are ranges with a precision, not single days, so "around 1010" and "before 1225" are stored as what they are.',
            'No hard deletes: duplicates are merged with a redirect, because old ids may already be linked from elsewhere.',
            'Migrations are additive only (expand, migrate, contract), and CI applies all of them to an empty database on every push.',
          ],
        },
        {
          heading: 'Finding how two people are related',
          body: [
            'The "how are A and B related?" page lists the cheapest chains of relationships between two nodes. A family or political relation costs 1 and holding an office costs 2, so a chain through a shared throne ranks below a chain through a shared parent. Around a hub, such as a king with dozens of relatives, a naive depth-first search explodes, so the search is pruned with exact distances.',
          ],
          points: [
            'First, a bucketed Dijkstra (Dial’s algorithm, since costs are small integers) computes the true remaining cost from every node to the target, within the cost limit.',
            'Then a depth-first search walks simple paths from the source and cuts any branch whose cost so far plus the remaining cost exceeds the budget: the bound is exact, so no branch that could still finish is cut.',
            'The budget starts at the cheapest possible chain and rises one step at a time, like IDA*, so short chains come first and long detours are never enumerated. A visit cap marks the result as truncated instead of hanging.',
          ],
          code: {
            caption: 'packages/core/src/relations/pathfinder.ts (excerpt)',
            href: `${GH}/lineagraph/blob/main/packages/core/src/relations/pathfinder.ts`,
            code: `/** Cheapest cost from every node to \`targetId\` (only nodes within \`maxCost\`), by bucketed Dijkstra. */
function costsTo(adjacency, targetId, maxCost, includeDisputed) {
  const dist = new Map([[targetId, 0]]);
  const buckets = Array.from({ length: maxCost + 1 }, () => []);
  buckets[0].push(targetId);
  for (let c = 0; c <= maxCost; c++) {
    for (const id of buckets[c]) {
      if (dist.get(id) !== c) continue;
      for (const step of adjacency.get(id) ?? []) {
        if (step.disputed && !includeDisputed) continue;
        const next = c + step.cost;
        if (next > maxCost || next >= (dist.get(step.toId) ?? Infinity)) continue;
        dist.set(step.toId, next);
        buckets[next].push(step.toId);
      }
    }
  }
  return dist;
}`,
          },
        },
        {
          heading: 'Naming the relationship',
          points: [
            'Kinship: finds the nearest common ancestor and how many generations each person is below it, then names the relationship. It knows the Vietnamese terms (paternal and maternal sides, older and younger uncles and aunts) and falls back to neutral terms for families outside Vietnamese culture, where a Vietnamese word would claim a distinction that family’s language does not make.',
            'Family-tree layout: places people by generation and routes the connecting lines so that no line crosses another person’s box and unrelated lines do not overlap.',
            'Both are pure functions with golden tests, so they can be checked without a database.',
          ],
        },
        {
          heading: 'Running it in production',
          points: [
            'CI on every push: lint, format, type check, WCAG colour contrast in light and dark themes, migrate and seed a real Postgres, tests, build, dependency audit, and a build of each Docker image.',
            'Railway deploys main only after CI passes.',
            'Admin sessions expire after 30 minutes and can be revoked; logins are rate-limited per address and per account; expensive endpoints have their own limits.',
            'The app refuses to start in production without complete configuration; /health checks the database; shutdown is graceful; logs are JSON with a request id.',
            'Backup and restore scripts, an operations runbook, and a smoke-test script for a fresh deploy.',
          ],
        },
      ],
      tradeOffs: [
        {
          decision: 'One generic relation table instead of a table per relationship',
          why: 'The first version had dedicated parentage and marriage tables. Adding teachers, rivals or regents would have meant a new table and new code each time, so a migration moved everything into kg.relation.',
          gain: 'A new relationship type is data, added from the admin app',
          cost: 'Rules a dedicated table would enforce (no cycles in parentage) move into service code and a recursive CTE',
        },
        {
          decision: 'Graph algorithms in TypeScript, not SQL',
          why: 'Kinship naming and path ranking have many edge cases; they need tests that are fast and readable.',
          gain: 'Golden tests without a database; the same code runs in the API and in tests',
          cost: 'The relevant subgraph is loaded into memory first, so searches are bounded by cost and by a visit cap',
        },
      ],
      status: {
        heading: 'Status',
        body: [
          'Working: the public site, the admin app and the API, with sources and confidence on every fact. Next: a review queue for submitted data, spaced-repetition learning on top of the graph, bulk import from Wikidata, images and maps.',
        ],
      },
    },
  },
  {
    slug: 'recovery-wallet',
    cover: {
      id: 'cover-recovery-wallet',
      alt: 'A guardian produces a zero-knowledge proof, which the wallet contract checks against stored hashes.',
      width: 480,
      height: 210,
      nodes: [
        {
          id: 'guardian',
          label: 'Guardian',
          sub: 'stays private',
          x: 18,
          y: 78,
          w: 122,
          h: 54,
          tone: 'muted',
        },
        {
          id: 'proof',
          label: 'zk-SNARK',
          sub: '~2 s to prove',
          x: 179,
          y: 78,
          w: 122,
          h: 54,
          tone: 'accent',
        },
        { id: 'wallet', label: 'Wallet', sub: 'stores hashes', x: 340, y: 78, w: 122, h: 54 },
      ],
      edges: [
        { from: 'guardian', to: 'proof' },
        { from: 'proof', to: 'wallet' },
      ],
    },
    title: 'Wallet recovery with private guardians',
    tagline:
      'Master’s thesis: an ERC-4337 smart-contract wallet that guardians can recover without their identities ever appearing on-chain.',
    role: 'Solo: research, circuit, contracts, bundler, wallet UI',
    stack: ['Solidity', 'ERC-4337', 'Circom', 'snarkjs', 'Poseidon', 'BabyJubJub', 'wagmi'],
    highlights: [
      'The wallet stores only Poseidon hashes of its guardians; each guardian proves with a zk-SNARK that they hold one of them.',
      '19,311-constraint circuit: about 2 s to prove on a laptop, about 272k gas to verify on-chain.',
      'Contracts, a bundler and a wallet UI, measured on a local chain and on BSC testnet.',
    ],
    links: [
      { label: 'Thesis', href: 'https://experiment.peter-present.xyz/blog/master-thesis' },
      { label: 'Contracts', href: `${GH}/account-abstraction-contract` },
      { label: 'Bundler', href: `${GH}/bundler` },
      { label: 'Wallet UI', href: `${GH}/account-abstraction-app` },
    ],
    caseStudy: {
      summary:
        'An ordinary Ethereum account is one private key: lose it and the funds are gone. Social recovery lets a group of guardians restore access, but in the usual design the guardians are listed on-chain and sign in public, so anyone can see who protects a wallet and whom to phish or pressure. This thesis keeps the guardians private and still verifies everything on-chain.',
      metrics: [
        { value: '19,311', label: 'non-linear constraints in the guardian circuit' },
        { value: '~2.0 s', label: 'average proof generation (M1 Pro)' },
        { value: '~272k', label: 'gas to verify one proof on BSC testnet' },
        { value: '3', label: 'repositories: contracts, bundler, UI' },
      ],
      sections: [
        {
          heading: 'Approach',
          body: [
            'The wallet is an ERC-4337 smart-contract account, so its recovery rules live in code rather than in a single key, and it works without changes to the consensus protocol. Instead of guardian addresses it stores their hashes. A guardian approves a recovery by proving, in zero knowledge, that they know a key whose hash is on the list and that they signed the new owner’s address with it.',
          ],
          flow: [
            { title: 'Guardian signs', detail: 'EdDSA on BabyJubJub, over the new owner address' },
            { title: 'Proof', detail: 'Circom circuit, generated with snarkjs' },
            { title: 'Bundler', detail: 'UserOperation to the EntryPoint' },
            { title: 'Wallet contract', detail: 'verifier checks the proof against stored hashes' },
            { title: 'Threshold met', detail: 'ownership change is unlocked' },
          ],
        },
        {
          heading: 'The circuit',
          points: [
            'Inputs: a fixed-size message, the guardian’s public key, and the R and S parts of an EdDSA signature. None of them are public.',
            'Outputs: the Poseidon hash of the guardian’s key, an increment value, and the new owner address taken from the signed 256-bit message. The contract compares the hash with its stored list.',
            'Built with circomlib’s EdDSAVerifier and Poseidon; circom compiles it to WebAssembly and R1CS, and snarkjs exports a Solidity verifier contract.',
            'Before choosing Poseidon and BabyJubJub, the thesis compares hash functions and curves by how cheap they are inside a circuit: a hash or curve that is cheap on a CPU can cost far more constraints.',
          ],
        },
        {
          heading: 'Measurements',
          body: [
            'Proof timings were measured on a MacBook M1 Pro (16 GB). Gas was measured on a local Hardhat network and on BSC testnet (3 December 2024); the testnet figures are below.',
          ],
          points: [
            'Circuit: 19,311 non-linear and 817 linear constraints, 21,131 wires; witness 660 KB, constraint file 3.97 MB.',
            'Proof generation 2,047 ms on average; verification 14.9 ms.',
            'First transfer, which also deploys the account: 288,088 gas. A later transfer: 96,942 gas.',
            'Deploying the guardian contract: 2,854,890 gas. Verifying one guardian proof: 272,074 gas.',
          ],
        },
      ],
      tradeOffs: [
        {
          decision: 'Hashes and zero-knowledge proofs instead of a public guardian list',
          why: 'A public guardian list tells an attacker exactly whom to target, and public signatures show who trusts whom.',
          gain: 'Guardian identities never appear on-chain',
          cost: 'About 2 s of proving per guardian and about 272k gas per verification',
        },
        {
          decision: 'Circuit-friendly cryptography (Poseidon, EdDSA on BabyJubJub)',
          why: 'Verifying keccak and an Ethereum ECDSA signature inside a circuit takes far more constraints.',
          gain: 'A circuit small enough to prove in about 2 s on a laptop',
          cost: 'Guardians need a separate BabyJubJub key pair, not their Ethereum key',
        },
      ],
      status: {
        heading: 'Limits and next steps',
        body: [
          'A research prototype. The thesis names its main gap: only the current owner can submit the new owner address, so recovery works when a key is leaked or compromised but not when it is lost outright. The proposed fix lets anyone submit it, relying on guardians to approve only requests they trust. Future work: lower gas and latency, a paymaster, limits and delays on large transfers, and hiding transaction parameters with zero knowledge too.',
        ],
      },
    },
  },
  {
    slug: 'fantasy-world',
    title: 'Fantasy World',
    tagline:
      'A procedural world-map generator in the browser: plates, terrain, climate, rivers, peoples and nations from a single seed.',
    role: 'Solo',
    stack: ['TypeScript', 'Next.js', 'd3-delaunay', 'Web Workers', 'Three.js', 'Zustand'],
    highlights: [
      'Deterministic: the same seed and settings always produce the same world, guarded by tests.',
      'A five-stage pipeline: Voronoi mesh, plate tectonics and erosion, climate and rivers, population, nations.',
      'Runs in a Web Worker with a stage cache; 2D, isometric and 3D views.',
    ],
    links: [
      { label: 'Live', href: 'https://fantasy.peter-present.xyz/' },
      { label: 'Source', href: `${GH}/fantasy-world` },
    ],
    image: {
      src: '/work/fantasy-world.jpg',
      alt: 'A generated world map in the political view: ten nations in different colours, with rivers, capitals and a legend.',
      width: 1440,
      height: 900,
      caption: 'The political view of the world for the seed "portfolio".',
    },
    caseStudy: {
      summary:
        'Type a seed and get a complete world: terrain, rivers and lakes, climate and biomes, population, nations, provinces, peoples, capitals and trade hubs. Every stage is a simulation or a graph algorithm rather than painted noise, and the whole thing is deterministic.',
      metrics: [
        { value: '15,000', label: 'Voronoi cells per world by default' },
        { value: '5', label: 'pipeline stages, cached separately' },
        { value: '6', label: 'terrain presets, from archipelago to rifted' },
        { value: '96%', label: 'of capitals land on the main city (was 54%)' },
      ],
      sections: [
        {
          heading: 'The pipeline',
          body: [
            'Each stage takes the previous stage’s mesh and returns a new one, and reports progress to the UI.',
          ],
          flow: [
            { title: 'Mesh', detail: 'jittered points, Delaunay / Voronoi, Lloyd relaxation' },
            { title: 'Topography', detail: 'plates, noise, uplift, erosion' },
            { title: 'Hydrology', detail: 'climate, biomes, lakes, rivers' },
            { title: 'Population', detail: 'climate fitness, water access, cities' },
            { title: 'Geopolitics', detail: 'peoples, nations, provinces, capitals' },
          ],
          points: [
            'Mesh: one Lloyd relaxation pass moves points 70% of the way to their cell’s centroid, cutting the spread of cell areas from 0.19 to 0.14 (coefficient of variation) while keeping the map slightly irregular.',
            'Plates: 4 to 7 plates with random velocities; a breadth-first search over the mesh gives every cell its distance to the nearest boundary and that boundary’s kind, so convergent edges raise mountain belts and divergent ones open rifts.',
            'Sea level: elevations are re-scaled (order preserved) so each preset hits a target share of land. Before this, land swung from 10% to 53% between seeds; now it stays within about 3 points.',
            'Climate: three wind belts by latitude, moisture carried along the wind so windward slopes get rain and lee sides a rain shadow, then Whittaker-style biomes from temperature and aridity.',
            'Nations: a Dijkstra-style flood from all seeds at once, where crossing a river, a ridge or into another people costs extra, so borders tend to follow geography and peoples without being forced to.',
          ],
        },
        {
          heading: 'Rivers that always reach somewhere',
          body: [
            'Raw terrain has pits that would trap water. A priority-flood fills them first: starting from the coast and always expanding from the lowest cell, every neighbour is raised to at least the current height plus a small epsilon, so every land cell ends with a way down to the sea. Flow is then accumulated from high to low, rivers are traced from their sources, later rivers join earlier ones at confluences, and each gets a Strahler order.',
            'Tests check the invariants: every river ends at the sea, a lake, another river or the map edge.',
          ],
          code: {
            caption: 'src/services/hydrology/river/flow.ts (excerpt)',
            href: `${GH}/fantasy-world/blob/main/src/services/hydrology/river/flow.ts`,
            code: `// Seed the heap with land cells on the coast, then always grow from the lowest.
while (heap.size > 0) {
  const current = heap.pop();
  for (const neighborId of cells[current].neighbors) {
    if (isLand[neighborId] === 0 || queued[neighborId] === 1) continue;
    queued[neighborId] = 1;
    const floor = filled[current] + epsilon;
    if (filled[neighborId] < floor) {
      filled[neighborId] = floor; // raise the pit: water can now flow out
      raisedCells += 1;
    }
    heap.push(neighborId, filled[neighborId]);
  }
}`,
          },
        },
        {
          heading: 'Determinism, and a bug only a JIT could cause',
          body: [
            'All randomness goes through one seeded generator (an FNV-1a hash of the seed feeding an LCG), and loops and sort comparators have fixed tie-breaks. Even so, a reload test was flaky: the same seed sometimes gave a different world.',
            'The cause was a shuffle written as sort(() => random() - 0.5). A random comparator is not a valid ordering, so the result depends on the sort implementation, and Chrome’s Maglev JIT sorted differently from the interpreter. The fix was a proper seeded shuffle, and a guard test now fails if generation code calls Math.random() or sorts with a random comparator.',
          ],
        },
        {
          heading: 'Keeping the page responsive',
          points: [
            'Generation runs in a Web Worker that posts stage progress; d3-delaunay objects cannot be cloned across threads, so the main thread rebuilds them from the returned points.',
            'A cache keeps intermediate stages: changing only the number of nations re-runs geopolitics, not terrain and hydrology.',
            'Hover lookups are coalesced to one delaunay.find per animation frame; the 3D view is one merged vertex-coloured mesh, loaded only when opened.',
          ],
        },
      ],
      tradeOffs: [
        {
          decision: 'An irregular Voronoi mesh instead of a square grid',
          why: 'Square cells give blocky coasts and borders, and their neighbourhoods are not uniform.',
          gain: 'Natural-looking shapes, and a neighbour graph every algorithm can share',
          cost: 'Geometry work up front, and the mesh must be rebuilt on the main thread after each worker run',
        },
        {
          decision: 'Rivers and ridges as costs, not hard borders',
          why: 'Real borders often follow rivers and mountains, but not always.',
          gain: 'Borders follow geography and peoples without looking ruled',
          cost: 'Borders are harder to predict, so clean-up passes repair fragments and tiny nations',
        },
      ],
      status: {
        heading: 'Status',
        body: [
          'Live, with terrain painting, route finding between two points, shareable links and JSON export. The repository’s documents describe every stage and keep a list of the realism gaps still to fix, such as terrain that should come more fully from plate tectonics.',
        ],
      },
    },
  },
  {
    slug: 'decipher',
    title: 'Decipher',
    tagline:
      'A daily puzzle game: a new alien language every day, generated from the UTC date, with a built-in solver that proves every puzzle can be solved.',
    role: 'Solo',
    stack: ['TypeScript', 'React', 'Vite', 'Web Audio', 'Playwright'],
    highlights: [
      'Sounds, script, vocabulary and grammar are generated from the date: no backend, and any past day can be replayed.',
      'The clue sentences are built greedily from minimal pairs, with a solver as the referee.',
      'A 10,000-seed test sweep checks the generator across scripts, quirks and sentence types.',
    ],
    links: [{ label: 'Play', href: 'https://decipher.peter-present.xyz/' }],
    image: {
      src: '/work/decipher.jpg',
      alt: 'The day’s stone: sentences in an invented language with English translations underneath.',
      width: 1440,
      height: 900,
      caption:
        'Minimal pairs on the stone: sentences 1, 3 and 6 differ in one place each, which reveals the plural and the negation.',
    },
    caseStudy: {
      summary:
        'Each day the player gets a stone of 16 to 24 sentences in an unknown language, each with a translation, and must work out what every symbol means and how the grammar works, then solve puzzles that end with writing a whole passage in the alien script. Nothing is written by hand: the language, the stone and the puzzles are generated, and a solver checks that the day is fair.',
      metrics: [
        { value: '24', label: 'writing systems a day can be drawn in' },
        { value: '6', label: 'word orders (SVO, SOV, VSO, VOS, OSV, OVS)' },
        { value: '12', label: 'optional sentence modules: questions, passive, …' },
        { value: '10,000', label: 'seeds in the full test sweep' },
      ],
      sections: [
        {
          heading: 'Generating a language',
          flow: [
            { title: 'Sounds', detail: '12 consonants, 5 vowels, 60 syllables' },
            { title: 'Vocabulary', detail: 'one theme, ~22 words, 8 particles' },
            { title: 'Grammar', detail: 'word order, plural, negation, tense, place' },
            { title: 'Quirks', detail: 'rules no human language uses' },
            { title: 'Script', detail: 'one of 24 writing systems' },
          ],
          points: [
            'No syllable is shared between two meanings, so every symbol carries exactly one meaning and the player is never tricked by a homonym.',
            'Grammatical particles always attach at different points of the sentence, so their order is never ambiguous even in combinations the stone never showed.',
            'Each day picks one or two sentence modules (questions, commands, possession, passive, subordinate clauses…) within a budget, and at most one "quirk", such as antonyms written as the reversed word or plurals written in bigger glyphs.',
          ],
        },
        {
          heading: 'The solver',
          body: [
            'For every sentence the solver knows two things: which symbols appear, and which pieces of meaning the translation contains. A symbol means X exactly when the set of sentences containing the symbol equals the set of sentences containing X. That turns deduction into comparing bit masks, one bit per sentence, which is fast enough to score hundreds of candidate sentences for every line of the stone.',
            'A day is accepted only if every symbol of the language ends with exactly one possible meaning; otherwise the generator tries another seed, up to 40 times.',
          ],
          code: {
            caption: 'src/engine/solver.ts (excerpt, comments translated)',
            code: `// Which sentences contain each token / each meaning, one bit per sentence.
export class Occurrence {
  tok = new Map<string, number>();
  atom = new Map<string, number>();
  n = 0;

  add(tokens: Iterable<string>, atoms: Iterable<string>) {
    const bit = (1 << this.n++) >>> 0;
    for (const t of tokens) this.tok.set(t, ((this.tok.get(t) ?? 0) | bit) >>> 0);
    for (const a of atoms) this.atom.set(a, ((this.atom.get(a) ?? 0) | bit) >>> 0);
  }

  // A meaning is possible for a token iff they occur in exactly the same sentences.
  candidates(token: string): string[] {
    const m = this.tok.get(token);
    if (!m) return [];
    const out: string[] = [];
    for (const [a, am] of this.atom) if (am === m) out.push(a);
    return out;
  }
}`,
          },
        },
        {
          heading: 'Building the stone',
          points: [
            'Start from one simple sentence. At each step, try hundreds of candidates, each an existing sentence changed in exactly one place: another noun, plural, negation, tense, a place, a second clause.',
            'Score each candidate by how ambiguous the whole language would still be, keep the best (the simpler one on a tie), and repeat until every symbol has one meaning. Then drop sentences the solver no longer needs.',
            'On "liar" days one translation on the stone is wrong. The solver picks the sentence so that the stone is contradictory, removing that sentence resolves every contradiction, and removing any other sentence does not: the lie can be found, and only one way.',
          ],
        },
      ],
      tradeOffs: [
        {
          decision: 'Everything generated in the browser from the date',
          why: 'Everyone should get the same language on the same day, with nothing to host or keep running.',
          gain: 'No backend; any past day can be replayed exactly',
          cost: 'The answers are computable from the client bundle, so a determined player can cheat',
        },
        {
          decision: 'A solver for meanings, construction rules for word order',
          why: 'Exact set comparison on bit masks is fast enough to run inside the generator’s search loop.',
          gain: 'Every symbol is proven deducible on every accepted day',
          cost: 'Word-order deductions are not checked by the solver; they rely on minimal pairs and fixed particle positions',
        },
      ],
      status: {
        heading: 'Status',
        body: [
          'Live, with a new language every day (UTC), easy and advanced modes, a weekly rhythm of puzzle types, Vietnamese and English interfaces, and a Wordle-style result to share.',
        ],
      },
    },
  },
];

export const otherWork: (Link & { note: string })[] = [
  {
    label: 'Caro (Gomoku)',
    href: 'https://experiment.peter-present.xyz/caro',
    note: 'Online play over WebRTC; the hardest AI runs the Rapfi engine in WebAssembly',
  },
  {
    label: 'CPU scheduler',
    href: 'https://experiment.peter-present.xyz/process',
    note: 'Multi-level feedback queue simulation with CPU cores and process lifecycle',
  },
  {
    label: 'Tidecrown',
    href: `${GH}/tidecrown`,
    note: 'Turn-based 3D strategy game against 1–3 AIs, with AI self-play to measure pacing',
  },
  {
    label: 'Science',
    href: `${GH}/science`,
    note: 'Interactive chemistry, physics and biology; data pipeline from PubChem',
  },
  {
    label: 'my-agent',
    href: `${GH}/my-agent`,
    note: 'Claude Code agents that analyse a codebase with file:line evidence and plan work',
  },
  {
    label: 'react-hook-utils',
    href: 'https://www.npmjs.com/package/@peter-present/react-hook-utils',
    note: 'Published npm package of React hooks',
  },
  {
    label: 'The room',
    href: '/legacy',
    note: 'My previous site: an interactive room that follows your clock',
  },
];

export const writing: (Link & { note: string })[] = [
  {
    label: 'Account Abstraction Wallet with Social Recovery (ZK)',
    href: 'https://experiment.peter-present.xyz/blog/master-thesis',
    note: 'Master’s thesis',
  },
];

export const skills: { group: string; items: string[] }[] = [
  { group: 'Languages', items: ['TypeScript', 'JavaScript', 'SQL', 'Solidity', 'Circom'] },
  {
    group: 'Frontend',
    items: ['React', 'Next.js', 'Vite', 'Tailwind CSS', 'Zustand', 'Three.js', 'Web Workers'],
  },
  {
    group: 'Backend & data',
    items: [
      'Node.js',
      'Express',
      'NestJS',
      'PostgreSQL',
      'Supabase',
      'Drizzle',
      'Redis',
      'WebSocket',
      'OpenAPI',
      'Google Calendar & Meet APIs',
    ],
  },
  {
    group: 'Architecture',
    items: [
      'Postgres job queues',
      'Idempotency',
      'RBAC',
      'State machines',
      'Versioned business rules',
      'Database migrations',
    ],
  },
  {
    group: 'Delivery',
    items: ['Docker', 'GitHub Actions', 'Railway', 'Playwright', 'Vitest'],
  },
  {
    group: 'Computer science',
    items: [
      'Graph algorithms',
      'Procedural generation',
      'Computational geometry',
      'zk-SNARKs',
      'ERC-4337',
    ],
  },
];

export const caseStudies = projects.filter(
  (p): p is Project & { caseStudy: NonNullable<Project['caseStudy']> } => !!p.caseStudy
);
