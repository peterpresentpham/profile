// Everything the portfolio says, in one place. Pages under app/ only lay it out.
// Keep claims checkable: every number and feature here comes from the linked repo, its docs, or the thesis.

export type Link = { label: string; href: string };

export type Image = {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption?: string;
  /** Moving version, served as it is; `src` stays the still for visitors who prefer reduced motion. */
  animation?: {
    /** An animated image, or an .mp4 (cached for a year, so give a new version a new name). */
    src: string;
    width: number;
    height: number;
    /** When it shows something else than the still. */
    alt?: string;
  };
};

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
  /** Shown last, e.g. a live version of what the section describes. */
  links?: Link[];
  /** Drawn after the paragraphs. */
  diagram?: Diagram;
};

export type Metric = { value: string; label: string };

export type TradeOff = { decision: string; why: string; gain: string; cost: string };

export type Project = {
  slug: string;
  title: string;
  /** One line under the title: what it is. */
  tagline: string;
  /** Only when known for sure. */
  year?: string;
  role: string;
  stack: string[];
  /** Full-width card on the home page; the others share a two-column grid. */
  featured?: boolean;
  /** Two or three short lines for the home card; the detail belongs in the case study. */
  highlights: string[];
  links: Link[];
  /** Shown on the home card and at the top of the case study. */
  image?: Image;
  /** A small drawing for the top of the home card, used until the project has an `image`. */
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
    'Outside work I like problems that need a real algorithm: zero-knowledge proofs for wallet recovery, worlds and languages generated from a seed. I also build tools for working with AI coding agents.',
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
    featured: true,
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
    role: 'Full-stack engineer',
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
      'Pay rules are versioned: a new rule never changes old pay.',
      '14-state recruitment lifecycle: ~60% of moves are automatic, ~10 days from applying to ready to teach (median).',
      'Job queues in Postgres, with retries and dead letters, instead of a message broker.',
    ],
    links: [],
    caseStudy: {
      summary:
        'TeenCare pairs teenagers with mentors for 1:1 coaching and small group classes taught over Google Meet. The mentor platform runs the mentor side end to end: recruiting and training applicants, scheduling classes, collecting attendance evidence from Meet, reports for parents, and mentor pay. I work across all of it as a full-stack engineer. This page is about the architecture that lets it grow: services that each own their data, job queues in Postgres, pay rules stored as versioned data, and written contracts between services.',
      metrics: [
        { value: '6', label: 'deployable services from one monorepo' },
        { value: '160+', label: 'forward-only SQL migrations' },
        { value: '20', label: 'versioned OpenAPI contracts' },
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
          heading: 'What I built',
          body: [
            'This page describes a platform built by a team. Teammates wrote most of the scheduling commands, the booking across two systems and the pay engine. My parts are:',
          ],
          points: [
            'The mentor notice queue, its migrations and worker stage, and the cross-repo schedule and pause notices.',
            'Most of the applicant funnel and mentor portal: the new applicant flow, training and mock-call booking, the teaching schedule with Google Calendar sync, earnings, AI-assisted session reports, lesson plans, and the portal in Vietnamese and English.',
            'Trainer reminders and co-host alerts, with unique indexes on the event log so an alert is sent once even with several API replicas.',
            'Group-class rules: matching Meet rooms to the exact class occurrence instead of guessing, the attendance gate before reports, and attendance rate by class and teacher.',
            'The move from Neon to Supabase with both environments usable, the move from Cloudinary to Google Cloud Storage, and N+1 query and streaming fixes.',
          ],
        },
        {
          heading: 'Where it fits',
          body: [
            'The company runs two platforms. Other teams build the one for sales, subscriptions and families. My team builds the mentor platform, which owns everything about mentors, classes and sessions. The two talk mostly over HTTP contracts. They still share one Postgres, each with its own schemas, and in a few recorded places one reads or writes the other’s tables directly.',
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
            alt: 'Architecture diagram. The mentor portal and the staff admin both call the applicant API and the LMS API, which talk to each other over HTTP. Other services call the LMS API over HTTP. The applicant API owns the recruitment schema and the LMS API owns the learning schema; a migrator alone changes the learning schema. One worker claims jobs from the learning schema and drives Google Calendar and Meet, email and the in-app bell.',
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
              { from: 'others', to: 'lmsApi', label: 'HTTP', labelAt: [515, 112] },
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
            'Each service owns its data. The rule for reads and writes across domains is an HTTP contract owned by the other service, keyed by stable ids; the few direct ones left are exceptions to remove.',
            'A script that runs in CI lists code that reaches data it should not. It still reports older cases, which are being cleaned up.',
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
            'Each step writes facts, and the next step reads them. Calendar and evidence work runs in background jobs, so a slow Google call does not hold up the person who made the schedule.',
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
          heading: 'Moving a session when two people edit it',
          body: [
            'Parents, mentors and staff can all change the same session, sometimes in the same minute, and people click twice. So every change is a command that follows the same steps inside one database transaction.',
          ],
          diagram: {
            id: 'tc-move',
            alt: 'Steps of moving a session. The request carries a one-time key. Inside one transaction, the command log checks whether the key was seen, the session row is locked and its version checked, then the old session is cancelled and the new one created, and a trigger adds a row to the calendar queue. A key seen before gets the first answer again. A changed version gets a conflict. After the commit, a worker updates Google Calendar.',
            caption: 'Everything in the green frame is saved together, or not at all.',
            width: 760,
            height: 320,
            groups: [{ label: 'one transaction', x: 192, y: 8, w: 558, h: 190, tone: 'accent' }],
            nodes: [
              {
                id: 'req',
                label: 'Move request',
                sub: 'with a one-time key',
                x: 10,
                y: 40,
                w: 160,
                h: 52,
              },
              {
                id: 'log',
                label: 'Command log',
                sub: 'seen this key before?',
                x: 205,
                y: 40,
                w: 165,
                h: 52,
              },
              {
                id: 'lock',
                label: 'Lock the session',
                sub: 'is the version the same?',
                x: 390,
                y: 40,
                w: 165,
                h: 52,
              },
              {
                id: 'write',
                label: 'Save the change',
                sub: 'cancel old, create new',
                x: 575,
                y: 40,
                w: 165,
                h: 52,
                tone: 'accent',
              },
              {
                id: 'queue',
                label: 'Calendar queue',
                sub: 'row added by a trigger',
                x: 575,
                y: 130,
                w: 165,
                h: 52,
                tone: 'accent',
              },
              {
                id: 'again',
                label: 'Same answer again',
                sub: 'nothing happens twice',
                x: 205,
                y: 245,
                w: 165,
                h: 52,
                tone: 'muted',
              },
              {
                id: 'conflict',
                label: 'Conflict',
                sub: 'reload and decide again',
                x: 390,
                y: 245,
                w: 165,
                h: 52,
                tone: 'muted',
              },
              {
                id: 'worker',
                label: 'Worker',
                sub: 'updates Google Calendar',
                x: 575,
                y: 245,
                w: 165,
                h: 52,
              },
            ],
            edges: [
              { from: 'req', to: 'log' },
              { from: 'log', to: 'lock' },
              { from: 'lock', to: 'write' },
              { from: 'write', to: 'queue' },
              { from: 'log', to: 'again', label: 'seen', labelAt: [287, 150] },
              { from: 'lock', to: 'conflict', label: 'changed', labelAt: [472, 150] },
              { from: 'queue', to: 'worker', label: 'after commit', labelAt: [657, 222] },
            ],
          },
          points: [
            'The key stops a double click from creating two sessions. The version stops one person from silently overwriting another.',
            'Checking for a free slot first is not enough, because two requests can both see it free. A database constraint refuses two overlapping sessions for one mentor.',
            'The calendar row is written with the session, so a change can never be saved and its calendar update forgotten. Google shows it a little later.',
          ],
        },
        {
          heading: 'One booking, two systems',
          body: [
            'A trial session between a mentor and a family lives in both platforms, and no transaction can cover both. The booking therefore goes step by step, and each way it can stop has a defined result.',
          ],
          diagram: {
            id: 'tc-booking',
            alt: 'Booking across two systems. The mentor platform first holds the slot, then asks the core service to confirm. If core accepts, the Meet room is created and its link sent to core. If core refuses, the hold is released. If core does not answer, the hold stays and the same request can be sent again with the same key.',
            caption:
              'A refusal and a silence are handled differently: after a silence, core may have saved the booking.',
            width: 760,
            height: 365,
            groups: [
              { label: 'mentor platform', x: 20, y: 15, w: 310, h: 335, tone: 'accent' },
              { label: 'company platform (other teams)', x: 440, y: 15, w: 300, h: 95 },
            ],
            nodes: [
              {
                id: 'hold',
                label: 'Hold the slot',
                sub: 'the mentor is blocked at that time',
                x: 40,
                y: 45,
                w: 270,
                h: 48,
                tone: 'accent',
              },
              {
                id: 'core',
                label: 'Confirm the booking',
                sub: 'core service',
                x: 460,
                y: 45,
                w: 260,
                h: 48,
                tone: 'muted',
              },
              {
                id: 'room',
                label: 'Create the Meet room',
                sub: 'then send its link to core',
                x: 40,
                y: 130,
                w: 270,
                h: 48,
              },
              {
                id: 'release',
                label: 'Release the slot',
                sub: 'the time is free again',
                x: 40,
                y: 205,
                w: 270,
                h: 48,
              },
              {
                id: 'keep',
                label: 'Keep the hold',
                sub: 'retry continues where it stopped',
                x: 40,
                y: 280,
                w: 270,
                h: 56,
              },
            ],
            edges: [
              { from: 'hold', to: 'core', label: 'confirm?' },
              {
                from: 'core',
                to: 'room',
                label: 'accepted',
                labelAt: [420, 154],
                via: [[510, 154]],
              },
              {
                from: 'core',
                to: 'release',
                label: 'refused',
                labelAt: [420, 229],
                via: [[565, 229]],
              },
              {
                from: 'core',
                to: 'keep',
                label: 'no answer',
                labelAt: [420, 297],
                via: [[620, 297]],
                dashed: true,
              },
              {
                from: 'keep',
                to: 'core',
                label: 'same key',
                labelAt: [420, 322],
                via: [[675, 322]],
                dashed: true,
              },
            ],
          },
          points: [
            'The hold comes first, so nobody else can take the mentor while core is deciding.',
            'Undoing a finished step because a later one failed is a compensating action, the idea behind the saga pattern.',
          ],
        },
        {
          heading: 'The mentor lifecycle',
          body: [
            'The mentor lifecycle has 14 states in use and 39 allowed transitions. One function performs every move: it updates the mentor, writes a transition and an event in one transaction, needs a reason, and never lets an AI recommendation change a state on its own. I added the rule that limits where each onboarding state can be entered from.',
            'About 60% of transitions happen without staff action, and the median applicant is ready to teach about 10 days after applying.',
            'Becoming active also has to create the mentor in the learning system, a separate service. That job is written in the same transaction as the state change, so it cannot be forgotten. Network errors are retried; bad data stops at once and alerts staff, because retrying would not help.',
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
            alt: 'Data flow of mentor pay. The session with its policy version, the attendance from the roster and Meet evidence, and versioned violations feed the pay rules, one module per program. The rules produce pay lines in integer minor units with a currency. The mentor sees each line on the earnings page and can appeal one; staff review the appeal and adjust the pay lines.',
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
          heading: 'How one 1:1 session becomes an amount',
          body: [
            'A mentor who disagrees with a number needs to see which rule produced it. So the pay module asks its questions in a fixed order, stops at the first yes, and keeps the reason next to the amount.',
          ],
          diagram: {
            id: 'tc-pay-order',
            alt: 'Order of the pay questions for a 1:1 session. If an appeal was decided, the decided amount is paid with no deductions. If the session was cancelled, nothing is paid. If the mentor missed it, nothing is paid. If the student did not come, the no-show rate is paid. If it was taught, with proof and a report on time, the full rate is paid; otherwise nothing. The last four results then lose any deductions, which are capped per session.',
            caption:
              'Simplified. Right means yes, down means no. The rates come from the policy version of the session.',
            width: 760,
            height: 394,
            nodes: [
              { id: 'q1', label: 'Appeal already decided?', x: 20, y: 20, w: 235, h: 44 },
              {
                id: 'a1',
                label: 'Decided amount',
                sub: 'no deductions',
                x: 320,
                y: 20,
                w: 185,
                h: 44,
              },
              { id: 'q2', label: 'Session cancelled?', x: 20, y: 82, w: 235, h: 44 },
              { id: 'a2', label: 'Nothing', sub: 'no deductions', x: 320, y: 82, w: 185, h: 44 },
              { id: 'q3', label: 'Mentor missed it?', x: 20, y: 144, w: 235, h: 44 },
              { id: 'a3', label: 'Nothing', x: 320, y: 144, w: 185, h: 44 },
              { id: 'q4', label: 'Student did not come?', x: 20, y: 206, w: 235, h: 44 },
              { id: 'a4', label: 'No-show rate', x: 320, y: 206, w: 185, h: 44 },
              { id: 'q5', label: 'Taught, with proof and report?', x: 20, y: 268, w: 235, h: 44 },
              {
                id: 'a5',
                label: 'Full rate',
                sub: 'for the mentor’s level',
                x: 320,
                y: 268,
                w: 185,
                h: 44,
              },
              {
                id: 'a6',
                label: 'Nothing',
                sub: 'until the proof is there',
                x: 320,
                y: 330,
                w: 185,
                h: 44,
              },
              {
                id: 'minus',
                label: 'Deductions',
                sub: 'late, missed,\nno report;\ncapped per session',
                x: 580,
                y: 144,
                w: 160,
                h: 230,
                tone: 'accent',
              },
            ],
            edges: [
              { from: 'q4', to: 'q5' },
              { from: 'q3', to: 'q4' },
              { from: 'q2', to: 'q3' },
              { from: 'q1', to: 'q2' },
              { from: 'q1', to: 'a1', label: 'yes' },
              { from: 'q2', to: 'a2', label: 'yes' },
              { from: 'q3', to: 'a3', label: 'yes' },
              { from: 'q4', to: 'a4', label: 'yes' },
              { from: 'q5', to: 'a5', label: 'yes' },
              { from: 'q5', to: 'a6', label: 'no', labelAt: [222, 352], via: [[137, 352]] },
              { from: 'a3', to: 'minus', via: [[545, 166]] },
              { from: 'a4', to: 'minus', via: [[545, 228]] },
              { from: 'a5', to: 'minus', via: [[545, 290]] },
              { from: 'a6', to: 'minus', via: [[545, 352]] },
            ],
          },
          points: [
            'The calculation is a pure function: facts and policy go in, an amount and its reasons come out. The pay sheet and the appeals use the same one.',
            'A decided appeal comes first, so a later recalculation cannot change what a person has already settled.',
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
      ],
      tradeOffs: [
        {
          decision: 'Pay is calculated when it is read, not stored as a final number',
          why: 'Attendance evidence can arrive hours after the session, and appeals later still.',
          gain: 'A late fact corrects the amount by itself, and every number can be traced to its facts',
          cost: 'A past month can still change after someone has looked at it, unless it was settled by an appeal',
        },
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
          gain: 'Each schema can change behind its contract, and a CI script reports code that crosses the boundary',
          cost: 'More latency and more failure cases to handle; a few direct reads and writes still remain',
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
    // Home card only, no case study yet. Every claim below comes from the repo's README and package.json.
    slug: 'cloud-bay',
    featured: true,
    title: 'Vịnh Mây (Cloud Bay)',
    tagline:
      'A browser game about building a small seaside town: click to stack houses, and roofs, doors, bridges and supports arrange themselves.',
    year: '2026',
    role: 'Solo',
    stack: ['TypeScript', 'Three.js', 'WebGL 2', 'Vite', 'Web Audio'],
    highlights: [
      'Inspired by Townscaper, on the same kind of organic, curving grid.',
      'A full day every ten minutes, with rainbows, storms, northern lights and a train you can ride.',
      'The soundscape is made in code, and one link carries the whole town.',
    ],
    links: [
      { label: 'Play', href: 'https://cloudbay.peter-present.xyz/' },
      { label: 'Source', href: `${GH}/townscaper` },
    ],
    image: {
      src: '/work/cloud-bay.webp',
      alt: 'Two views of a colourful town standing in the sea: at sunrise with a train alongside, and at night with lit windows under the Milky Way.',
      width: 1440,
      height: 630,
      animation: {
        src: '/work/cloud-bay-day.mp4',
        width: 960,
        height: 420,
        alt: 'A colourful town builds itself in the sea, house by house. A train passes at sunset, then the windows light up under the Milky Way.',
      },
    },
  },
  {
    slug: 'my-agent',
    title: 'my-agent: skills for Claude Code',
    tagline:
      'Agent skills and subagents that analyse a codebase, plan a task and check what a change affects, with evidence.',
    year: '2026',
    role: 'Solo',
    stack: ['Claude Code', 'Agent Skills', 'Markdown', 'Python', 'Node.js'],
    highlights: [
      'Six commands, from tracing one flow to finding what a change affects beyond its diff.',
      'A script checks that every file:line citation really exists in the repo.',
      'Reviewer subagents check each result in their own context.',
    ],
    links: [{ label: 'Source', href: `${GH}/my-agent` }],
    image: {
      src: '/work/my-agent.webp',
      alt: 'Part of a report in Vietnamese: numbered steps, each with the file and lines it comes from, next to a diagram of how the parts of the app exchange data.',
      width: 1440,
      height: 900,
      caption:
        'From a real flow-analyst report on Fantasy World, laid out for this page. The skills write in Vietnamese.',
    },
    caseStudy: {
      summary:
        'my-agent is my own set of skills and subagents for Claude Code. Each command does one job I kept explaining to the AI by hand: trace how a flow runs, analyse a task, split it into phases, find what a change could break. It is installed once and works in every repo.',
      metrics: [
        { value: '6', label: 'commands, each for one kind of work' },
        { value: '6', label: 'subagents behind them, 5 of which only review' },
        { value: '114', label: 'automated tests for the scripts and the installer' },
        { value: '3–7', label: 'phases in a plan, each about one pull request' },
      ],
      sections: [
        {
          heading: 'Why I built it',
          body: [
            'Every session with a coding agent used to start with writing the prompt again, and the result depended on what I remembered to ask for that day. I wanted the good instructions to stay: written once, kept in a repo, and improved whenever they fail.',
            'So each skill has one narrow job. A large task goes through three of them in order. flow-analyst stands apart: I use it whenever I need to understand code, with or without a task.',
          ],
          diagram: {
            id: 'my-agent-order',
            alt: 'flow-analyst explains how the code runs. For a task, code-analyst writes a report, code-planner turns it into phases, each phase is coded, and impact-analyst checks it before the merge.',
            width: 720,
            height: 230,
            nodes: [
              {
                id: 'analyst',
                label: 'code-analyst',
                sub: 'which approach?',
                x: 10,
                y: 30,
                w: 150,
                h: 58,
                tone: 'accent',
              },
              {
                id: 'planner',
                label: 'code-planner',
                sub: 'in what order?',
                x: 200,
                y: 30,
                w: 150,
                h: 58,
                tone: 'accent',
              },
              {
                id: 'code',
                label: 'Code one phase',
                sub: 'one pull request',
                x: 390,
                y: 30,
                w: 140,
                h: 58,
                tone: 'muted',
              },
              {
                id: 'impact',
                label: 'impact-analyst',
                sub: 'what could break?',
                x: 570,
                y: 30,
                w: 140,
                h: 58,
                tone: 'accent',
              },
              {
                id: 'flow',
                label: 'flow-analyst',
                sub: 'how does it run today?',
                x: 285,
                y: 145,
                w: 170,
                h: 58,
                tone: 'accent',
              },
            ],
            edges: [
              { from: 'analyst', to: 'planner' },
              { from: 'planner', to: 'code' },
              { from: 'code', to: 'impact' },
              {
                from: 'flow',
                to: 'impact',
                label: 'reuses its traces',
                labelAt: [560, 166],
                via: [[640, 174]],
                dashed: true,
              },
            ],
          },
        },
        {
          heading: 'flow-analyst: how does this run today?',
          body: [
            'Why: when I wrote system documents with an AI, I kept sending back the same questions. Is this call synchronous? Where is the data stored? What happens when it fails? Who reads it later? “A calls B” answers none of them.',
            'What it does: it starts from one entry point, such as a route, a job or a webhook, and follows the data step by step. Every step has to answer the same eight questions, and every arrow has to name its mechanism: an HTTP call, a queue, a table used as a queue, a cron job.',
          ],
          points: [
            'It calls known problems by their names, such as race condition, dual write or eventual consistency, and points at the code that causes them.',
            'It describes and never proposes a fix, so the document stays a picture of what is there.',
          ],
          pre: `/flow-analyst how an order is created from the API
→ .analysis/traces/<name>.md   diagrams, steps, failures, risks, evidence`,
        },
        {
          heading: 'code-analyst: where do I start with this task?',
          body: [
            'Why: tasks often arrive as one vague sentence. An agent that starts coding from that guesses, misses a caller in another folder, or asks ten questions the code could have answered.',
            'What it does: it traces the part of the system the task touches, then writes a report with the current flow, the options and the one it recommends. It asks me only when the code cannot answer and the answer matters to the solution.',
          ],
          points: [
            'Three depths: a small fix gets a quick read, while money, permissions or data migrations get a full trace and an independent review.',
            'The reading is done by a subagent, code-recon. It is told the goal but not the solution being considered, so it does not look only for what supports it.',
            'Flows it has read are saved as cards, and a script checks them against the current code before they are used again.',
          ],
          pre: `/code-analyst let customers use two coupons on one order
→ .analysis/<task>/04-report.md   current flow, options, solution, assumptions`,
        },
        {
          heading: 'code-planner: how do I ship it in pieces?',
          body: [
            'Why: a good analysis can still turn into one huge pull request, or a plan full of lines like “handle edge cases”. I also want to give each phase to a new session that has read neither the report nor the code.',
            'What it does: it turns the report into 3 to 7 phases. Each one can be merged and deployed alone, and has its files, interfaces, tests, check commands and rollback. It stops for my approval at the outline, because an outline is much cheaper to change than a full plan.',
          ],
          pre: `/code-planner <task>        outline, then the detailed phases
/code-planner next <task>   a brief of the next phase, ready to hand over`,
        },
        {
          heading: 'impact-analyst: what could this change break?',
          body: [
            'Why: a review of the diff looks at the lines that changed. The expensive bugs are often in what did not change: a row saved in the old format, a job still in the queue, an app version already installed, another repo reading a renamed field.',
            'What it does: it starts from a pull request, a branch or uncommitted work and follows each changed behaviour to whatever depends on it, including neighbouring repos.',
          ],
          points: [
            'A finding needs a path through the code that ends in a wrong result. If the code already prevents it, it is dropped.',
            'The document must list what was not checked, so that “no problem found” is not read as “safe”.',
          ],
          pre: `/impact-analyst 812
→ .analysis/impacts/<name>.md   blocks the merge, needs checking, not checked`,
        },
        {
          heading: 'draw-mermaid: why is this diagram so tangled?',
          body: [
            'Why: on GitHub a diagram is only its Mermaid code, and larger ones often come out with links crossing everywhere. Moving boxes by hand is not possible there.',
            'What it does: the layout depends partly on the order of the lines, so a script tries different orders, counts the crossing links and keeps the best one. It refuses any order that changes what the diagram says.',
            'I also build a Mermaid editor for the browser, where you can draw by dragging shapes. Today the two are separate tools with separate code; the plan is to connect them.',
          ],
          image: {
            src: '/work/draw-mermaid.webp',
            alt: 'The same diagram of users, groups and policies before and after. Before, the links between groups and users cross each other; after, none do.',
            width: 1440,
            height: 866,
            caption:
              'One diagram before and after the script. Only the order of the lines changed.',
          },
          links: [
            {
              label: 'Open the Mermaid editor',
              href: 'https://experiment.peter-present.xyz/mermaid',
            },
          ],
        },
        {
          heading: 'translate-vi: who is speaking to whom?',
          body: [
            'Why: Vietnamese has no neutral “I” and “you”. The words depend on who is speaking to whom, and once a book is half translated they are hard to change.',
            'What it does: it translates stories and books from English. It first writes a guide to the characters, how they address each other and the terms, and waits for my approval. Then it translates piece by piece, with a script that checks for missing passages and a separate agent that edits.',
          ],
        },
        {
          heading: 'The agents that check the work',
          body: [
            'Why: whoever writes a document does not see its gaps, and that is true of a model too. Reports, plans, traces, impact documents and translations each have their own reviewer, a subagent that starts with a fresh context. It runs when the work is new or risky, not on every small task.',
            'Some things should not be left to a model at all. A script opens every cited file and looks for the quoted lines near the cited position. If the code has only moved, it finds the new place; if the quote is nowhere in the file, the check fails.',
          ],
          code: {
            caption: 'grounding-check/scripts/verify_citations.py (excerpt)',
            href: `${GH}/my-agent/blob/main/.claude/skills/grounding-check/scripts/verify_citations.py`,
            code: `if end <= len(content) and matches_at(start - 1 - slack, end + slack):
    return "ok"
candidates = [k + 1 for k, w in enumerate(normed)
              if w and wanted[0] in w and matches_at(k, k + span + 1 + slack)]
if len(candidates) == 1:
    return ("moved", candidates[0], candidates[0] + span)
return "missing"`,
          },
        },
      ],
      tradeOffs: [
        {
          decision: 'Several narrow skills instead of one that does everything',
          why: 'Tracing a flow, choosing an approach and judging a change need different rules, and different moments to stop and ask.',
          gain: 'Each one can be used and improved on its own',
          cost: 'I have to know which one to call, and a large task goes through several',
        },
        {
          decision: 'It learns from mistakes, but never edits itself',
          why: 'When I correct code-analyst, code-planner or translate-vi, it writes a short note. A mistake that keeps coming back becomes a proposed change to the skill.',
          gain: 'The same mistake is fixed once for every repo, and I approve each new rule',
          cost: 'Improving it takes my time, not only the agent’s',
        },
      ],
      status: {
        heading: 'Status',
        body: [
          'Open source under the MIT licence, and made for Claude Code. The skills write their results in Vietnamese.',
          'There is no evaluation suite yet, so I cannot put a number on how much better the results are. The script proves that a quote exists, not that the conclusion drawn from it is right.',
        ],
      },
    },
  },
  {
    slug: 'ai-manager',
    title: 'AI Manager',
    tagline:
      'A desktop app for browsing and managing the local data of Claude Code and Codex, without sending anything off the machine.',
    year: '2026',
    role: 'Solo',
    stack: ['Electron', 'React', 'TypeScript', 'Vite', 'Vitest'],
    highlights: [
      'Warns before Claude Code auto-deletes a conversation; keep, export or delete many at once.',
      'Shows settings, agents, skills, hooks, MCP servers and permissions; Codex data is read-only.',
      'No network requests; deletes go to the Trash and secrets are masked.',
    ],
    links: [{ label: 'Source', href: `${GH}/ai-manager` }],
    image: {
      src: '/work/ai-manager.webp',
      alt: 'The app with sample data: a menu for settings, agents and skills, a list of conversations with a warning that two expire soon, and one conversation open.',
      width: 1440,
      height: 900,
    },
    caseStudy: {
      summary:
        'Claude Code and Codex keep every conversation and setting as files on your machine, in formats made for the tools and not for people. AI Manager makes them readable: find an old conversation, see which hooks and permissions are active, and clean up. The same folders also hold login files and private chats, so most of the design is about what the app must not do.',
      metrics: [
        { value: '1', label: 'function that decides whether a file may be touched' },
        { value: '3', label: 'days of warning before a conversation is auto-deleted' },
        { value: '100', label: 'messages loaded at a time, newest first' },
        { value: '72', label: 'automated tests, all on made-up data' },
      ],
      sections: [
        {
          heading: 'The problem',
          body: [
            'Claude Code deletes a conversation 30 days after it was last written, unless a setting says otherwise. The files are named by ids, so by the time you want an old answer it may be hard to find, or gone.',
            'Settings are spread over several files too: hooks, permissions, MCP servers, plugins, agents and skills each live in their own place.',
          ],
        },
        {
          heading: 'One place decides what may be touched',
          body: [
            'The app starts with no access and never searches the disk. You choose a folder, and any file outside it needs a separate yes. The interface runs in a sandbox and sends ids, never paths. The main process turns an id into a path, and everything it does to a file in that folder goes through one check.',
          ],
          diagram: {
            id: 'aim-path',
            alt: 'Path of a request. The sandboxed interface sends only an id. The main process finds the folder that belongs to it, and one path check decides whether the real path is inside an allowed folder. If so, the local files are read; a path outside, or a login file, is refused. Settings go through a step that masks secrets before they reach the interface.',
            caption: 'Blue: the one place that decides whether a file may be touched.',
            width: 760,
            height: 285,
            nodes: [
              {
                id: 'ui',
                label: 'Interface',
                sub: 'sandboxed, no file access',
                x: 15,
                y: 35,
                w: 170,
                h: 52,
              },
              {
                id: 'main',
                label: 'Main process',
                sub: 'finds the folder',
                x: 230,
                y: 35,
                w: 140,
                h: 52,
              },
              {
                id: 'check',
                label: 'Path check',
                sub: 'real path allowed?',
                x: 415,
                y: 35,
                w: 150,
                h: 52,
                tone: 'accent',
              },
              {
                id: 'files',
                label: 'Local files',
                sub: 'Claude Code · Codex',
                x: 610,
                y: 35,
                w: 140,
                h: 52,
              },
              {
                id: 'no',
                label: 'Refused',
                sub: 'outside, or a login file',
                x: 395,
                y: 155,
                w: 190,
                h: 52,
                tone: 'muted',
              },
              {
                id: 'mask',
                label: 'Mask secrets',
                sub: 'settings only',
                x: 610,
                y: 155,
                w: 140,
                h: 52,
              },
            ],
            edges: [
              { from: 'ui', to: 'main', label: 'id' },
              { from: 'main', to: 'check' },
              { from: 'check', to: 'files' },
              { from: 'check', to: 'no', dashed: true },
              { from: 'files', to: 'mask' },
              {
                from: 'mask',
                to: 'ui',
                via: [
                  [680, 250],
                  [100, 250],
                ],
                label: 'what the app shows',
              },
            ],
          },
          points: [
            'The check looks at the real path, so a symbolic link inside an allowed folder cannot lead out of it.',
            'Login files are never read, even inside an allowed folder.',
            'Network requests are blocked in the app itself, not only avoided in the code.',
            'Tokens and passwords in settings are masked before they reach the interface.',
          ],
          code: {
            caption: 'src/main/security/paths.ts (excerpt, messages shortened)',
            href: `${GH}/ai-manager/blob/main/src/main/security/paths.ts`,
            code: `export async function resolveAllowed(allowedRoots: readonly string[], target: string) {
  // realpath follows symlinks, so a link pointing outside is judged by its real destination
  const real = await realpath(target);
  if (!allowedRoots.some((root) => isInside(root, real)))
    throw new Error('This path is outside the allowed folders');
  if (isSecret(real)) throw new Error('The app does not read login files');
  return real;
}`,
          },
        },
        {
          heading: 'Deleting something you can get back',
          body: [
            'A conversation is more than one file: the chat, the chats of its subagents, backups of the files Claude edited, and session data. Deleting only the chat would leave the rest behind.',
          ],
          points: [
            'The dialog lists what will go and what will stay. It belongs to the main process, so the interface cannot skip it.',
            'Everything goes to the Trash. If that fails, the app reports it and never falls back to deleting for good.',
            'The chat file goes last. If something fails midway, the conversation is still in the list and can be deleted again.',
            'A conversation written in the last five minutes may still be open, so the dialog warns about it.',
          ],
        },
        {
          heading: 'Reading large files without loading them',
          points: [
            'The list needs only a title, a project and a date. For a large file it reads the start and the end, and skips the middle.',
            'Results are kept between launches, keyed by modification time and size, so an unchanged file is not read again.',
            'A conversation opens at its newest messages, like a chat, and loads older ones as you scroll up.',
            'Pages are counted from the start of the file, so they stay correct while a running session is still adding lines.',
          ],
        },
        {
          heading: 'Before a conversation disappears',
          body: [
            'The app works out the delete date from the last write and the setting in that folder. Three days before, it shows a warning and a filter for the conversations at risk. You can export them to Markdown, or keep them longer.',
            'If the setting cannot be understood, the app gives no date at all. A wrong date would be worse than none.',
          ],
        },
      ],
      tradeOffs: [
        {
          decision: 'Codex data is read-only',
          why: 'Codex also keeps its own database, and changing its files from outside could put the two out of step.',
          gain: 'The app cannot damage Codex data',
          cost: 'No renaming or deleting there, only viewing and exporting',
        },
        {
          decision: 'Folders are chosen by hand, never found automatically',
          why: 'An app that reads private chats should not look around the disk by itself.',
          gain: 'It is always clear what the app can see',
          cost: 'One extra step the first time, and you need to know where the folder is',
        },
        {
          decision: 'Renaming adds lines to the file instead of rewriting it',
          why: 'Claude Code may be writing to the same file at that moment.',
          gain: 'The existing content is never rewritten, so it cannot be lost that way',
          cost: 'Old names stay in the file',
        },
      ],
      status: {
        heading: 'Status',
        body: [
          'A personal tool with public source code, in Vietnamese and English. It has only been tested on macOS, and the build is not signed with an Apple Developer certificate, so it has to be built on your own machine.',
          'Two limits: masking works by patterns, so it cannot catch every secret. And the file formats belong to other tools, so an update there can break the app until it catches up.',
        ],
      },
    },
  },
  {
    slug: 'recovery-wallet',
    featured: true,
    title: 'Wallet recovery with private guardians',
    tagline:
      'Master’s thesis: an ERC-4337 smart-contract wallet that guardians can recover without their identities ever appearing on-chain.',
    role: 'Solo: research, circuit, contracts, bundler, wallet UI',
    stack: ['Solidity', 'ERC-4337', 'Circom', 'snarkjs', 'Poseidon', 'BabyJubJub', 'wagmi'],
    highlights: [
      'Only hashes of the guardians are stored; each one approves with a zk-SNARK.',
      'About 2 s to prove on a laptop, about 272k gas to verify on-chain.',
    ],
    links: [
      { label: 'Thesis', href: 'https://experiment.peter-present.xyz/blog/master-thesis' },
      { label: 'Contracts', href: `${GH}/account-abstraction-contract` },
      { label: 'Bundler', href: `${GH}/bundler` },
      { label: 'Wallet UI', href: `${GH}/account-abstraction-app` },
    ],
    image: {
      src: '/work/recovery-wallet.webp',
      alt: 'The recovery page of the wallet. A new owner is proposed, and a ring shows 0 of 2 approvals while three guardians are waiting. Below are the guardians, shown only as hashes, and the rules.',
      width: 1280,
      height: 785,
      caption:
        'The wallet on a local test network: two of the three guardians must approve the new owner.',
    },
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
            { title: 'Recovery contract', detail: 'checks the proof against the stored hashes' },
            { title: 'Threshold met', detail: 'ownership change is unlocked' },
          ],
        },
        {
          heading: 'How the parts fit',
          body: [
            'The owner and the guardians take different paths. The owner signs a UserOperation, and a bundler pays the gas and sends it to the EntryPoint. A guardian makes the proof in the browser and sends it straight to the recovery contract. The app can use a hosted bundler, or my own on a local network.',
          ],
          diagram: {
            id: 'rw-arch',
            alt: 'Architecture diagram. In the browser, the owner uses the wallet page, which signs an operation and hands it to a bundler. The bundler sends it to the EntryPoint on-chain, which creates the account through a factory the first time and then calls it. A guardian uses the guardian page, which makes a proof and sends it to the recovery contract. That contract gives the account its new owner.',
            caption: 'Amber: the smart account. It stays the same when its owner changes.',
            width: 760,
            height: 335,
            groups: [
              { label: 'in the browser', x: 145, y: 15, w: 170, h: 305 },
              { label: 'on-chain', x: 490, y: 15, w: 255, h: 305, tone: 'accent' },
            ],
            nodes: [
              { id: 'owner', label: 'Owner', x: 10, y: 55, w: 115, h: 52, tone: 'muted' },
              {
                id: 'wallet',
                label: 'Wallet page',
                sub: 'signs the operation',
                x: 160,
                y: 55,
                w: 140,
                h: 52,
              },
              {
                id: 'bundler',
                label: 'Bundler',
                sub: 'pays the gas',
                x: 355,
                y: 55,
                w: 100,
                h: 52,
              },
              { id: 'entry', label: 'EntryPoint', sub: 'ERC-4337', x: 510, y: 55, w: 215, h: 52 },
              { id: 'factory', label: 'Factory', sub: 'first use', x: 510, y: 150, w: 95, h: 52 },
              {
                id: 'account',
                label: 'Account',
                sub: 'holds the funds',
                x: 625,
                y: 150,
                w: 105,
                h: 52,
                tone: 'accent',
              },
              { id: 'guardian', label: 'Guardian', x: 10, y: 250, w: 115, h: 52, tone: 'muted' },
              {
                id: 'gpage',
                label: 'Guardian page',
                sub: 'makes the proof',
                x: 160,
                y: 250,
                w: 140,
                h: 52,
              },
              {
                id: 'recovery',
                label: 'Recovery contract',
                sub: 'key hashes, threshold',
                x: 510,
                y: 250,
                w: 215,
                h: 52,
              },
            ],
            edges: [
              { from: 'owner', to: 'wallet' },
              { from: 'wallet', to: 'bundler' },
              { from: 'bundler', to: 'entry' },
              { from: 'entry', to: 'factory' },
              { from: 'entry', to: 'account' },
              { from: 'factory', to: 'account' },
              { from: 'guardian', to: 'gpage' },
              { from: 'gpage', to: 'recovery', label: 'proof' },
              { from: 'recovery', to: 'account' },
            ],
          },
          links: [
            {
              label: 'All the diagrams',
              href: `${GH}/account-abstraction-app/blob/main/documents/diagrams.md`,
            },
          ],
        },
        {
          heading: 'The circuit',
          diagram: {
            id: 'rw-circuit',
            alt: 'The guardian circuit. Three private inputs: the public key, the signature and the signed message. The key is hashed with Poseidon, the signature is checked against the key and the message, and the message is split in two. Three values come out in public: the key hash, the recovery counter and the new owner.',
            caption: 'Amber: all the contract ever sees of a guardian’s key.',
            width: 760,
            height: 285,
            groups: [
              { label: 'private inputs', x: 15, y: 15, w: 175, h: 255 },
              { label: 'public outputs', x: 550, y: 15, w: 195, h: 255 },
            ],
            nodes: [
              { id: 'key', label: 'Public key', x: 30, y: 48, w: 145, h: 52 },
              { id: 'sig', label: 'Signature', sub: 'EdDSA', x: 30, y: 125, w: 145, h: 52 },
              {
                id: 'msg',
                label: 'Message',
                sub: 'counter + new owner',
                x: 30,
                y: 202,
                w: 145,
                h: 52,
              },
              { id: 'hash', label: 'Poseidon', sub: 'hash', x: 285, y: 48, w: 170, h: 52 },
              {
                id: 'verify',
                label: 'Signature check',
                sub: 'must be valid',
                x: 285,
                y: 125,
                w: 170,
                h: 52,
              },
              {
                id: 'split',
                label: 'Split',
                sub: '8 bytes + 24 bytes',
                x: 285,
                y: 202,
                w: 170,
                h: 52,
              },
              { id: 'keyHash', label: 'Key hash', x: 565, y: 48, w: 165, h: 52, tone: 'accent' },
              { id: 'counter', label: 'Recovery counter', x: 565, y: 125, w: 165, h: 52 },
              { id: 'newOwner', label: 'New owner', x: 565, y: 202, w: 165, h: 52 },
            ],
            edges: [
              { from: 'key', to: 'hash' },
              { from: 'key', to: 'verify' },
              { from: 'sig', to: 'verify' },
              { from: 'msg', to: 'verify' },
              { from: 'msg', to: 'split' },
              { from: 'hash', to: 'keyHash' },
              { from: 'split', to: 'counter' },
              { from: 'split', to: 'newOwner' },
            ],
          },
          points: [
            'Inputs: a fixed-size message, the guardian’s public key, and the R and S parts of an EdDSA signature. None of them are public.',
            'Outputs: the Poseidon hash of the guardian’s key, an increment value, and the new owner address taken from the signed 256-bit message. The contract compares the hash with its stored list.',
            'Built with circomlib’s EdDSAVerifier and Poseidon; circom compiles it to WebAssembly and R1CS, and snarkjs exports a Solidity verifier contract.',
            'Before choosing Poseidon and BabyJubJub, the thesis compares hash functions and curves by how cheap they are inside a circuit: a hash or curve that is cheap on a CPU can cost far more constraints.',
          ],
        },
        {
          heading: 'What the contract checks',
          body: [
            'A valid proof alone is not enough. The contract first compares the public values with its own state, and runs the expensive check, the proof itself, last. The counter goes up after every recovery, so an old proof cannot be used for the next one.',
          ],
          flow: [
            {
              title: 'Values match',
              detail: 'a listed key hash, the current counter, the proposed owner',
            },
            { title: 'Still needed', detail: 'the threshold is not reached yet' },
            { title: 'First approval', detail: 'this guardian has not approved before' },
            { title: 'Proof valid', detail: 'Groth16 verifier, then the approval is recorded' },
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
    featured: true,
    title: 'Fantasy World',
    tagline:
      'A procedural world-map generator in the browser: plates, terrain, climate, rivers, peoples and nations from a single seed.',
    role: 'Solo',
    stack: ['TypeScript', 'Next.js', 'd3-delaunay', 'Web Workers', 'Three.js', 'Zustand'],
    highlights: [
      'Same seed, same world: guarded by tests.',
      'Plate tectonics, erosion, climate, rivers, population and nations, computed in a Web Worker.',
    ],
    links: [
      { label: 'Live', href: 'https://fantasy.peter-present.xyz/' },
      { label: 'Source', href: `${GH}/fantasy-world` },
    ],
    image: {
      src: '/work/fantasy-world-v2.webp',
      alt: 'A generated world drawn as an old paper map, with nations in different colours, their names, rivers and mountains. Over its history nations appear and their borders spread.',
      width: 1440,
      height: 900,
      caption:
        'The political view of the world for the seed "portfolio", whose history runs from year 0 to 1000.',
      animation: { src: '/work/fantasy-history.webp', width: 960, height: 420 },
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
      'Sounds, script, vocabulary and grammar all come from the date, with no backend.',
      'A 10,000-seed test sweep checks the generator.',
    ],
    links: [{ label: 'Play', href: 'https://decipher.peter-present.xyz/' }],
    image: {
      src: '/work/decipher-v2.webp',
      alt: 'The day’s inscription: sentences in an invented script with English translations underneath.',
      width: 1440,
      height: 900,
      caption:
        'A minimal pair on the inscription: sentences 2 and 3 differ only in the verb, which reveals the words for “chases” and “bites”.',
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
        image: {
          src: '/work/decipher-forest.svg',
          alt: 'A sentence in an invented script.',
          width: 1440,
          height: 663,
        },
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

type CaseStudyProject = Project & { caseStudy: NonNullable<Project['caseStudy']> };

export const hasCaseStudy = (p: Project): p is CaseStudyProject => !!p.caseStudy;

export const caseStudies = projects.filter(hasCaseStudy);
