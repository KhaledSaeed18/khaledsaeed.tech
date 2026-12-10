/**
 * Projects, single-sourced for the home page, /work, each case study, the
 * sitemap, JSON-LD and llms.txt. Copy follows the brand rules: sentence case,
 * no em dashes, no emoji.
 */

import { repoHref, type OrgLogin } from "@/lib/content/orgs"

export type ObjectKind =
  | "tenants"
  | "pipeline"
  | "cards"
  | "toolbox"
  | "cap"
  | "key"
  | "hourglass"
  | "lens"
  | "folder"
  | "square"
  | "scissors"
  | "bubble"
  | "bulb"
  | "battery"
  | "chip"
  | "globe"
  | "moon"
  | "padlock"
  | "presentation"
  | "cage"
  | "bisect"
  | "wave"
  | "probe"
  | "shares"
  | "book"

/** Card stock a project is printed on. Ink is always a near-black of the same hue. */
export type Stock = "terracotta" | "teal" | "bone" | "stone"

export type ProjectGroup = "platforms" | "tools" | "macos" | "systems" | "web"

export type Project = {
  slug: string
  name: string
  /** One line, used on cards and in meta descriptions. */
  tagline: string
  /**
   * The title and description for search results, when the words people
   * search with differ from the name on the page. The page itself keeps
   * `name` and `tagline`.
   */
  search?: { title: string; description: string }
  /** Two or three sentences for the case study lede and search snippets. */
  summary: string
  year: number
  /** ISO date of a significant case study update, used by the sitemap and JSON-LD. */
  updatedAt?: string
  group: ProjectGroup
  kind: string
  object: ObjectKind
  stock: Stock
  stack: string[]
  /** GitHub repository name, under `org` or my account; used for live facts. */
  repo: string
  /**
   * The GitHub organization that holds the repository (and every one in
   * `repos`), when it is not my personal account. The case study links the
   * organization and lists its other projects.
   */
  org?: OrgLogin
  links: { label: string; href: string }[]
  problem: string
  approach: { title: string; body: string }[]
  highlights: string[]
  status?: string
  /** A headline number for the case study fact strip, shown instead of GitHub stars. */
  stat?: { label: string; value: string }
  /**
   * Measured numbers for the proof strip on the case study and the printed
   * sheet. Only figures that were actually measured or counted; never
   * estimates. `note` says where the number comes from.
   */
  proof?: Proof[]
  featured?: boolean
  /**
   * The project explained to someone who does not write software: what it
   * is for and why it matters, in two or three plain sentences. No stack.
   */
  plain?: string
  /** How to get it running, as copyable commands. Only for things that ship. */
  install?: Install[]
  /** Engineering decisions worth defending: what was chosen, what it cost. */
  decisions?: Decision[]
  /** Captured screens of the running product, under public/work/<slug>/. */
  screens?: Screen[]
  /**
   * When the project spans several repositories: each one's part, most
   * central first. The case study prints them with live GitHub facts.
   */
  repos?: Repository[]
  /** The project's printings: releases and milestones, oldest first. */
  timeline?: Milestone[]
  /** Questions a reader is likely to ask, answered from the docs. */
  faq?: Faq[]
  /** Slugs of case studies that share a lineage, a stack or a problem. */
  related?: string[]
  /** Where it runs, for structured data: "macOS 14 or later", "Linux (Fedora 44+)". */
  platform?: string
  /** Who it is for, in a few words: "teams running IT support", "anyone with a Mac". */
  audience?: string
}

export type Install = {
  /** What the command does, lowercase: "install from pypi". */
  label: string
  command: string
  /** A requirement or caveat, lowercase: "needs python 3.11 or later". */
  note?: string
}

export type Decision = {
  /** What was chosen: "Postgres row level security". */
  chose: string
  /** What it was chosen over: "filtering every query by tenant in code". */
  over: string
  /** Why, and what it cost. One or two sentences. */
  why: string
}

export type Screen = {
  /** File name under public/work/<slug>/, without ".png": "queue". */
  src: string
  /** What the screen is, sentence case: "An agent's queue". */
  title: string
  /** What to look at in it, one sentence. */
  caption: string
}

export type Repository = {
  /** Repository name, under the project's account: "yalla-learn-backend". */
  repo: string
  /** Its part in the project, sentence case: "The API every client talks to". */
  role: string
  /** What is in it and how far it got, two or three sentences. */
  body: string
  /** The notable parts of its stack, when they differ from the project's. */
  stack?: string[]
}

export type Milestone = {
  /** ISO date, or a month: "2026-10-14", "2026-07". */
  date: string
  /** "v1.0.0" or a milestone name: "first commit", "live gate done". */
  title: string
  body?: string
}

export type Faq = {
  q: string
  a: string
}

export type Proof = {
  /** The number, as printed: "1,032", "98%", "0.28%". */
  value: string
  /** What it counts, lowercase: "backend tests". */
  label: string
  /** How or where it was measured, lowercase. */
  note?: string
}

/**
 * The drawers on /work. A blurb describes the whole group, never particular
 * projects, so it stays true as projects come and go. `phrase` is the group
 * mid-sentence, for summaries of the whole catalogue.
 */
export const groups: Record<
  ProjectGroup,
  { title: string; phrase: string; blurb: string }
> = {
  platforms: {
    title: "Platforms and backends",
    phrase: "platforms and backends",
    blurb:
      "Backends, APIs and full platforms, built to keep data where it belongs and to hold up in production.",
  },
  tools: {
    title: "Developer tools",
    phrase: "developer tools",
    blurb:
      "Tools for the people who build software, from the terminal to the editor, most of them made for my own work first.",
  },
  macos: {
    title: "macOS apps",
    phrase: "native macOS apps",
    blurb:
      "Native utilities in Swift and SwiftUI, small and focused, that behave like they belong on the Mac.",
  },
  systems: {
    title: "Systems",
    phrase: "systems software",
    blurb:
      "Software close to the operating system, the hardware and the signal, where the details decide whether it works.",
  },
  web: {
    title: "Web",
    phrase: "web products",
    blurb: "Products people use in a browser.",
  },
}

const gh = repoHref
const lab = (repo: string) => repoHref(repo, "mcce-lab")

export const projects: Project[] = [
  {
    slug: "patchgrid",
    name: "Patchgrid",
    updatedAt: "2026-10-30",
    tagline:
      "Multi-tenant IT service management with isolation enforced by the database.",
    summary:
      "Patchgrid is a ticketing and operations platform for IT and security teams. Each company gets its own subdomain, and its data is isolated at the database level through five independent layers, not by remembering a WHERE clause. All fourteen milestones are built: four ITIL record types with SLA clocks, email intake, passkeys and per-tenant single sign-on, an operator back-office that never impersonates, signed webhooks, reports under 25 ms at 100,000 tickets, and a production rehearsal on emulated AWS.",
    year: 2026,
    group: "platforms",
    kind: "SaaS platform",
    object: "tenants",
    stock: "teal",
    stack: [
      "NestJS",
      "Next.js",
      "PostgreSQL",
      "Prisma",
      "Redis",
      "BullMQ",
      "Turborepo",
      "Zod",
      "WebAuthn",
      "OpenTelemetry",
      "Playwright",
      "Docker",
      "OpenTofu",
    ],
    repo: "patchgrid",
    links: [
      { label: "Source", href: gh("patchgrid") },
      {
        label: "Documentation",
        href: `${gh("patchgrid")}/blob/main/docs/README.md`,
      },
      {
        label: "Decisions",
        href: `${gh("patchgrid")}/tree/main/docs/decisions`,
      },
      {
        label: "Threat model",
        href: `${gh("patchgrid")}/blob/main/docs/THREAT-MODEL.md`,
      },
    ],
    status: "Complete, all milestones built",
    stat: { label: "tests", value: "2,315" },
    featured: true,
    platform:
      "Node.js 24, PostgreSQL 17 and Docker; rehearsed on emulated AWS, not hosted by decision",
    audience:
      "IT and security teams, and engineers who want to see tenancy done at the database",
    plain:
      "Patchgrid is a help desk for company IT teams. Many companies share one system, but the database itself refuses to show one company another company's tickets, even if a programmer makes a mistake. Staff raise incidents and requests on the web or by email, agents work them against response-time clocks, and every change is approved by someone other than its author.",
    screens: [
      {
        src: "queue",
        title: "An agent's queue",
        caption:
          "Priorities computed from impact and urgency, deadlines counting down to the next target, overdue work marked.",
      },
      {
        src: "incident",
        title: "An incident, as the agent sees it",
        caption:
          "Only the transitions its state allows are offered, and the internal note is set visibly apart.",
      },
      {
        src: "requester-incident",
        title: "The same incident, as the requester sees it",
        caption:
          "The reply is there. The internal note is not, because the API never sent it.",
      },
      {
        src: "new-ticket",
        title: "Raising a ticket",
        caption:
          "There is no priority field. Matching knowledge base articles are suggested while the requester types.",
      },
      {
        src: "change",
        title: "A change awaiting approval",
        caption:
          "A plan, a window, a risk and a rollback, decided by someone other than whoever wrote it.",
      },
      {
        src: "reports",
        title: "Reports",
        caption:
          "SLA compliance, median and p90 time to resolve, and backlog by age, read from a model of their own.",
      },
      {
        src: "webhook",
        title: "A webhook",
        caption:
          "Standard Webhooks signatures, retries with backoff, a circuit breaker and a delivery log you can replay.",
      },
      {
        src: "dana-acme",
        title: "One person at Acme, as an admin",
        caption:
          "Each workspace is its own tenant, and each tab holds its own session.",
      },
      {
        src: "dana-globex",
        title: "The same person at Globex, as an agent",
        caption: "Neither list ever shows the other company's tickets.",
      },
      {
        src: "sso",
        title: "Single sign-on per workspace",
        caption:
          "The workspace proves its email domain over DNS, then connects its own OpenID Connect provider.",
      },
      {
        src: "backoffice",
        title: "The operators' back-office",
        caption:
          "Workspace names, plans and status, never what is inside them, behind its own login and second factor.",
      },
      {
        src: "grafana",
        title: "Which tenant is slow",
        caption:
          "Traces and metrics carry a bounded tenant label. Here one workspace browses five times harder than the other.",
      },
    ],
    proof: [
      {
        value: "5",
        label: "isolation layers",
        note: "keys, credential, repository, prisma, postgres rls",
      },
      {
        value: "2,315",
        label: "automated tests",
        note: "1,232 api unit, 278 integration, 402 authorization, 52 tenancy, 226 contract and 125 more",
      },
      {
        value: "12",
        label: "browser scenarios",
        note: "two tenants and the negative cases; 9 also run through the https load balancer",
      },
      {
        value: "59",
        label: "architecture decision records",
        note: "10,257 lines of specification, kept true as the code changed",
      },
      {
        value: "< 25 ms",
        label: "every report at 100,000 tickets",
        note: "from a dedicated read model, measured in the load check",
      },
      {
        value: "58",
        label: "security findings",
        note: "five reviews, at milestones 9 and 11 to 14; each fixed or recorded with its reason",
      },
      {
        value: "13",
        label: "trust boundaries",
        note: "stride per boundary in the threat model",
      },
    ],
    problem:
      "Multi-tenant apps usually trust every query to filter by tenant. One forgotten filter leaks another customer's tickets. I wanted a platform where a cross-tenant read is not a bug you can write.",
    approach: [
      {
        title: "Five layers of isolation",
        body: "Composite (orgId, id) foreign keys make a cross-tenant reference unrepresentable, because Postgres checks foreign keys with row security off. The tenant comes from the credential, never the host. Every repository method takes an explicit orgId. A Prisma client extension sets a transaction-local config and throws without context. Postgres enforces it all with forced row level security and an app role that cannot bypass it.",
      },
      {
        title: "Four ITIL records, four lifecycles",
        body: "Incidents, service requests, problems and changes are modeled as different things with their own states and one transition endpoint. Priority is computed from impact and urgency, and a client that sends one gets a 400. SLA clocks run around the clock, pause while waiting on the requester, and are swept per tenant.",
      },
      {
        title: "Everything a desk needs",
        body: "Mail to the workspace becomes a ticket if it passes DMARC, and replies thread onto it. A versioned knowledge base suggests articles while a requester types. Assets link to tickets. Queues keep saved views and act on two hundred tickets at once. Uploads go straight to object storage on a separate domain and are checked by their bytes, not their names.",
      },
      {
        title: "Identity per workspace",
        body: "Passwords come with a second factor, an authenticator app or a passkey, and a workspace can require one. A workspace proves its email domain over DNS and connects its own OpenID Connect provider, and an SSO session opens that workspace and no other. One person can belong to many companies, with a different role and a separate session in each.",
      },
      {
        title: "A platform layer that cannot peek",
        body: "Operators work at admin. with their own login and second factor, see metadata and never content, and read a workspace only in an owner-granted, read-only, time-boxed support session written to that workspace's audit log. API tokens are service accounts whose scopes intersect a role. Deleting a workspace leaves a nameless tombstone after 30 days.",
      },
      {
        title: "Delivery you can replay",
        body: "A transactional outbox is read per tenant in transaction-id order below the snapshot horizon, so nothing is lost, repeated or skipped. Notifications, signed webhooks with retries and a circuit breaker, and reporting are its consumers. Reports come from their own read model so they never compete with the queues.",
      },
      {
        title: "A production rehearsal, not a demo",
        body: "OpenTofu modules written for real AWS deploy it from nothing onto Floci, an AWS emulator, on every change to main: ECS services behind a load balancer with a wildcard certificate, RDS Postgres with roles RDS itself could create, ElastiCache with TLS, S3, SES and Secrets Manager under KMS. The isolation suite then runs again inside the VPC, and the browser suite through HTTPS.",
      },
      {
        title: "Invariants you can run",
        body: "A tenancy suite asserts 14 catalog and 38 isolation invariants against a live database on every merge, a doctor script checks the roles and privileges, and every integration fixture creates two organizations so a leak fails a test. A Playwright suite drives two tenants through the browser, built around the negative cases.",
      },
      {
        title: "Reviewed before shipping",
        body: "A threat model with thirteen trust boundaries and STRIDE for each, and five security reviews, at milestone 9 and at every milestone from 11 to 14, that found 58 issues, each fixed or recorded with its reason. Traces and metrics are labelled by tenant, so a Grafana board answers which tenant is slow.",
      },
    ],
    highlights: [
      "Subdomain per tenant across one monorepo: marketing, workspace, operator back-office and API",
      "Row level security forced on every tenant table, composite keys across tenants",
      "Priority derived from impact x urgency, four lifecycles behind one transition endpoint",
      "Email intake gated by DMARC, knowledge base, assets, presigned uploads",
      "Passkeys, step-up and per-tenant OpenID Connect single sign-on",
      "No impersonation, ever: support sessions are granted, read-only, audited and time-boxed",
      "Transactional outbox, Standard Webhooks, reports under 25 ms at 100,000 tickets",
      "Deployed from nothing to emulated AWS by OpenTofu on every change to main",
      "OpenTelemetry per tenant, CodeQL and a full-history secret scan on every change",
    ],
    decisions: [
      {
        chose:
          "a shared schema with row level security and composite foreign keys",
        over: "a database or schema per tenant, or row level security alone",
        why: "Per-tenant databases make migrations and reporting expensive. Row level security alone leaves one hole: Postgres checks foreign keys with row security off, so a reference across tenants is still writable. Composite (orgId, id) keys close it. The cost is a wider key on every table and an explicit orgId on every repository method.",
      },
      {
        chose: "the tenant from the credential",
        over: "the tenant from the hostname",
        why: "A host header is attacker-controlled. The session or token names the tenant, and the origin is a cross-check that can refuse but never grant.",
      },
      {
        chose: "computing priority from impact and urgency",
        over: "a priority dropdown",
        why: "A typed priority is an argument, not a fact. Deriving it keeps queues honest at the price of a 400 for any client that tries to set it.",
      },
      {
        chose: "support sessions granted by the owner",
        over: "operator impersonation",
        why: "Impersonation is the feature every breach report mentions. A read-only, time-boxed session through the workspace's own routes gives operators what they need and leaves a line in the customer's audit log.",
      },
      {
        chose: "integration tests against the Compose Postgres",
        over: "Prisma mocks or Testcontainers",
        why: "Mocks give false confidence about the one thing that matters here, the database's behaviour. Testcontainers were slow to start. Every fixture creates two organizations so a leak is a failing test, not a finding.",
      },
      {
        chose: "database roles RDS itself could create",
        over: "a superuser bootstrap",
        why: "RDS has no superuser, so the roles were written for that from the start: no BYPASSRLS anywhere, and a doctor script asserts the app role is not a member of the table owner. Local development and the rehearsal enforce isolation the same way, at the cost of a more careful bootstrap.",
      },
      {
        chose: "a production rehearsal on emulated AWS",
        over: "a hosted demo",
        why: "It is a learning and portfolio project, and what it teaches is the architecture. A hosted demo proves one deployment worked once; deploying from nothing to an emulator on every change proves the infrastructure code, the roles and the TLS paths every time, at no cost. The trade-off is stated: certificate renewal, real mail authentication and the emulator's own gaps are designed for but not proven on AWS.",
      },
      {
        chose: "dropping the machine learning milestone",
        over: "local triage and phishing models",
        why: "The models would have added a second language, a GPU-sized container and a prompt-injection boundary without teaching more about isolation, authorization or delivery. The milestone was removed on the record, its number left unused, and the time went to identity and the production rehearsal.",
      },
    ],
    install: [
      {
        label: "bring up the whole stack with a demo seed",
        command: "pnpm install && pnpm local:up && pnpm dev",
        note: "node 24, pnpm 10 and docker; postgres, redis, minio and mailpit in compose",
      },
      {
        label: "assert the isolation invariants against the live database",
        command: "pnpm test:tenancy",
      },
      {
        label: "send a ticket in by email, or a forged one",
        command:
          "pnpm --filter @patchgrid/api run inbound:send -- --from rita@patchgrid.test --to acme",
        note: "add --dmarc fail to watch it refused",
      },
      {
        label: "deploy to emulated aws and verify isolation inside the vpc",
        command: "pnpm aws:up && pnpm aws:run verify",
        note: "floci and opentofu; pnpm aws:down tears it down",
      },
    ],
    timeline: [
      {
        date: "2026-09-22",
        title: "First commit and twelve decisions",
        body: "The foundation milestone: package scope, per-type state machines, SLA rules, cookie sessions, the error format and the testing strategy, decided before the code.",
      },
      {
        date: "2026-10",
        title: "Milestones 1 to 6",
        body: "Tenancy and identity, the incident lifecycle, notifications and live updates, the other three record types, attachments, assets, the knowledge base and email intake.",
      },
      {
        date: "2026-10-16",
        title: "Milestone 9, hardening",
        body: "Member MFA with step-up, the browser suite, OpenTelemetry per tenant, OpenAPI, a load check at 100,000 tickets and a security review with 16 findings fixed.",
      },
      {
        date: "2026-10-17",
        title: "Milestones 10 to 12",
        body: "The demo seed, marketing site and production images, the decision not to deploy, the transactional outbox and webhooks, then reports, saved views and bulk actions.",
      },
      {
        date: "2026-10-23",
        title: "Milestone 13, identity",
        body: "Passkeys, per-tenant OpenID Connect single sign-on with a DNS-proven domain, and external requesters. The machine learning milestone was dropped on the record.",
      },
      {
        date: "2026-10-26",
        title: "Milestone 14, the production rehearsal",
        body: "OpenTofu modules for real AWS, deployed from nothing to Floci in CI, database roles RDS could create, and the browser suite through the HTTPS load balancer. Its review found 12 issues.",
      },
      {
        date: "2026-10-29",
        title: "Complete",
        body: "Every milestone built and verified. The README became a forty-screen tour, regenerated from the seeded demo by one command.",
      },
      {
        date: "2026-10-30",
        title: "v1.0.0",
        body: "The completed platform tagged as its first release, so the version on this page comes from the repository from now on.",
      },
    ],
    faq: [
      {
        q: "Is there a live demo?",
        a: "No, by decision. It runs locally with one command and a seeded demo of two companies and an operator. Production is rehearsed instead: OpenTofu deploys it from nothing to Floci, an AWS emulator, on every change to main, and the isolation and browser suites run against that deployment.",
      },
      {
        q: "How do you know one tenant cannot read another's data?",
        a: "Five layers, and proof for each: a tenancy suite with 52 assertions against a live database, run again inside the emulated VPC, a doctor script that checks the app role cannot bypass row level security, a browser suite across two tenants, and integration fixtures that always create two organizations.",
      },
      {
        q: "Can a platform admin see customer tickets?",
        a: "No. The back-office sees workspace metadata, never content. Reading a workspace requires a support session the owner grants, which is read-only, time-boxed and written to that workspace's audit log.",
      },
      {
        q: "Can a company sign in with its own identity provider?",
        a: "Yes. A workspace proves it owns its email domain with a DNS record, then connects its own OpenID Connect provider. Members are provisioned on first sign-in, and an SSO session opens that workspace and no other, so one company's provider cannot vouch for anyone elsewhere.",
      },
      {
        q: "What happened to the AI triage?",
        a: "It was dropped on purpose. Local triage and a phishing-URL model would have added a second language, a GPU-sized container and a new attack surface without teaching more about isolation. The decision is recorded, and phishing stays an ordinary category that routes to the security team.",
      },
      {
        q: "Is it finished?",
        a: "Yes. All fourteen planned milestones are built and verified, and the plan ends there. What a real deployment would still need, such as live mail authentication and certificate renewal, is written down rather than assumed.",
      },
    ],
    related: ["team-flow", "node-authentication-template", "urljail"],
  },
  {
    slug: "node-express-boilerplate",
    name: "Express boilerplate",
    updatedAt: "2026-12-03",
    tagline:
      "A production-grade Express and TypeScript starter that other developers actually fork.",
    search: {
      title: "Node.js Express TypeScript boilerplate",
      description:
        "A free, open-source Node.js boilerplate: Express 5, TypeScript and Prisma with JWT auth, OpenAPI docs, logging and tests, ready to fork. By Khaled Saeed.",
    },
    summary:
      "A fully wired Express 5, TypeScript 6 and Prisma 7 backend with layered clean architecture, a single dependency injection container, JWT and CSRF security, structured logging, OpenAPI docs, two test layers with enforced coverage, and security scanning on every change. It ships one AGENTS.md that six AI coding tools read through symlinks, plus slash commands that scaffold a new resource across all eight layers.",
    year: 2025,
    group: "platforms",
    kind: "Open source template",
    object: "pipeline",
    stock: "terracotta",
    stack: [
      "Express",
      "TypeScript",
      "Prisma",
      "PostgreSQL",
      "Zod",
      "Pino",
      "OpenAPI",
      "Vitest",
      "Docker",
    ],
    repo: "node-express-boilerplate",
    links: [
      { label: "Source", href: gh("node-express-boilerplate") },
      {
        label: "Changelog",
        href: `${gh("node-express-boilerplate")}/blob/main/CHANGELOG.md`,
      },
    ],
    featured: true,
    platform: "Node.js 22 or later, PostgreSQL 16, Docker for the database",
    audience:
      "developers starting a new API who do not want to wire auth, errors and CI again",
    plain:
      "Every web app needs a server behind it, and every new one starts with the same week of plumbing: logins, security checks, error handling, logging and automated tests. This is that week, done once and published so a developer can fork it and start on the actual product on day one.",
    proof: [
      {
        value: "37",
        label: "github stars",
        note: "counted on the repository on 3 dec 2026; the live count is in the github block below",
      },
      {
        value: "9",
        label: "forks",
        note: "developers starting new services from it, counted the same day",
      },
      {
        value: "12",
        label: "checks on every push",
        note: "format, lint, three type-checks, knip, audit, build, unit and integration tests, codeql, trufflehog",
      },
      {
        value: "6",
        label: "ai coding tools briefed",
        note: "one agents.md, every tool file a symlink to it",
      },
    ],
    problem:
      "Most Express starters stop at hello world. Teams then spend weeks wiring auth, errors, logging and pipelines, and every project does it slightly differently.",
    approach: [
      {
        title: "Layered by responsibility",
        body: "Routes, controllers, services and repositories each own one job and talk only to the layer below. A singleton container is the only place in the codebase where a repository, service or controller is constructed, so any layer can be swapped or tested alone.",
      },
      {
        title: "Security as defaults",
        body: "A 15-minute access token and a 7-day refresh token live in signed HttpOnly cookies and never appear in a response body. A double-submit CSRF token guards every mutating route, with Helmet headers and per-route rate limits on from the first request.",
      },
      {
        title: "Errors with a shape",
        body: "A typed error hierarchy and Prisma error mapping mean every failure leaves the API in the same predictable response format, with a correlation id in the structured log line that matches it.",
      },
      {
        title: "Two test layers with a floor",
        body: "Unit tests mock the repositories and finish in milliseconds. Integration tests drive the real app against a RAM-disk Postgres, and every one checks the valid case, bad input, no session, no CSRF token and not found. Coverage thresholds fail the build when they drop.",
      },
      {
        title: "Automation around the code",
        body: "Pre-commit hooks on staged files, conventional commits, CodeQL, TruffleHog on verified secrets only, dependency review and Dependabot run on every change. Swagger UI is generated at /api-docs.",
      },
      {
        title: "Agents that follow the rules",
        body: "One AGENTS.md teaches the hard rules, such as no process.env outside config and no raw error responses, and the files for Claude Code, Gemini, Codex, Cursor, Copilot and Windsurf are symlinks to it. Six slash commands scaffold a resource, a middleware, a test or an OpenAPI block the same way every time.",
      },
    ],
    highlights: [
      "37 stars and 9 forks from developers starting new services",
      "Clean architecture with one DI container and interfaces at every boundary",
      "Signed HttpOnly cookies for both tokens plus CSRF double-submit",
      "Unit and integration suites with coverage thresholds enforced in CI",
      "One AGENTS.md read by six AI coding tools, six scaffolding slash commands",
      "Revived in April 2026 onto Express 5, Prisma 7 and TypeScript 6",
    ],
    decisions: [
      {
        chose: "tokens in signed HttpOnly cookies",
        over: "a bearer token in the response body",
        why: "Script on the page cannot read a cookie, which removes the most common way a token leaks. The cost is CSRF, so a double-submit token is wired in from the start instead of being left for later.",
      },
      {
        chose: "a single construction site for every object",
        over: "importing singletons wherever they are needed",
        why: "When only the container calls new, the dependency graph is one file long and a test can hand any layer a fake. It takes a getter per object, which the scaffolding command writes for you.",
      },
      {
        chose: "integration tests against a RAM-disk Postgres",
        over: "an in-memory database or mocked Prisma",
        why: "Prisma's error codes and the constraints the app relies on only exist in Postgres. A tmpfs container is wiped on every restart and fast enough to run on every push.",
      },
      {
        chose: "one AGENTS.md with symlinks",
        over: "a file per AI tool",
        why: "Six copies of the same rules drift. Symlinks mean a rule changed once is changed everywhere, and the repository stays readable to every tool.",
      },
    ],
    screens: [
      {
        src: "endpoints",
        title: "The API reference",
        caption:
          "The Swagger UI served at /api-docs: auth and notes routes grouped, each group's rate limit stated, and the routes that need a token marked.",
      },
      {
        src: "tryit",
        title: "A request sent from the docs",
        caption:
          "A sign-up sent through Try it out with a CSRF token: the generated curl command, the 201 response and the security headers that came back.",
      },
      {
        src: "session",
        title: "A session from the terminal",
        caption:
          "Fetching a CSRF token, signing up, signing in and creating a note with curl, the tokens kept in a cookie jar.",
      },
      {
        src: "errors",
        title: "Errors in one envelope",
        caption:
          "Field-level validation errors, a missing token, and the sixth auth request in 15 minutes refused with 429 and RateLimit headers. The stack trace development mode adds is removed with jq.",
      },
      {
        src: "logs",
        title: "Structured logs",
        caption:
          "pnpm dev starting up: the port and URLs, then each request with its correlation ID and the Prisma query behind it.",
      },
      {
        src: "tests",
        title: "The unit layer",
        caption:
          "37 unit tests in 840 ms with v8 coverage at 97.6% of statements, and the two uncovered lines named.",
      },
    ],
    install: [
      {
        label: "clone it and start the database",
        command:
          "git clone https://github.com/KhaledSaeed18/node-express-boilerplate.git && cd node-express-boilerplate && pnpm install && cp .env.example .env && docker compose up -d",
        note: "node 22 or later, pnpm, docker",
      },
      {
        label: "migrate, then run it",
        command: "pnpm prisma:migrate && pnpm prisma:generate && pnpm dev",
        note: "api at localhost:3000/api/v1, docs at /api-docs",
      },
      {
        label: "run both test layers",
        command: "pnpm test:all",
      },
    ],
    timeline: [
      {
        date: "2025-01-03",
        title: "First commit",
        body: "An Express, Prisma and TypeScript notes API with authentication, express-validator and morgan.",
      },
      {
        date: "2026-04-27",
        title: "Revival",
        body: "Resumed after a year: Zod replaces express-validator, Pino replaces morgan, CSRF, typed config, typed errors, Swagger, Docker, integration tests with thresholds, CI with CodeQL and the first agent instructions. Prisma 6 to 7, Express 4 to 5, TypeScript 5 to 6.",
      },
      {
        date: "2026-07",
        title: "Secrets and dead code",
        body: "TruffleHog on every push, knip for unused code and dependencies, and the openapi and security-audit slash commands.",
      },
      {
        date: "2026-11-09",
        title: "Latest merge",
        body: "Maintenance through the dev branch; Dependabot keeps npm and actions current without major bumps.",
      },
    ],
    faq: [
      {
        q: "Is this a framework or a starting point?",
        a: "A template to fork. Two example models, User and Note, show the full path through every layer, and the new-resource slash command scaffolds the next one across routes, controller, service, repository, schema, OpenAPI and tests.",
      },
      {
        q: "Does it rotate refresh tokens?",
        a: "No. The refresh endpoint verifies the refresh cookie and issues a new access token. For rotation with reuse detection, passkeys and OpenID Connect, see the Node auth template on this site.",
      },
      {
        q: "How do I run the tests without a development database?",
        a: "Unit tests need no database. Integration tests start a RAM-disk Postgres in Docker with one command, migrate it and run against the real app; CI does the same with a Postgres service.",
      },
      {
        q: "Which AI coding tools understand it?",
        a: "Claude Code, Gemini CLI, Codex, Cursor, GitHub Copilot and Windsurf, all reading the same AGENTS.md through symlinks, so the rules cannot drift between tools.",
      },
    ],
    related: ["node-authentication-template", "team-flow", "dotclaude"],
  },
  {
    slug: "team-flow",
    name: "TeamFlow",
    updatedAt: "2026-10-30",
    tagline:
      "A real-time, keyboard-first agile workspace on a single Postgres database.",
    summary:
      "TeamFlow is a planning workspace for software teams: a board, a list, a calendar and sprint planning over the same tasks, with live updates, presence and descriptions written together character by character. Version 2 rewrites my first NestJS API as a Bun monorepo: a contract-first API that also serves REST and OpenAPI, a transactional outbox feeding WebSockets, one PostgreSQL database that also runs the job queue, and an Astro site with Starlight docs. The original API, which ranked first in its backend cohort, is kept at v1.0.0.",
    year: 2026,
    group: "platforms",
    kind: "Real-time web app",
    object: "cards",
    stock: "bone",
    stack: [
      "Bun",
      "Hono",
      "oRPC",
      "Drizzle",
      "PostgreSQL",
      "Better Auth",
      "pg-boss",
      "WebSockets",
      "Yjs",
      "React",
      "TanStack",
      "React Aria",
      "Astro",
      "Playwright",
      "Turborepo",
    ],
    repo: "team-flow",
    links: [
      { label: "Source", href: gh("team-flow") },
      {
        label: "Architecture",
        href: `${gh("team-flow")}/blob/main/docs/ARCHITECTURE.md`,
      },
      {
        label: "Decisions",
        href: `${gh("team-flow")}/tree/main/docs/adr`,
      },
      {
        label: "Documentation",
        href: `${gh("team-flow")}/blob/main/docs/README.md`,
      },
      {
        label: "v1 API",
        href: `${gh("team-flow")}/tree/v1.0.0`,
      },
    ],
    status: "v2 complete; runs locally, not hosted by decision",
    featured: true,
    stat: { label: "tests", value: "489" },
    platform:
      "Bun 1.4, PostgreSQL 18 and Docker; runs locally, not hosted by decision",
    audience:
      "small product teams, and engineers who want to see real-time sync done carefully",
    plain:
      "TeamFlow is a planning board for a software team, like a lighter Jira. When one person moves a card or edits a task, everyone looking at the same board sees it within a second, and two people can write the same description at once without overwriting each other. Everything works from the keyboard, and the whole product runs on a single database.",
    screens: [
      {
        src: "board",
        title: "The board, with a task open",
        caption:
          "Cards move by pointer, keyboard or screen reader, and the panel beside them is the same task everyone else sees, live.",
      },
      {
        src: "list",
        title: "The list",
        caption:
          "Virtualized, sorted by priority and filtered by person, label and status; the result can be saved as a private or shared view.",
      },
      {
        src: "calendar",
        title: "The calendar",
        caption:
          "Tasks by due date. Drag a card to another day, or into the tray to clear its date.",
      },
      {
        src: "planning",
        title: "Sprint planning",
        caption:
          "The active sprint above the backlog, with work dragged between them by mouse or keyboard.",
      },
      {
        src: "report",
        title: "A sprint report",
        caption:
          "Burndown, scope change, cumulative flow, velocity and cycle time, all replayed from the activity log rather than stored as totals.",
      },
      {
        src: "palette",
        title: "The command palette",
        caption:
          "One search across tasks, projects, actions and what was said in comments, with typo tolerance.",
      },
      {
        src: "inbox",
        title: "The inbox",
        caption:
          "Mentions, comments and assignments, written in the same transaction as the change that caused them and pushed as live toasts.",
      },
      {
        src: "audit",
        title: "The audit log",
        caption:
          "Who changed what in the workspace, including the membership and invitation changes the auth library makes on its own.",
      },
      {
        src: "phone",
        title: "On a phone",
        caption:
          "The sidebar folds into a drawer, the board scrolls sideways and a task opens full screen.",
      },
      {
        src: "board-dark",
        title: "The board in the dark theme",
        caption:
          "A palette chosen step by step for dark, not the light one inverted.",
      },
      {
        src: "site",
        title: "The landing page",
        caption:
          "An Astro page with near-zero JavaScript and a small board you can drive from the keyboard while a teammate's card moves on its own.",
      },
      {
        src: "docs",
        title: "The docs",
        caption:
          "Starlight: getting started, a guide for every view, the architecture with tenancy and real-time explained, roles and configuration.",
      },
      {
        src: "api-reference",
        title: "The API reference",
        caption:
          "Generated from the same contract the web app calls, so it cannot drift: every operation with its schema, its errors and a request to copy.",
      },
    ],
    proof: [
      {
        value: "431",
        label: "unit and integration tests",
        note: "bun test across eight packages, api tests against real postgres, including lock-order tests, counted on 30 oct 2026",
      },
      {
        value: "58",
        label: "browser tests",
        note: "playwright journeys against a fresh, seeded stack: two people on one board, guests, failures, phone layouts",
      },
      {
        value: "53",
        label: "rest operations",
        note: "from the openapi document the contract generates, served at /api/v1",
      },
      {
        value: "14",
        label: "architecture decisions",
        note: "written as adrs before or with the code they govern",
      },
    ],
    problem:
      "Most task boards are fine for one person and quietly wrong for five. Two people drag the same card, one save overwrites another, and a refresh is the only way to learn what changed. I wanted a board where concurrent work converges by design, and where every change can be explained after the fact.",
    approach: [
      {
        title: "One contract for every caller",
        body: "Every procedure is declared once in an oRPC contract with Zod schemas, including the errors it can return. The web app calls it with inferred types through TanStack Query, and the same contract serves a REST API under /api/v1, an OpenAPI document and a Scalar reference, with personal access tokens that can be read-only and expire.",
      },
      {
        title: "A request, layer by layer",
        body: "Hono middleware adds a request id, structured logs and secure headers. Better Auth resolves the session or token, oRPC middleware builds the actor, the active organization and a tenant scope, the procedure validates input, a service authorizes against the loaded resource, and only the repository touches tables.",
      },
      {
        title: "Changes that cannot get lost",
        body: "Each mutation writes the change, its activity row and its outbox event in one transaction. A worker relays the outbox through LISTEN/NOTIFY to every API node's WebSocket gateway, so a restart drops nothing, and a client only applies an update whose version is newer than the one it holds. A stale write is a conflict, never a silent overwrite.",
      },
      {
        title: "Writing together",
        body: "Task descriptions are Yjs documents edited in Tiptap, with each person's caret labelled by name. The API hosts the Yjs provider on the same socket server, persists merged state with debounced writes and projects it to plain text for full-text search.",
      },
      {
        title: "Order without renumbering",
        body: "Board order is a fractional index, so a move writes one row and the client can compute the same key before the server answers. A random suffix keeps two people inserting into the same gap apart, and a nightly job re-keys any column whose keys have grown long, under a per-column advisory lock that moves share.",
      },
      {
        title: "Metrics replayed, not counted",
        body: "Burndown, scope change, cumulative flow, velocity and cycle time are pure functions over a sprint's append-only activity, in a domain package with no I/O. Nothing drifts, because nothing is a running total.",
      },
      {
        title: "One database does the rest",
        body: "pg-boss runs email, daily or weekly digests and maintenance in the same Postgres, presence is shared between API nodes over NOTIFY, and search is Postgres full-text with trigram matching. The only other stateful service is S3-compatible storage for attachments.",
      },
      {
        title: "Tenancy by construction",
        body: "Every tenant-owned table carries the organization, repositories only accept a scope bound to one, foreign keys between tenant tables are composite so a row cannot point across workspaces, and a test walks the schema to make sure no table escapes the isolation suite.",
      },
      {
        title: "A monorepo with one-way dependencies",
        body: "Four apps (api, worker, web, site) over eight packages: contract, db, domain, auth, realtime, email, ui and shared configs. Apps depend on packages, the domain depends on nothing but Zod, and the web app can never import the database.",
      },
      {
        title: "Built for hands on the keyboard",
        body: "React Aria components throughout, drag and drop that works by keyboard and screen reader, a ⌘K palette, shortcuts for every view, light and dark themes, and a layout that folds down to a phone.",
      },
      {
        title: "Documented where people look",
        body: "An Astro landing page, Starlight docs with guides and the architecture, a generated API reference, fourteen decision records, and a README whose screenshots and demo are produced from the seeded stack by Playwright.",
      },
    ],
    highlights: [
      "Live board updates and presence over WebSockets, fed by a transactional outbox",
      "Descriptions written together with Yjs and named carets",
      "Contract-first API: typed RPC for the app, REST, OpenAPI and a generated reference for everyone else",
      "Sprint reports replayed from an append-only activity log",
      "Postgres for data, jobs, fan-out and search; no Redis",
      "Accessible drag and drop, a command palette and shortcuts everywhere",
      "Astro site, Starlight docs and fourteen architecture decision records",
      "489 tests, unit and integration on real Postgres plus Playwright journeys",
    ],
    decisions: [
      {
        chose: "one PostgreSQL for data, jobs and fan-out",
        over: "Redis with a separate queue",
        why: "pg-boss and LISTEN/NOTIFY carry this load easily and leave one thing to run and back up. Patchgrid uses Redis and BullMQ, so between them the two projects show both sides of that choice.",
      },
      {
        chose: "a transactional outbox",
        over: "publishing events after the commit",
        why: "An event written in the same transaction as its change can be late but never lost or invented. The cost is a relay process and a table to prune.",
      },
      {
        chose: "a contract-first API with oRPC",
        over: "hand-written routes and a separate schema",
        why: "One declaration gives the web app its types, third parties their REST endpoints and everyone the OpenAPI document. The contract has to be designed before the handler, which is the point.",
      },
      {
        chose: "tenancy enforced in the application",
        over: "row level security in the database",
        why: "Patchgrid already puts the boundary in Postgres. Here a scope every repository must take, composite foreign keys through the organization and a schema-walking test carry it, and the cost is that the discipline lives in review and tests.",
      },
      {
        chose: "fractional ranks for order",
        over: "integer positions",
        why: "A move writes one row and never renumbers its neighbours, which keeps optimistic updates simple. Keys can grow under repeated inserts into one gap, so a rebalance job exists, and it needed a lock shared with moves to stay correct.",
      },
      {
        chose: "Yjs for descriptions",
        over: "last write wins on a text field",
        why: "Two people typing in the same paragraph merge instead of overwriting each other. The document lives as binary state with a plain-text projection, so search still works.",
      },
      {
        chose: "notifications written in the causing transaction",
        over: "a job that creates them later",
        why: "A comment is never saved without the notifications it causes, or the other way round. Only email, which can wait and retry, is left to a job.",
      },
      {
        chose: "a Vite single-page app",
        over: "a server-rendered framework",
        why: "Everything is behind sign-in and live over a socket, so server rendering buys little. The public pages that do need indexing are a separate Astro site with Starlight docs.",
      },
    ],
    install: [
      {
        label: "clone it and start the services",
        command:
          "git clone https://github.com/KhaledSaeed18/team-flow.git && cd team-flow && bun install && cp .env.example .env && bun run infra:up",
        note: "bun 1.4 or later and docker; postgres, s3-compatible storage and mailpit",
      },
      {
        label: "migrate, seed and run",
        command: "bun run db:migrate && bun run db:seed && bun run dev",
        note: "sign in at localhost:5173 as demo@teamflow.dev with teamflow-demo",
      },
    ],
    timeline: [
      {
        date: "2026-02-21",
        title: "First commit",
        body: "The NestJS API, started in a 96-hour backend program where it ranked first in the cohort.",
      },
      {
        date: "2026-07-13",
        title: "v1 complete",
        body: "78 documented endpoints, notifications over Server-Sent Events and email, and 119 commits merged through pull requests.",
      },
      {
        date: "2026-10-29",
        title: "v1.0.0 kept, v2 specified",
        body: "The API tagged as v1.0.0. A vision, an architecture, a roadmap of ten milestones and the first decisions were written before the monorepo.",
      },
      {
        date: "2026-10-29",
        title: "v2.0.0",
        body: "All ten milestones released: workspaces, projects and workflows, the web app, real-time, planning and reports, collaboration, shared descriptions, search, the public API and the docs site.",
      },
      {
        date: "2026-10-30",
        title: "v2.0.1 to v2.0.4",
        body: "Fixes from a three-way bug review, full-width layouts with a layout guard, and one brand across the app, docs, email and README.",
      },
      {
        date: "2026-10-30",
        title: "v2.0.5",
        body: "Rank rebalancing, the last deferred ordering job; a drawer layout for phones; and a recorded demo of two people on one board.",
      },
      {
        date: "2026-10-30",
        title: "v2.0.7 and v2.0.8",
        body: "Two full review rounds and a hands-on QA pass: deadlocks, read-only archives, auth hardening and failure states fixed, each with a test that reproduces it. 2.0.8 refreshed every screenshot to the current app.",
      },
    ],
    faq: [
      {
        q: "How do live updates reach everyone?",
        a: "A change and its event are committed together. A worker relays new events through Postgres LISTEN/NOTIFY to every API node, which pushes them over WebSockets to people subscribed to that project. Clients patch their cache only when the version moves forward, so a late event never undoes a newer one.",
      },
      {
        q: "What happens when two people edit the same task?",
        a: "Fields carry a version, so the second save of a stale copy is refused as a conflict; the board refreshes and says why. Descriptions merge character by character instead, and two cards dropped into the same gap get distinct positions.",
      },
      {
        q: "How is the code organised?",
        a: "A Bun and Turborepo monorepo: api, worker, web and site apps over contract, db, domain, auth, realtime, email and ui packages. Each API feature goes contract, repository, service, router and integration test, and dependencies only point from apps to packages.",
      },
      {
        q: "How is it tested?",
        a: "Unit and integration tests with bun test, the integration ones against real Postgres: each file gets a fresh database cloned from a migrated template in milliseconds. Playwright runs journeys against a seeded stack, including two people on one board and layout guards at desktop and phone sizes, and CI runs all of it on every pull request.",
      },
      {
        q: "Is there documentation?",
        a: "Yes, in three places: Starlight docs with guides and the architecture, a generated API reference served by the API, and a docs folder with the vision, roadmap, conventions and fourteen decision records.",
      },
      {
        q: "Can I try it?",
        a: "It is not hosted, by decision. Locally it is Docker for Postgres, storage and mail, then migrate, seed and one dev command. The seed has six weeks of history; open a second browser as maya@northwind.test to watch changes arrive.",
      },
      {
        q: "What happened to the first version?",
        a: "The NestJS and Prisma API is tagged as v1.0.0 and kept in the repository. Version 2 is a rewrite, not an upgrade: a new stack, a web app, real-time, docs and tests.",
      },
      {
        q: "How is it different from Patchgrid?",
        a: "On purpose, in almost every layer. Patchgrid is NestJS, Next.js, Prisma with row level security, Redis and BullMQ, and server-sent events. TeamFlow is Bun, Hono with oRPC, Drizzle with application-level tenancy, Postgres alone for jobs and fan-out, and WebSockets with Yjs.",
      },
    ],
    related: [
      "patchgrid",
      "node-authentication-template",
      "node-express-boilerplate",
    ],
  },
  {
    slug: "node-authentication-template",
    name: "Node auth template",
    updatedAt: "2026-10-19",
    tagline:
      "Passkeys, OpenID Connect and revocable sessions in an authentication backend ready to fork.",
    summary:
      "An Express 5 and TypeScript authentication API on PostgreSQL and Prisma 7, with passwordless passkeys, TOTP recovery codes and a headless OpenID Connect provider. Rotating tokens, account self-service, reliable email delivery and tracing cover the work around sign-in too. Version 3.2.0 is documented by nine decision records and a STRIDE threat model, and tested against a real PostgreSQL in CI.",
    year: 2025,
    group: "platforms",
    kind: "Authentication service",
    object: "padlock",
    stock: "teal",
    stack: [
      "Node.js",
      "TypeScript",
      "Express",
      "PostgreSQL",
      "Prisma",
      "Zod",
      "WebAuthn",
      "OpenID Connect",
      "Argon2id",
      "Redis",
      "OpenTelemetry",
      "Vitest",
      "Docker",
    ],
    repo: "node-authentication-template",
    links: [
      { label: "Source", href: gh("node-authentication-template") },
      {
        label: "Architecture",
        href: `${gh("node-authentication-template")}/blob/main/docs/architecture.md`,
      },
      {
        label: "Decisions",
        href: `${gh("node-authentication-template")}/tree/main/docs/adr`,
      },
      {
        label: "Changelog",
        href: `${gh("node-authentication-template")}/blob/main/CHANGELOG.md`,
      },
    ],
    status: "Released and maintained",
    platform: "Node.js 24, PostgreSQL 18; Redis optional",
    audience: "teams that need sign-in done properly before the product exists",
    plain:
      "Every app needs a way to sign people in, and getting it wrong is how accounts get stolen. This is a ready-made sign-in service: passwords, fingerprint or face passkeys, two-factor codes, sign in with for other apps, and a page where people see and end their own sessions. Every risky step is logged and emailed to the account owner.",
    proof: [
      {
        value: "171",
        label: "tests against real postgresql",
        note: "22 files, the ci run for v3.2.0 on 9 oct 2026",
      },
      {
        value: "9",
        label: "decision records",
        note: "plus a stride threat model that lists its residual risks",
      },
      {
        value: "350 MB",
        label: "api image, down from 730",
        note: "runtime and migrate images from one dockerfile, amd64",
      },
      {
        value: "1",
        label: "required dependency",
        note: "postgresql; redis only for shared rate limits",
      },
    ],
    problem:
      "Authentication is more than issuing a token. People need passwordless sign-in, a way to recover a second factor, control over their sessions and their data, and an identity other apps can trust. The starter should handle those lifecycles together.",
    approach: [
      {
        title: "Passkeys and a recoverable second factor",
        body: "WebAuthn passkeys support sign-in without typing an email or password, with user verification, single-use challenges and clone detection. Password sign-in can require a short-lived TOTP challenge, with encrypted secrets, replay protection and ten one-time recovery codes.",
      },
      {
        title: "An identity other apps can use",
        body: "A headless OpenID Connect provider supports authorization code flow with PKCE, discovery, userinfo and consent for third-party clients, with token introspection and revocation on main. Access and ID tokens use rotating ES256 signing keys published through JWKS, so other services can verify them.",
      },
      {
        title: "Sessions you can actually end",
        body: "Opaque refresh tokens rotate on every use; reuse revokes the session, with a ten-second grace for two tabs refreshing at once. Every authenticated request checks that its server-side session is active. Users can list sessions, revoke one, log out everywhere and inspect a paginated login history.",
      },
      {
        title: "The whole account lifecycle",
        body: "Email verification, password reset and confirmed email changes use single-use codes stored as HMACs, with attempt limits and resend cooldowns. Users can edit their profile, export their account data and delete their account after re-authentication.",
      },
      {
        title: "Security at each boundary",
        body: "Argon2id replaces bcrypt, upgrading existing hashes on sign-in. Breached passwords are screened against Have I Been Pwned by k-anonymity, failed sign-ins trigger account lockout, and recovery endpoints avoid revealing whether an account exists. Rate limits can share a Redis store, with Helmet, strict CORS and validated configuration around the API.",
      },
      {
        title: "Delivery and operations built in",
        body: "A PostgreSQL outbox commits email and security notices with the change that caused them, then retries delivery through workers. OpenTelemetry traces and business metrics, redacted structured logs, health checks and OpenAPI docs make the service inspectable. Integration tests use a real database; CI scans code and container images.",
      },
    ],
    highlights: [
      "Passwordless WebAuthn passkeys and TOTP with one-time recovery codes",
      "OpenID Connect with PKCE, consent and rotating ES256 keys",
      "Refresh token reuse detection and immediate session revocation in the API",
      "Confirmed email changes, account data export and self-service deletion",
      "Transactional email outbox, security alerts and an account activity log",
      "OpenTelemetry, OpenAPI, database integration tests and container security scans",
    ],
    decisions: [
      {
        chose: "server-side sessions with rotating opaque refresh tokens",
        over: "stateless refresh tokens or a denylist",
        why: "One indexed lookup per request buys immediate revocation, so logout means logout. Verifiers that only check the JWKS cannot see a revocation until the access token expires, which is why introspection exists for the cases that matter.",
      },
      {
        chose: "a modular monolith with one composition root",
        over: "a dependency injection container or NestJS",
        why: "Plain constructors keep the wiring readable in a single function. The cost is that the composition root grows with every module, which is visible rather than hidden.",
      },
      {
        chose: "PostgreSQL as the only required dependency",
        over: "a message broker and a cache",
        why: "The outbox uses row locks with skip-locked, concurrency uses conditional updates and advisory locks, and delivery is at least once so handlers are idempotent. Redis is optional and only shares rate-limit counters across instances. Delivery latency is up to a second.",
      },
      {
        chose: "ES256 tokens with rotating keys in JWKS",
        over: "HS256 shared secrets or RS256",
        why: "A shared secret means every verifier can also forge. RS256 tokens are bigger and EdDSA has weaker gateway support. Keys rotate every thirty days and the service fails closed if a key cannot be decrypted, so a misconfigured instance cannot retire the others' keys.",
      },
      {
        chose: "a headless OpenID Connect provider",
        over: "hosted login pages or a provider library",
        why: "The authorize endpoint hands an interaction id to your own front end, which signs the user in through the normal API. No implicit or hybrid flow, PKCE S256 is mandatory, and dynamic client registration and back-channel logout are deliberately not built.",
      },
    ],
    screens: [
      {
        src: "docs",
        title: "The API reference",
        caption:
          "The Scalar reference served at /docs from the OpenAPI document, with the routes grouped into auth, two-factor, sessions, passwords, passkeys, users and OpenID Connect.",
      },
      {
        src: "signup",
        title: "Sign up, verify, sign in",
        caption:
          "An account created with curl, the six-digit code read back from the dev inbox, then a sign-in that returns an ES256 access token and an opaque refresh token.",
      },
      {
        src: "verify-email",
        title: "The verification email",
        caption:
          "The code as it arrives, caught by Mailpit in development, with its fifteen-minute expiry stated.",
      },
      {
        src: "oidc",
        title: "Tokens other services can check",
        caption:
          "The discovery document advertises ES256 and PKCE S256, and jwt-toolkit verifies the access token against the published JWKS. Its HTTP warning is expected on localhost.",
      },
      {
        src: "reuse",
        title: "A replayed refresh token",
        caption:
          "Reusing a rotated refresh token after the ten-second grace is caught as TOKEN_REUSED, its successor stops working, and the session's access token is refused.",
      },
      {
        src: "alert-email",
        title: "The alert that follows",
        caption:
          "The same replay emails the account owner that the session was signed out, with the time and IP address.",
      },
    ],
    install: [
      {
        label: "run the whole stack",
        command:
          "export ENCRYPTION_KEY=$(openssl rand -base64 32) && docker compose up --build",
        note: "api at localhost:4000/api/v1, mailpit at localhost:8025",
      },
      {
        label: "run the tests against a real database",
        command:
          "docker compose up -d db && TEST_DATABASE_URL=postgresql://postgres:postgres@localhost:5432/auth_test yarn test",
      },
      {
        label: "bring up grafana with traces and metrics",
        command:
          "docker compose -f compose.yaml -f compose.observability.yaml up --build",
        note: "grafana at localhost:3001",
      },
    ],
    timeline: [
      {
        date: "2025-03-09",
        title: "First commit",
        body: "A JWT authentication API on Express, Prisma and PostgreSQL.",
      },
      {
        date: "2026-10-09",
        title: "v2.0.0",
        body: "Reworked into modules: Argon2id, server-side sessions with rotating refresh tokens, 2FA recovery codes, lockout, HMAC codes, OpenAPI, Docker and CI.",
      },
      {
        date: "2026-10-09",
        title: "v3.0.0 and v3.1.0",
        body: "Passkeys, the transactional outbox, ES256 tokens with JWKS, the activity log and security alerts, OpenTelemetry, scans, decision records and the threat model, then the headless OpenID Connect provider.",
      },
      {
        date: "2026-10-09",
        title: "v3.2.0",
        body: "Confirmed email change, account deletion, data export, breached-password screening, and a separate migrate image that cut the API image from 730 MB to about 350 MB. Introspection and revocation followed on main.",
      },
    ],
    faq: [
      {
        q: "Can I run it without Redis?",
        a: "Yes. PostgreSQL is the only required service. Redis only shares rate-limit counters between instances when you scale out.",
      },
      {
        q: "How do my other services verify its tokens?",
        a: "Fetch the JWKS endpoint and verify the ES256 token by its key id. Offline verification cannot see a revocation until the token expires, at most fifteen minutes, so call the introspection endpoint when that matters.",
      },
      {
        q: "Does it render login pages for OpenID Connect?",
        a: "No. It is headless. The authorize endpoint redirects to your front end with an interaction id, your page signs the user in through the regular API, and completes the interaction.",
      },
      {
        q: "What happens if a refresh token is stolen?",
        a: "Tokens rotate on every use. Presenting an old one revokes the whole session and emails the owner, with a ten-second grace window so two tabs refreshing at once do not lock each other out.",
      },
      {
        q: "How are emails sent reliably?",
        a: "Each email is written to an outbox row in the same transaction as the change that caused it, then delivered by a worker with exponential backoff. The worker runs in-process or as a separate container.",
      },
    ],
    related: [
      "node-express-boilerplate",
      "sleep-track",
      "jwt-toolkit",
      "patchgrid",
    ],
  },
  {
    slug: "sleep-track",
    name: "SleepTrack",
    updatedAt: "2026-10-30",
    tagline:
      "A sleep journal with an analytics engine: an async FastAPI service and a Next.js and daisyUI app.",
    summary:
      "SleepTrack turns logged nights into a nightly score, trends, a chronotype estimate, the habits that help or hurt your sleep and a weekly report. Version 2 is a ground-up rewrite: an async FastAPI service on PostgreSQL and Redis with a background worker, and a Next.js 16 app typed from the API's OpenAPI schema, with a one-click demo and a mock API so the whole interface runs offline.",
    year: 2025,
    group: "platforms",
    kind: "Full-stack app",
    object: "moon",
    stock: "stone",
    stack: [
      "Python",
      "FastAPI",
      "SQLAlchemy",
      "PostgreSQL",
      "Redis",
      "ARQ",
      "TypeScript",
      "Next.js",
      "daisyUI",
      "TanStack Query",
      "Playwright",
      "Docker",
    ],
    repo: "sleep-track-backend",
    repos: [
      {
        repo: "sleep-track-backend",
        role: "The API and analytics engine",
        body: "An async FastAPI service on PostgreSQL and Redis with an ARQ worker for the weekly reports. Sessions rotate, passwords are hashed with Argon2id, every night is stored in the user's own time zone, and the analytics module turns logged nights into a score, trends, a chronotype estimate and habit correlations. 1,032 tests at 98% coverage.",
      },
      {
        repo: "sleep-track-frontend",
        role: "The web app",
        body: "Next.js 16 and React 19 with daisyUI, typed end to end from the API's OpenAPI schema. A sleep timer, journal, analytics and insights, a command menu, light and dark themes, a one-click demo and a mock API so the whole interface runs with no backend. Playwright covers the flows.",
      },
    ],
    stat: { label: "tests", value: "1,032 at 98% coverage" },
    links: [
      { label: "API source", href: gh("sleep-track-backend") },
      { label: "Client source", href: gh("sleep-track-frontend") },
      {
        label: "Architecture",
        href: `${gh("sleep-track-backend")}/blob/main/docs/architecture.md`,
      },
      {
        label: "Analytics formulas",
        href: `${gh("sleep-track-backend")}/blob/main/docs/analytics.md`,
      },
    ],
    platform:
      "Python 3.13 and Node.js 24, with PostgreSQL 17 and Redis 8 in Docker",
    audience:
      "anyone curious why some nights are better, and engineers reading a full-stack reference",
    plain:
      "SleepTrack is a diary for your nights. Tap a timer at bedtime or log a night in seconds, tag it with habits like caffeine or exercise, and it works out a score, your natural rhythm, how steady your schedule is and which habits help or hurt, then emails you a weekly report. Every night is kept in your own time zone, and you can try it with a click, no sign-up.",
    proof: [
      {
        value: "1,032",
        label: "backend tests",
        note: "run against real postgresql and redis in ci, 37 seconds",
      },
      {
        value: "98%",
        label: "test coverage",
        note: "line and branch, measured on the api service; the floor is 85%",
      },
      {
        value: "84",
        label: "client unit tests",
        note: "plus 16 playwright flows against the live api in ci",
      },
      {
        value: "90",
        label: "nights seeded by the demo",
        note: "one click, no sign-up; the account deletes itself after a day",
      },
    ],
    problem:
      "Logging sleep is the easy part. Making the log useful means knowing which night a session belongs to, which habits change your sleep and how steady your schedule really is, all in your own time zone and behind an account system you can trust with health data.",
    approach: [
      {
        title: "Analytics that respect the clock",
        body: "Bedtimes are averaged as angles, so 23:30 and 00:30 average to midnight instead of noon, and every night belongs to the date it began in the user's time zone. The API computes a weighted score from duration, quality, latency, awakenings and bedtime, plus consistency, sleep debt, streaks, chronotype and social jet lag, cached per user in Redis and invalidated by a version number.",
      },
      {
        title: "Insights in plain language",
        body: "A rule engine behind a pluggable provider compares nights with and without each tag and ranks findings such as caffeine lowering your sleep quality. An ARQ worker emails weekly reports in each user's time zone, sends optional bedtime reminders and clears out demo accounts.",
      },
      {
        title: "Sessions built to be trusted",
        body: "Argon2id passwords, 15-minute access tokens and hashed refresh tokens that rotate on every use: reuse revokes the device, with a short grace window for two tabs refreshing at once. CSRF protection, Redis rate limits, device management, an audit log, email verification and optional Google sign-in with PKCE sit around it.",
      },
      {
        title: "Rules the database enforces",
        body: "PostgreSQL rejects overlapping nights with an exclusion constraint, allows one running timer per user through a partial unique index and searches notes with a trigram index. Every error leaves the API as an RFC 9457 problem document with a stable code.",
      },
      {
        title: "A client typed from the schema",
        body: "The Next.js app generates its types from the OpenAPI schema, keeps the access token in memory and refreshes it single-flight. A same-origin route handler streams /api to the service and forwards the client address, so rate limits see real users. It has two themes, a command menu with shortcuts for every page, a mobile dock, a year heatmap and charts with table views.",
      },
      {
        title: "Tested against the real thing",
        body: "Over a thousand backend tests run on real PostgreSQL and Redis, and Playwright drives sign-up with email confirmation, the journal, the timer and settings against the live API in CI. A mock API lets every page run offline, and a screenshot script visits every page in both themes and fails on any console error.",
      },
    ],
    highlights: [
      "Weighted sleep score with circular bedtime statistics, chronotype and tag impact",
      "Rotating refresh tokens with reuse detection and CSRF protection",
      "Overlapping nights rejected by a Postgres exclusion constraint",
      "Weekly email reports and bedtime reminders from a background worker",
      "Client types generated from the API's OpenAPI schema; mock API for offline work",
      "1,032 backend tests at 98% coverage plus Playwright end-to-end tests in CI",
    ],
    decisions: [
      {
        chose: "SQLAlchemy 2 async with Alembic",
        over: "the Tortoise ORM of version 1",
        why: "Repositories own queries and services own transactions, every relationship load is explicit because async forbids lazy loading, and the whole thing types under strict mypy. More verbose, and CI pays for it by running every migration up, check and down.",
      },
      {
        chose: "a session denylist in Redis that fails open",
        over: "checking the database on every request",
        why: "One Redis EXISTS per request keeps revocation immediate at almost no cost. If Redis is down, access tokens are honoured until they expire in fifteen minutes. The trade-off is written down in the decision record rather than hidden.",
      },
      {
        chose: "a route handler proxy in the Next.js app",
        over: "Next.js rewrites",
        why: "Rewrites do not add the forwarded client address, so the API would see one IP for every user and rate limits would break. The handler also reads the API address at runtime, so one image serves every environment.",
      },
      {
        chose: "the overlap rule enforced twice",
        over: "a check in the service alone",
        why: "The service gives a friendly error. The PostgreSQL exclusion constraint catches the race the service cannot see when two requests land at once.",
      },
      {
        chose: "ARQ behind a queue protocol",
        over: "Celery or a broker",
        why: "ARQ runs on the Redis already there, and an eager implementation runs jobs in-process for tests and single-container deployments. ARQ is in maintenance mode, which is accepted with the migration path contained to one adapter.",
      },
    ],
    screens: [
      {
        src: "dashboard",
        title: "The dashboard",
        caption:
          "Last night's arc against the goal, the sleep score, a timer to tap at bedtime, seven-night averages and the last thirty nights as bars.",
      },
      {
        src: "analytics",
        title: "Analytics",
        caption:
          "Nightly duration, score and quality over a chosen range, and when you sleep as bars from bedtime to wake time against your bedtime window.",
      },
      {
        src: "insights",
        title: "Insights",
        caption:
          "Patterns found in the nights, ranked by how much they matter: a tag that lowers quality, one that helps, a weekend shift, and tips.",
      },
      {
        src: "journal",
        title: "The journal",
        caption:
          "Every logged night with its tags, mood and notes, editable in place.",
      },
      {
        src: "weekly-report",
        title: "The weekly report",
        caption:
          "The same report the worker emails on Monday, rendered in the app.",
      },
      {
        src: "command-menu",
        title: "The command menu",
        caption:
          "Log a night, start the timer, export your data or jump anywhere, with the keyboard shortcuts shown beside each entry.",
      },
      {
        src: "landing",
        title: "The landing page",
        caption:
          "What the app does and a one-click demo; this capture runs against the in-browser mock API, with no backend at all.",
      },
    ],
    install: [
      {
        label: "run the api, database, redis and mail catcher",
        command:
          "git clone https://github.com/KhaledSaeed18/sleep-track-backend.git && cd sleep-track-backend && docker compose up -d --build && make seed",
        note: "api docs at localhost:8000/api/v1/docs, mailpit at localhost:8025",
      },
      {
        label: "run the web app against it",
        command:
          "git clone https://github.com/KhaledSaeed18/sleep-track-frontend.git && cd sleep-track-frontend && pnpm install && cp .env.example .env.local && pnpm dev",
        note: "node 24 and pnpm 12; or set next_public_api_mocking=true for no backend at all",
      },
      {
        label: "run the backend suite",
        command: "make infra && make test",
      },
    ],
    timeline: [
      {
        date: "2025-06-15",
        title: "First commits",
        body: "A FastAPI service on Tortoise ORM and a Create Next App client, started the same day.",
      },
      {
        date: "2026-10-12",
        title: "v2.0.0",
        body: "Both sides rewritten from the ground up: SQLAlchemy async, Alembic, Argon2id, rotating sessions, the analytics engine and worker on one side; Next.js 16, React 19, daisyUI 5, typed client, command menu and Playwright on the other.",
      },
    ],
    faq: [
      {
        q: "Can I try it without signing up?",
        a: "Yes. One click creates a throw-away account with about ninety nights of tagged history. A scheduled job deletes demo accounts after twenty-four hours.",
      },
      {
        q: "How is the sleep score computed?",
        a: "A weighted sum of duration against your goal, quality, latency, awakenings and bedtime adherence, each clamped between zero and one. Inputs you did not log drop out and the remaining weights renormalise. The full formulas are in the analytics document.",
      },
      {
        q: "Why do 23:30 and 00:30 average to midnight?",
        a: "Bedtimes are treated as angles on a 24-hour circle and averaged with circular statistics, so the wrap past midnight does not drag the average to noon.",
      },
      {
        q: "What happens if two tabs refresh at once?",
        a: "Within a ten-second grace window the second presentation of a rotated refresh token is simply rejected. Outside it, reuse is treated as theft: the device session is revoked and the account owner gets an email.",
      },
      {
        q: "Can I run the interface without the backend?",
        a: "Yes. One environment flag switches the app to a stateful mock API in the browser with seeded nights, so every page works offline.",
      },
    ],
    related: ["node-authentication-template", "patchgrid"],
  },
  {
    slug: "deck-kit",
    name: "deck-kit",
    updatedAt: "2026-12-10",
    tagline:
      "HTML slides, a synced presenter view and one file that runs with Wi-Fi off.",
    summary:
      "A reusable presentation kit built with plain HTML, CSS and TypeScript. Write slides as small HTML files, present with step-aware notes and a pace timer, then ship a self-contained deck or PDF. Four portable agent skills guide research, writing, verification and design, with a review stop after each phase; since v1.2.0 they work with Codex, Claude Code and any agent that reads AGENTS.md.",
    year: 2026,
    group: "tools",
    kind: "Presentation toolkit",
    object: "presentation",
    stock: "bone",
    stack: [
      "TypeScript",
      "Vite",
      "HTML",
      "CSS",
      "Vitest",
      "Playwright",
      "Biome",
    ],
    repo: "deck-kit",
    org: "mcce-lab",
    links: [
      { label: "Source and template", href: lab("deck-kit") },
      {
        label: "Use this template",
        href: "https://github.com/new?template_name=deck-kit&template_owner=mcce-lab",
      },
      {
        label: "Authoring guide",
        href: `${lab("deck-kit")}/blob/main/docs/authoring.md`,
      },
      { label: "Example decks", href: `${lab("deck-kit")}/tree/main/examples` },
      {
        label: "v1.3.0 release",
        href: `${lab("deck-kit")}/releases/tag/v1.3.0`,
      },
    ],
    status: "Released, MIT licensed",
    platform: "Node.js 22.12 or later to build; any browser to present",
    audience:
      "people who give talks and want them in a repository, not a cloud",
    plain:
      "A talk needs slides, a script, a shorter version for when time runs out, and a plan for the moment the venue Wi-Fi fails. deck-kit keeps all of that in one folder: slides are small web pages, the presenter screen shows your notes and pace, and the whole talk builds into a single file that opens from a USB stick. AI helpers can draft and fact-check the talk, but you approve every step.",
    proof: [
      {
        value: "1",
        label: "file to present offline",
        note: "deck.html includes the slides, assets and presenter view",
      },
      {
        value: "0",
        label: "network requests at runtime",
        note: "fonts, icons and images ship in the build; tests block external requests",
      },
      {
        value: "80",
        label: "unit tests, 72 engine browser tests",
        note: "v1.3.0 release run, chromium and webkit; four expected skips",
      },
      {
        value: "15 kB",
        label: "gzipped javascript for the starter deck",
        note: "no ui framework and no presentation library",
      },
    ],
    problem:
      "A talk needs more than slides: a script, a shorter cut, reliable presenter controls and a fallback when the network fails. I wanted to keep all of that in a repository, reuse the engine for the next talk and change the design without rewriting the content.",
    approach: [
      {
        title: "Content, theme and engine stay separate",
        body: "Each slide is an HTML partial with semantic markup, build steps and speaker notes. A deck manifest sets the order, timing and alternate profiles. CSS tokens and layouts own the design; the vanilla TypeScript engine handles navigation on a fixed 1920 by 1080 canvas, scaled to fit the screen, and tests enforce that the engine holds no visual literals.",
      },
      {
        title: "A presenter view that keeps up",
        body: "The presenter sees the current step, next slide, highlighted script and pace against target timings. Either window can advance the talk. BroadcastChannel sync has an opener fallback for local files; keyboard, clicker and touch controls share the same navigation, with overview and blackout a key away.",
      },
      {
        title: "A workflow with review built in",
        body: "Four skills create a talk, add slides, retheme it or prepare delivery. The new-deck workflow moves through brief, research, content, verification and design, pausing for review at each phase. Nothing on screen changes without approval: unapproved text is marked and fails the lint until resolved.",
      },
      {
        title: "Lint for slides",
        body: "A dev overlay and a check command flag too much prose per slide, em dashes, exclamation marks, emoji, inline styles and tables without captions. A live region announces slides, hidden slides are inert, and axe runs on every slide.",
      },
      {
        title: "Ready for the room, with a fallback",
        body: "Vite builds a static site or one deck.html that opens from a USB stick, including the presenter view. Export slides to PDF and notes to a printable script. Separate engine and deck browser suites check navigation, sync, slide fit, accessibility, print and offline behavior.",
      },
    ],
    highlights: [
      "Single-file offline delivery, static hosting and PDF export",
      "Two-way presenter sync with step-aware notes and a persistent timer",
      "Alternate talk profiles with their own slide order and target timings",
      "Keyboard and clicker controls, a laser pointer, overview, blackout and touch navigation",
      "Portable agent skills with explicit review stages, AGENTS.md canonical",
      "Two complete talks with distinct themes on the same framework-free engine",
    ],
    decisions: [
      {
        chose: "a fixed 1920 by 1080 canvas scaled to the screen",
        over: "responsive slides that reflow",
        why: "Layouts never reflow, so what you rehearsed is what the room sees. The cost is letterboxing on screens with another aspect ratio.",
      },
      {
        chose: "no runtime network requests",
        over: "web fonts and hosted icons",
        why: "Fonts and icons are packages in the build and images live in the repository. The offline tests block every external request, so the day the venue Wi-Fi fails is a tested path.",
      },
      {
        chose: "one AGENTS.md with CLAUDE.md as a symlink",
        over: "per-agent instruction files",
        why: "Codex, Claude Code and any agent that reads the file get the same workflow and the same review stops. Windows needs symlinks enabled, and the docs say to fall back to plain files if they break.",
      },
      {
        chose: "shortcuts by physical key",
        over: "by letter",
        why: "The same keys work on AZERTY and Arabic layouts, and Ctrl, Cmd and Alt are left to the browser.",
      },
    ],
    screens: [
      {
        src: "title",
        title: "The Wi-Fi example deck",
        caption:
          "The title slide of the first example, a neo-brutalist theme on the same engine as every other deck.",
      },
      {
        src: "slide",
        title: "A slide fully stepped",
        caption:
          "A table and its three conclusions after every step has been revealed; each step is its own line in the presenter's script.",
      },
      {
        src: "presenter",
        title: "The presenter window",
        caption:
          "The current slide at its live step, the next slide, the script with the current step marked, the pace against the plan, and a link status to the audience window.",
      },
      {
        src: "overview",
        title: "The overview grid",
        caption:
          "Every slide as a card, reached with one key; arrows move and Enter jumps.",
      },
      {
        src: "slide2",
        title: "Mid-slide",
        caption:
          "A diagram slide after its first step, with three more to reveal.",
      },
      {
        src: "help",
        title: "The keyboard reference",
        caption:
          "Every key the engine answers, shown in the deck with a single question mark.",
      },
    ],
    install: [
      {
        label: "start a talk from the template",
        command: "pnpm install && pnpm dev",
        note: "after use this template on github; presenter view at /presenter.html",
      },
      {
        label: "build the one-file deck for a usb stick",
        command: "pnpm build:single",
        note: "dist-single/deck.html opens by double-click",
      },
      {
        label: "export slides to pdf",
        command: "pnpm pdf",
      },
    ],
    timeline: [
      {
        date: "2026-10-14",
        title: "v1.0.0",
        body: "The engine, presenter sync, profiles, slide lint, the single-file build, the browser suites and four Claude Code skills, with the wireless networks talk as the example.",
      },
      {
        date: "2026-10-14",
        title: "v1.1.0",
        body: "A second complete talk on introductory cryptography with its brief, plan, decisions and fact log published as a worked example.",
      },
      {
        date: "2026-10-14",
        title: "v1.2.0",
        body: "Portable workflows: AGENTS.md canonical, skills moved to a shared folder, tool-neutral instructions that disclose separate passes when an agent has no subagents.",
      },
      {
        date: "2026-11-03",
        title: "v1.3.0",
        body: "A laser pointer on the L key: a red dot with a short fading trail that rings the block under it, and can be driven from the presenter window. The idle cursor now hides itself.",
      },
      {
        date: "2026-12-07",
        title: "Moved to MCCE Lab",
        body: "The repository moved from my account to the MCCE Lab organization, beside MCCE and agentic-thesis-kit. It took its own icon in the lab's family, a slide with a play mark, and its links and template button now point there. The engine is unchanged since v1.3.0.",
      },
    ],
    faq: [
      {
        q: "Does it work with Wi-Fi off?",
        a: "Yes. There are no runtime requests, and the single-file build produces one deck.html that runs from a USB stick, presenter view included.",
      },
      {
        q: "Do I need an AI agent to use it?",
        a: "No. Slides are HTML partials you can write by hand. The skills are there for Codex, Claude Code or any agent that reads AGENTS.md, and they stop for your review after each phase.",
      },
      {
        q: "Can one talk have a short version?",
        a: "Yes. A profile has its own slide order and target timings, and the PDF export produces each profile.",
      },
      {
        q: "What stops the AI from changing my facts?",
        a: "On-screen content never changes without approval. Text an agent is unsure about is marked, and a marked slide fails the lint until you resolve it.",
      },
    ],
    related: ["agentic-thesis-kit", "dotclaude", "mcce"],
  },
  {
    slug: "agentic-thesis-kit",
    name: "agentic-thesis-kit",
    updatedAt: "2026-12-10",
    tagline:
      "Agent skills that take a thesis from the first idea to the finished report, in the university's own Word template.",
    search: {
      title: "agentic-thesis-kit: AI agent skills for writing a thesis in Word",
      description:
        "An open-source Claude Code plugin that takes a thesis from topic ideas to the finished Word report, with every citation checked and every result traced to its run.",
    },
    summary:
      "A Claude Code plugin of thirteen agent skills for students writing a thesis. It checks topic ideas against recent papers, writes the proposal, searches and verifies the literature, drafts chapters from checked sources, records experiments and plots from them, keeps the supervisor's feedback as rules, and builds the report in the university's Word template through Word itself. Every step ends with a check, and the choices stay with the students.",
    year: 2026,
    group: "tools",
    kind: "AI thesis toolkit",
    object: "book",
    stock: "terracotta",
    stack: [
      "Python",
      "Claude Code",
      "Agent Skills",
      "Microsoft Word COM",
      "PyMuPDF",
      "OpenAlex",
      "Crossref",
      "matplotlib",
    ],
    repo: "agentic-thesis-kit",
    org: "mcce-lab",
    links: [
      { label: "Source", href: lab("agentic-thesis-kit") },
      { label: "Install", href: `${lab("agentic-thesis-kit")}#install` },
      {
        label: "Demo thesis",
        href: `${lab("agentic-thesis-kit")}/tree/main/examples/demo-thesis`,
      },
      {
        label: "Decisions",
        href: `${lab("agentic-thesis-kit")}/blob/main/docs/decisions.md`,
      },
      {
        label: "Changelog",
        href: `${lab("agentic-thesis-kit")}/blob/main/CHANGELOG.md`,
      },
    ],
    status: "Released, Apache 2.0 licensed",
    platform:
      "Windows with desktop Microsoft Word, Python 3.11 or later and Claude Code",
    audience: "students writing a thesis, starting with the LIU MCCE program",
    plain:
      "A thesis means finding a topic, reading dozens of papers, running experiments, keeping up with a supervisor and finally fighting the university's Word template. This kit gives an AI assistant careful steps for each part: it checks that every source is real and every number matches where it came from, and it lays the report out in the official template. The students still make every choice, and the drafts mark the places only they can fill.",
    proof: [
      {
        value: "13",
        label: "skills, from topic ideas to the report",
        note: "each one a /thesis: command; presentation and defense come later",
      },
      {
        value: "176",
        label: "unit tests",
        note: "v0.5.1, run with no network: a fake one answers with trimmed real records",
      },
      {
        value: "7",
        label: "real sources in the demo thesis",
        note: "each checked against its crossref, datacite or arxiv record",
      },
      {
        value: "56",
        label: "decisions recorded with their reasons",
        note: "docs/decisions.md, never rewritten, only replaced",
      },
    ],
    problem:
      "A thesis is a year of small steps that each fail in their own way: a topic someone already did, a citation that does not exist, a number copied wrong, a supervisor's comment lost in an email, and a report that breaks the template the week it is due. General AI writing tools make the second and third worse. I wanted help that checks its own work, leaves the judgement with the students and gets the Word template right.",
    approach: [
      {
        title: "Thirteen skills, one per stage",
        body: "ideate checks topic candidates against recent papers and the program's topic checks, proposal writes the proposal, literature searches, screens and takes notes with exact pages, write drafts chapters from those notes, experiments and figures record runs and plot them, supervisor and progress keep the exchanges with the supervisor, and report builds the document. Each is one /thesis: command or a plain request, and a student can start at any stage.",
      },
      {
        title: "Every citation from a checked record",
        body: "Sources come from open scholarly services: OpenAlex to search, the DOI's registration agency for the record of truth, arXiv and Europe PMC for text. Each bib entry is written from that record and never typed, retracted papers are flagged, and every number in a cited sentence has to be found in the source with its page. The kit never calls a topic novel; it says which searches found nothing.",
      },
      {
        title: "Every result from a recorded run",
        body: "The experiment plan is agreed before any run. Each run gets one read-only folder with its command, the code's commit, the data's hashes, the environment, the log and the metrics, and failed runs stay. A result in a draft carries its run or comes from a table made from the runs, and a check compares them at the precision printed. Figures are made by scripts with a record of their inputs, so a stale one is caught.",
      },
      {
        title: "Word does the formatting",
        body: "The report engine drives desktop Word through its object model, so styles, captions, cross-references and the IEEE reference list are Word's own fields. It never edits a .docx file's internals or the template, audits the report against a read-only copy of it, and saves dated snapshots with PDF pages to look at.",
      },
      {
        title: "Universities in packs, the supervisor in rules",
        body: "Everything that belongs to one program, its template, chapters, deliverables, grading and rules, sits in a pack; the first is LIU's MCCE program. A supervisor's feedback becomes a rule only after the students agree, with the skills it applies to and how it is checked, and every other skill reads it. The kit drafts messages to the supervisor and never sends them.",
      },
    ],
    highlights: [
      "Thirteen skills from topic ideas to the finished report, as /thesis: commands or plain requests",
      "Citations from checked records, retractions flagged, every number matched to its page",
      "Experiment runs kept read-only, failed ones included, and results checked against them",
      "The report built by Word itself in the university's template, then audited before hand-in",
      "Supervisor feedback kept as rules the other skills follow, and a weekly progress summary with evidence",
      "A safety hook that keeps the template, snapshots, returned files and recorded runs read-only",
      "A fictional demo thesis on real, checked sources that shows every skill's output",
    ],
    decisions: [
      {
        chose: "driving Word through its object model",
        over: "editing the .docx files directly",
        why: "Word's own fields, captions, cross-references and lists stay correct, and the template is never touched. The cost is Windows and desktop Word only, for now.",
      },
      {
        chose: "a plugin the students install",
        over: "a repository they clone",
        why: "Cloning mixes the kit with the thesis: every update becomes a merge conflict, and a thesis can end up in a public fork. The workspace the kit creates is the students' own and an update never overwrites it.",
      },
      {
        chose: "university rules in packs",
        over: "a kit written around one program",
        why: "The core holds nothing specific to LIU, so another program is a new pack with its template and rules. The first pack still had to be written by hand from the public thesis guide.",
      },
      {
        chose: "open scholarly services with a generic user agent",
        over: "search engines, and services that want an email address",
        why: "OpenAlex, Crossref, DataCite, arXiv and Europe PMC need no login, so no student's details leave the machine. Answers are cached in the workspace; the cost is OpenAlex's small free daily budget, about 100 searches.",
      },
      {
        chose: "Apache 2.0",
        over: "a copyleft licence",
        why: "A department can adapt the kit freely, the NOTICE file keeps the attribution through forks, and the licence carries a patent grant. University templates shipped in packs stay their universities' own.",
      },
    ],
    install: [
      {
        label: "install the plugin in claude code",
        command:
          "/plugin install thesis --marketplace mcce-lab/agentic-thesis-kit",
        note: "needs windows, desktop word and python 3.11 or later",
      },
      {
        label: "or from a terminal",
        command:
          "claude plugin marketplace add mcce-lab/agentic-thesis-kit && claude plugin install thesis@agentic-thesis-kit",
      },
      {
        label: "start a thesis",
        command: "/thesis:start",
        note: "in an empty folder opened in claude code; /thesis:doctor checks the machine first",
      },
      {
        label: "the skills alone, for other agents",
        command: "npx skills add mcce-lab/agentic-thesis-kit",
        note: "without the engine or the safety hook, so most skills still need the plugin",
      },
    ],
    timeline: [
      {
        date: "2026-12-06",
        title: "v0.1.0",
        body: "Foundations: a thesis workspace, the doctor and status checks, and write and report, a chapter drafted from its sources, placed in the LIU template through Word and audited. The self-test passed 51 of 51 checks.",
      },
      {
        date: "2026-12-06",
        title: "v0.2.0",
        body: "Literature: literature and audit, searching, screening, legal open copies and notes with pages; every bib entry written from its registered record and every number checked against its source.",
      },
      {
        date: "2026-12-06",
        title: "v0.3.0",
        body: "Ideas and proposal: three to five topic candidates checked against recent papers and the program's topic checks, then the proposal in the program's sections.",
      },
      {
        date: "2026-12-07",
        title: "v0.4.0",
        body: "Supervisor and progress: one record per exchange, feedback turned into rules after the students agree, and a weekly summary with evidence for every item.",
      },
      {
        date: "2026-12-07",
        title: "v0.5.0",
        body: "Experiments and figures: a plan before the runs, one read-only folder per run, results checked against the runs, and figures made by scripts with a record of their inputs.",
      },
      {
        date: "2026-12-07",
        title: "v0.5.1",
        body: "Table header rows marked for screen readers, every chapter of the LIU template placeable, and the repository's contributing guide, accessibility statement and issue forms.",
      },
    ],
    faq: [
      {
        q: "Does it write the thesis for the students?",
        a: "No. It finds and checks sources, keeps the numbers honest and gets the format right. Choices and judgement stay with the students, the drafts mark the places only they can fill, and the kit follows the university's policy on AI use rather than trying to fool AI detectors.",
      },
      {
        q: "Can it invent a citation or a result?",
        a: "Every citation points to a source the kit found and checked against its registered record, and every result to a recorded run. A number in a cited sentence has to be found in the source, with its page, or the audit reports it.",
      },
      {
        q: "Is it only for LIU?",
        a: "No. The kit holds nothing specific to one university; LIU's MCCE program is the first pack. Another program needs its template and rules as a new pack, and the issue tracker has a form for proposing one.",
      },
      {
        q: "Does it run on a Mac or with Google Docs?",
        a: "Not yet. The report engine drives desktop Microsoft Word on Windows. The skills are plain Agent Skills that other agents can load, but most of them call the engine, which needs the plugin.",
      },
      {
        q: "Does it send anything on the students' behalf?",
        a: "No. It drafts messages to the supervisor and the students send them. Scholarly services get a generic user agent that names the kit, never a student, and their answers are cached in the workspace.",
      },
    ],
    related: ["deck-kit", "mcce", "dotclaude"],
  },
  {
    slug: "dotclaude",
    name: "dotclaude",
    updatedAt: "2026-12-03",
    tagline:
      "A registry of Claude Code skills, agents, commands and hooks, installable in one line.",
    summary:
      "My collection of Claude Code extensions for engineering, git, testing, security and research workflows: 136 items in 17 plugins, generated from one source tree and validated in CI. It is distributed as a shadcn GitHub registry and as installable plugins, with a catalog site that ranks search results, filters by type, category and plugin, and gives every item, plugin, type and category a page of its own.",
    year: 2026,
    group: "tools",
    kind: "AI developer tooling",
    object: "toolbox",
    stock: "terracotta",
    stack: [
      "TypeScript",
      "shadcn registry",
      "Claude Code",
      "Vitest",
      "Playwright",
      "GitHub Pages",
    ],
    repo: "dotclaude",
    links: [
      { label: "Catalog", href: "https://dotclaude.khaledsaeed.tech/" },
      { label: "Source", href: gh("dotclaude") },
    ],
    platform: "Claude Code, or any project through the shadcn CLI",
    audience:
      "developers who want their AI coding assistant to follow a procedure, not a vibe",
    plain:
      "An AI coding assistant is only as careful as the instructions you give it, and good instructions end up scattered across projects. dotclaude is a shelf of ready-made procedures, helpers and safety checks you can add to Claude Code with one command, so it reviews code, writes tests, handles git or checks citations the same careful way every time.",
    proof: [
      {
        value: "136",
        label: "items in the registry",
        note: "86 skills, 17 agents, 18 commands and 15 hooks, counted from the source tree",
      },
      {
        value: "17",
        label: "installable plugins",
        note: "validated and smoke-installed in ci with a pinned claude code cli",
      },
      {
        value: "20",
        label: "skills for academic work",
        note: "the thesis plugin, from research question to latex",
      },
      {
        value: "189",
        label: "tests on the tooling",
        note: "the validator rejects stubs, descriptions without a trigger and items without a summary",
      },
      {
        value: "61",
        label: "browser tests on the catalog",
        note: "playwright, on a desktop and a phone profile, in ci on every push",
      },
    ],
    screens: [
      {
        src: "catalog",
        title: "The catalog",
        caption:
          "The marketplace command first, then type tabs, category, plugin and sort controls that stay put while the list scrolls. Every count answers what you would get by picking it.",
      },
      {
        src: "search",
        title: "A search, narrowed to skills",
        caption:
          "Results are ranked, not just filtered: a name match outranks a title match, which outranks a word in the description, and the matches are marked.",
      },
      {
        src: "item",
        title: "A skill's page",
        caption:
          "Both install routes side by side, the files it lands as, the full manifest with a table of contents, and the other items in its plugin.",
      },
      {
        src: "plugin",
        title: "A plugin's page",
        caption:
          "What one install gives you, grouped by type, with the quick install and the rest of the marketplace beside it.",
      },
      {
        src: "plugins",
        title: "The plugins index",
        caption:
          "Three bundles to start with, then every other plugin as a card with its command and first few items.",
      },
      {
        src: "install",
        title: "The install guide",
        caption:
          "Plugin or single item, step by step, with a comparison table for the choice and an explainer for the four kinds of file.",
      },
      {
        src: "dark",
        title: "Dark theme, hooks only",
        caption:
          "The theme follows the system and can be switched; the choice is remembered.",
      },
    ],
    problem:
      "AI coding agents are only as good as the procedures you give them, and good procedures end up scattered across projects and dotfiles.",
    approach: [
      {
        title: "Four kinds of extension",
        body: "Skills load themselves when a request matches, agents take whole side tasks in their own context, commands run on demand, and hooks fire on every event with no model judgment: a command guard, a sensitive-file guard, a stop gate that runs the tests before Claude can stop, format on edit.",
      },
      {
        title: "Two ways to install",
        body: "Whole plugins through the Claude Code marketplace, where hooks activate on install, or single items through the shadcn CLI straight into a project's .claude folder.",
      },
      {
        title: "One source, everything else generated",
        body: "Each item is a folder with a manifest. The registry files, the README catalog, the plugin tree, the site data, one crawlable page per item, the type and category hub pages, the sitemap and llms.txt are generated from it, and CI fails if a generated file is stale.",
      },
      {
        title: "A thesis toolkit",
        body: "One plugin covers a full research lifecycle: literature search, verified BibTeX, citation checking, statistics, methodology, LaTeX and Word output, with an examiner-style reviewer and a paper critic as agents.",
      },
    ],
    highlights: [
      "Catalog with ranked search, filters and a page per item at dotclaude.khaledsaeed.tech",
      "86 skills, 17 agents, 18 commands and 15 hooks across 15 categories",
      "Distributed as 17 plugins and as a shadcn GitHub registry",
      "Hooks are deterministic; advisory ones never block",
    ],
    decisions: [
      {
        chose: "a static catalog with no build step",
        over: "a site framework",
        why: "Pages are generated with everything else, so the site never needs editing when an item changes, and it deploys to GitHub Pages with no dependencies. The October 2026 redesign kept that: a new stylesheet, one script and new page templates, still zero runtime dependencies.",
      },
      {
        chose: "filters in the query string",
        over: "state in the URL hash",
        why: "A query string is a real URL: crawlers index it, the browser's back button walks through it, and the 404 page can post a search to it. Old hash links still redirect, so nothing bookmarked before the rebuild broke.",
      },
      {
        chose: "plugins and the shadcn registry both",
        over: "one distribution channel",
        why: "Plugins give namespaced commands and hooks that are live on install. shadcn copies one item into a project, but cannot edit settings, so a hook installed that way needs a block pasted by hand. The docs say which to pick.",
      },
      {
        chose: "rejecting descriptions without a trigger clause",
        over: "accepting any manifest",
        why: "A skill with a vague description either never loads or loads for everything. The validator fails CI on stubs and on descriptions that do not say when the skill applies.",
      },
    ],
    install: [
      {
        label: "add the marketplace in claude code",
        command: "/plugin marketplace add KhaledSaeed18/dotclaude",
      },
      {
        label: "install a plugin",
        command: "/plugin install security@dotclaude",
      },
      {
        label: "or copy one item with shadcn",
        command: "npx shadcn@latest add KhaledSaeed18/dotclaude/handoff",
        note: "lands in .claude/skills/handoff",
      },
    ],
    timeline: [
      {
        date: "2026-06-06",
        title: "First commit",
        body: "The registry layout, the first skills and the shadcn distribution.",
      },
      {
        date: "2026-07-04",
        title: "Stricter validation",
        body: "Stubs and descriptions without a trigger clause fail the build.",
      },
      {
        date: "2026-09-21",
        title: "The catalog site",
        body: "A page per item and per plugin, and the academic items: research design, statistics, systematic review.",
      },
      {
        date: "2026-10-14",
        title: "Portable workflows",
        body: "Plugins, hooks and site pages kept in step; 212 commits by then.",
      },
      {
        date: "2026-10-30",
        title: "The catalog rebuilt",
        body: "A new design with light and dark themes, ranked search, type tabs and category, plugin and sort controls, results grouped by category, keyboard navigation and a mobile menu. Plugins and the install guide became real pages, every item and plugin page gained a sidebar with a quick install, a table of contents and its siblings, and 44 Playwright tests run in CI on a desktop and a phone profile.",
      },
      {
        date: "2026-11-30",
        title: "Hub pages and summaries",
        body: "Every type and category got a hub page, and every item a one-sentence summary that the validator now requires. The bash, sensitive-file and injection guards were tightened, taking the tooling suite to 189 tests.",
      },
    ],
    faq: [
      {
        q: "What is the difference between a skill, an agent, a command and a hook?",
        a: "A skill loads itself when a request matches its description. An agent takes a side task in its own context. A command runs when you type its name. A hook runs on an event, with no model judgment at all.",
      },
      {
        q: "Plugin or shadcn?",
        a: "Plugins for bundles and for hooks, which activate on install. shadcn for one item you want to read and adapt in your own project.",
      },
      {
        q: "Can I use an item in every project?",
        a: "Items install into the project's .claude folder. Copy them to the one in your home directory to use them everywhere.",
      },
      {
        q: "How do I add my own item?",
        a: "A scaffold command creates the folder and manifest, a generate command rebuilds everything downstream, and CI validates it.",
      },
    ],
    related: ["deck-kit", "node-express-boilerplate", "wakehold"],
  },
  {
    slug: "mcce",
    name: "MCCE",
    updatedAt: "2026-12-10",
    tagline:
      "The study hub for my master's program: every course file, past exam and planner in one index.",
    summary:
      "An independent, student-built index for the LIU M.S. in Computer and Communication Engineering. It syncs shared Google Drive folders into one searchable site every week, 976 files across 16 courses at the last crawl, and adds the plan of study, a prerequisite roadmap, a GPA calculator, a tuition planner, a directory of 400 tools and an in-browser PDF editor. No sign-in and no backend.",
    year: 2026,
    group: "web",
    kind: "Web app",
    object: "cap",
    stock: "teal",
    stack: [
      "TanStack Start",
      "React",
      "TypeScript",
      "Cloudflare Workers",
      "Google Drive API",
      "Vitest",
      "PWA",
    ],
    repo: "mcce",
    org: "mcce-lab",
    links: [
      { label: "Live site", href: "https://mcce.khaledsaeed.tech" },
      { label: "Source", href: lab("mcce") },
      {
        label: "Send material",
        href: `${lab("mcce")}/issues/new?template=send_material.yml`,
      },
    ],
    featured: true,
    platform: "Any browser; installable as a PWA; hosted on Cloudflare Workers",
    audience:
      "students of the LIU MCCE program, and anyone who runs a course on scattered files",
    plain:
      "Course files for a degree end up spread across a classroom app, chat groups and someone's drive, and past exams are the first thing to go missing. MCCE gathers all of it for one master's program into a single searchable site that updates itself every week, and adds the tools students actually need: a GPA calculator, a tuition planner and a map of which course needs which.",
    proof: [
      {
        value: "976",
        label: "files indexed",
        note: "21.2 gb across 290 folders, crawl of 30 nov 2026",
      },
      {
        value: "16",
        label: "courses over 4 semesters",
        note: "569 pdfs and 221 videos among them",
      },
      {
        value: "401",
        label: "tools in the directory",
        note: "plus 285 github repositories with licence and maintenance state",
      },
      {
        value: "798",
        label: "tests",
        note: "127 test files, run with typecheck and dead-code checks on every push",
      },
    ],
    problem:
      "Course material lived in three channels that each lost something: official slides with no past exams, and chat groups that were hard to search and not open to everyone.",
    approach: [
      {
        title: "Drive as the source of truth",
        body: "A scheduled GitHub Action crawls three shared Drive folders through a service account every Monday, classifies every file by semester, course and material type, and commits the index back as JSON. The site has no backend: the index is the data, cached in the browser after the first visit.",
      },
      {
        title: "The program on one screen",
        body: "Plan of study, a prerequisite roadmap drawn as a graph with credit totals, admissions tracks and tuition figures, with a planner that works a year of fees out in dollars and pounds, and a GPA calculator that projects the end of the program and shares a link.",
      },
      {
        title: "Mark up a PDF without touching it",
        body: "Any indexed file opens in an editor with drawing, text, shapes, page rotation and reordering. The markup stays in the browser and saves as a copy, so the shared file in Drive never changes.",
      },
      {
        title: "Everything else a student searches for",
        body: "A command palette with recents, past exams grouped by course and term, a feed of recent additions with RSS, and a directory of about 400 tools and 285 repositories by category, cost and licence, including a thesis toolkit by stage.",
      },
    ],
    highlights: [
      "Weekly automatic sync from Google Drive, link check the hour after",
      "Search with filters, command palette, course pages and past exams",
      "GPA projection, tuition planner and a prerequisite roadmap",
      "In-browser PDF editor for any indexed file",
      "Installable PWA that works offline, on Cloudflare Workers",
      "A send material form for students to add course files, reviewed before they are indexed",
    ],
    decisions: [
      {
        chose: "a committed JSON index",
        over: "a database and an API",
        why: "The data changes once a week, so a crawl that commits its result is enough. The site ships as static assets on a worker, works offline from the cached index, and has no server to keep running or secure.",
      },
      {
        chose: "markup kept in the browser",
        over: "writing back to Drive",
        why: "A shared folder has one copy of every file. Editing locally and saving a marked-up copy keeps the shared file intact and needs no write permission on anyone's Drive.",
      },
      {
        chose: "no accounts",
        over: "sign-in and saved profiles",
        why: "GPA entries and saved files stay in the browser. Nothing to leak, nothing to maintain, and the site stays open to every student, not only members of a chat group.",
      },
    ],
    screens: [
      {
        src: "home",
        title: "The home page",
        caption:
          "The whole program indexed: 899 files and 279 folders from three Drive sources, synced weekly, with the tools a student reaches for most.",
      },
      {
        src: "course",
        title: "All courses",
        caption:
          "Every course of the program by year and semester, each with its description, credits, prerequisites and indexed files.",
      },
      {
        src: "plan",
        title: "The plan of study",
        caption:
          "The curriculum year by year with semester groups, requirements and prerequisite notes.",
      },
      {
        src: "gpa",
        title: "The GPA calculator",
        caption:
          "Type course averages and the semester and cumulative GPA, academic standing and the best final GPA still within reach follow; grades stay in the browser.",
      },
      {
        src: "tools",
        title: "The tools directory",
        caption:
          "About 400 tools in 25 categories with their cost up front, filterable by badge and searchable.",
      },
      {
        src: "tuition",
        title: "Tuition and fees",
        caption:
          "The official rates in both currencies and a planner that turns the credits you intend to take into semester and year totals.",
      },
      {
        src: "search",
        title: "Search",
        caption:
          "Every file name across the index, searched as you type and kept working offline.",
      },
      {
        src: "dark",
        title: "The thesis guide, dark theme",
        caption:
          "How the two-part thesis runs, with the dark theme that follows the system or toggles with one key.",
      },
    ],
    install: [
      {
        label: "use it",
        command: "open https://mcce.khaledsaeed.tech/search",
      },
      {
        label: "run it locally",
        command: "pnpm install && pnpm dev",
        note: "the committed index works without a drive key; syncing needs a service account",
      },
    ],
    timeline: [
      {
        date: "2026-08-10",
        title: "First commit",
      },
      {
        date: "2026-08-17",
        title: "First Drive crawl committed",
        body: "The baseline index that every weekly sync has been diffed against since.",
      },
      {
        date: "2026-09",
        title: "Course pages, exams, planners and the editor",
        body: "Then the resources hub with the tools directory and thesis toolkit.",
      },
      {
        date: "2026-10-12",
        title: "October index",
        body: "895 files across 16 courses; 872 commits by 19 October.",
      },
      {
        date: "2026-10-26",
        title: "October sync",
        body: "899 files and 279 folders from three Drive sources; 900 commits by the end of October.",
      },
      {
        date: "2026-11-30",
        title: "Drive folders page and a larger index",
        body: "A standalone page lists every semester folder with a share button, and the PDF editor's text tool was rebuilt. The index reached 976 files and 290 folders, with 798 tests behind it.",
      },
      {
        date: "2026-12-07",
        title: "Moved to MCCE Lab",
        body: "The repository moved from my account to the MCCE Lab organization, with agentic-thesis-kit and deck-kit beside it. The site took its own mark in the lab's icon family, a browser window with a globe, and the issue tracker gained a send material form, so any student can add course files or flag a broken one.",
      },
    ],
    faq: [
      {
        q: "Is this an official LIU site?",
        a: "No. It is independent and student-built, and says so on every page.",
      },
      {
        q: "Where do the files come from and how fresh are they?",
        a: "From shared Google Drive folders, crawled by a scheduled job every Monday morning. The recently added feed and its RSS show what changed.",
      },
      {
        q: "Does editing a PDF change the file in Drive?",
        a: "No. Markup is kept in your browser and you save a marked-up copy. The shared file is never written.",
      },
      {
        q: "Is my GPA data sent anywhere?",
        a: "No. Entries stay in the browser. A share link encodes them in the address so you can send it to someone.",
      },
      {
        q: "Can I add course files?",
        a: "Yes. The send material form on GitHub takes the course, the term and the files or a shared link, and everything sent is reviewed before it reaches the index and the Drive folders. Without a GitHub account, the site's contact page does the same.",
      },
    ],
    related: ["agentic-thesis-kit", "deck-kit", "freertos-riscv"],
  },
  {
    slug: "jwt-toolkit",
    name: "jwt-toolkit",
    tagline:
      "Inspect, compare and stress-test JWTs, with verification you can read.",
    summary:
      "A Python security CLI for debugging token changes, checking signatures and testing your own verifier. Version 1.1 added token diffs, EdDSA and practical key inputs; 1.2 hardened it after an end-to-end review, so attack-shaped tokens fail verification like any other bad token and the audit grades the key material you supply. Since then token input is bounded and strictly validated, audit can verify against a JWKS, and every finding has a stable rule ID that the explain command describes. The JWS logic stays readable on top of cryptography, without pyjwt or python-jose.",
    year: 2026,
    updatedAt: "2026-12-03",
    group: "tools",
    kind: "Security CLI",
    object: "key",
    stock: "bone",
    stack: ["Python", "cryptography", "Click", "Rich", "PyPI"],
    repo: "jwt-toolkit",
    links: [
      { label: "PyPI", href: "https://pypi.org/project/jwt-toolkit/" },
      { label: "Releases", href: `${gh("jwt-toolkit")}/releases` },
      { label: "Source", href: gh("jwt-toolkit") },
    ],
    status: "Released on PyPI, maintained",
    platform: "Python 3.13 or later, any operating system",
    audience:
      "developers and security testers who need to know what a token really says",
    plain:
      "Websites recognise you with a small signed pass called a JWT. jwt-toolkit opens one up, shows what it claims and when it expires, checks whether it was signed safely, compares two of them, and shows a developer how an attacker would try to fake one, so they can make sure their own system refuses it. It runs on your machine and never sends tokens anywhere.",
    proof: [
      {
        value: "1,242",
        label: "passing tests",
        note: "v1.5.0, pytest in ci on 2 dec 2026, on python 3.13 to 3.15; mypy strict is part of the gate",
      },
      {
        value: "97.21%",
        label: "test coverage",
        note: "same run, statements and branches; startup banner excluded",
      },
      {
        value: "15",
        label: "signing algorithms",
        note: "hmac, rsa, rsa-pss, ecdsa and eddsa families; none is never accepted",
      },
      {
        value: "11",
        label: "pypi releases",
        note: "25 may to 2 dec 2026, published through trusted publishing",
      },
    ],
    problem:
      "A decoded token can look convincing while its verifier accepts an invalid expiry, ignores a critical header or trusts the wrong algorithm. Debugging those failures also means comparing claims, handling real keys and getting dependable results into CI.",
    approach: [
      {
        title: "Make verification boundaries explicit",
        body: "Verification matches algorithm names case-sensitively, rejects unsupported crit headers and non-finite or non-numeric time claims, and expires a token at its exp second. Headers and payloads must be JSON objects. These fixes close acceptance edge cases and turn malformed input into a reported error instead of a crash.",
      },
      {
        title: "Explain what changed between tokens",
        body: "The diff command walks nested headers and payloads with JSON Pointer paths, highlighting identity, permission and lifetime fields. It preserves array order and JSON types, and distinguishes encoding-only changes from changed claims. JSON output and an optional failure exit code make it useful for regression checks; comparison does not verify either token.",
      },
      {
        title: "Work with the keys applications use",
        body: "Ed25519, Ed448 and EdDSA join HMAC, RSA, RSA-PSS and ECDSA, including OKP keys from JWKS. X.509 certificates and encrypted private keys reduce key-conversion work. Secret files keep HMAC values out of command arguments, while payload files, relative lifetimes and raw secret output make test fixtures easier to script.",
      },
      {
        title: "Crack the candidates you actually supplied",
        body: "Wordlist lines retain spaces, leading # characters and non-UTF-8 bytes, so valid candidates are no longer silently changed or skipped. Bounded batches run in worker processes to bypass CPython's GIL, preserving the first match in wordlist order. Small lists avoid process startup costs, and a bundled list makes the command usable immediately after installation.",
      },
      {
        title: "Keep security findings honest",
        body: "Keyless audits flag risky headers, missing claims and weak configurations; --require now checks every named claim, including custom ones. Forge produces attack-shaped tokens for your own verifier and labels header-only variants whose rejection cannot rule out the named flaw. Untrusted text renders literally, preventing crafted claims from crashing or restyling terminal reports.",
      },
      {
        title: "Ship a CLI that automation can trust",
        body: "Every --json failure path returns an error document with a stable code. Wordlist downloads stay on verified TLS and use the installed release's tag. Before PyPI publication, the tagged commit must pass tests, coverage, lint, types and security checks, and its tag must match the package version. Trusted Publishing adds distribution attestations.",
      },
    ],
    highlights: [
      "Eleven PyPI releases since May 2026, installable with pipx or uv",
      "Token diffs with JSON Pointer paths and CI exit codes",
      "EdDSA, JWKS, certificates and encrypted private keys",
      "UTC and relative timestamps for decoded time claims",
      "Bundled wordlist and bounded process-based cracking",
      "Stable JSON errors and a validated PyPI publishing workflow",
    ],
    decisions: [
      {
        chose: "re-implementing JWS on top of cryptography",
        over: "pyjwt or python-jose",
        why: "Showing how signing works and where it breaks is the point of the tool, so the signature check has to be readable. The cost is owning every edge case, which is why the verifier's rules are written down and tested one by one.",
      },
      {
        chose: "the algorithm family from the key you supply",
        over: "the alg header in the token",
        why: "Trusting the header is the classic confusion attack: an RSA public key accepted as an HMAC secret. The key decides the family, and alg none is never accepted.",
      },
      {
        chose: "labelling header-only forge variants",
        over: "reporting every rejection as a pass",
        why: "If a verifier rejects a token with a tampered kid, that does not prove it is safe from kid injection; it may have failed for another reason. The report says which variants prove nothing by themselves.",
      },
      {
        chose: "stable error codes and an additive JSON schema",
        over: "free-form messages",
        why: "A CI gate needs to match on a code that will still exist next year. Codes are frozen and the JSON shape only ever gains fields.",
      },
    ],
    screens: [
      {
        src: "decode",
        title: "Decoding a token",
        caption:
          "Header and payload as highlighted JSON, the time claims in UTC and relative to now, and a reminder that decoding checks nothing.",
      },
      {
        src: "audit",
        title: "A keyless audit",
        caption:
          "An HS256 token graded without its key: the verdict first, then every finding with the field it concerns and what to change.",
      },
      {
        src: "verify",
        title: "Verify, then a forged copy",
        caption:
          "One RS256 key accepts the signed token and rejects its alg: none copy, which exits 1 like any other bad signature.",
      },
      {
        src: "diff",
        title: "What changed between two tokens",
        caption:
          "Role, scope and lifetime changes by JSON Pointer path, notable ones marked, and --exit-code returning 1 for a CI check. Neither token is verified.",
      },
      {
        src: "forge",
        title: "Attack-shaped variants",
        caption:
          "Ten variants to throw at your own verifier, each tied to its CVE where one exists, with the header-only ones labelled because rejecting them proves less.",
      },
      {
        src: "crack",
        title: "A weak secret, then a strong one",
        caption:
          "The bundled wordlist finds changeme at candidate 237 in 4 ms, the command exits 1, and generate-secret prints a 256-bit replacement.",
      },
    ],
    install: [
      {
        label: "install with pipx or uv",
        command: "pipx install jwt-toolkit",
        note: "python 3.13 or later; uv tool install jwt-toolkit also works",
      },
      {
        label: "try it without installing",
        command: 'uvx jwt-toolkit audit "$TOKEN"',
      },
      {
        label: "gate a pipeline on a token's shape",
        command:
          'jwt-toolkit --quiet audit "$SERVICE_TOKEN" --strict --require iss,aud,exp --json > audit.json',
        note: "exit 0 clean, 1 findings, 2 unreadable",
      },
    ],
    timeline: [
      {
        date: "2026-05-25",
        title: "v0.1.0",
        body: "Decode, sign, verify with JWKS, audit, forge, crack, generate-secret and download-wordlists, published to PyPI the day after the first commit.",
      },
      {
        date: "2026-07-03",
        title: "v1.0.0",
        body: "First stable release with the public surface unchanged since 0.1.3 and the dependency advisories cleared.",
      },
      {
        date: "2026-10-17",
        title: "v1.1.0",
        body: "The diff command, EdDSA, secret and payload files, certificates and encrypted keys, the bundled wordlist with worker processes, stricter verification and stable JSON errors.",
      },
      {
        date: "2026-10-19",
        title: "v1.2.0",
        body: "Hardening from an end-to-end review: alg none, mis-cased and cross-family algorithms now fail verify with exit 1 like any bad signature; audit grades guessable secrets, short HMAC keys and RSA under 2048 bits; crack gains JSON output, Bearer prefixes are accepted everywhere, and errors go to stderr. No JSON field renamed, no new dependency.",
      },
      {
        date: "2026-11-23",
        title: "v1.2.1",
        body: "Malformed tokens are rejected on Python 3.15, which stopped rejecting characters outside the base64 alphabet, and download-wordlists works on Windows. CI now tests CPython 3.13, 3.14 and 3.15 on Linux and Windows, plus 3.13 on macOS.",
      },
      {
        date: "2026-11-23",
        title: "v1.4.0",
        body: "Audit verifies signatures against a JWKS through one core verifier, and token input is bounded and strictly validated. Version 1.3.0 the same day added a specific cause next to broad JSON error codes and stopped credentials in source URLs from being echoed.",
      },
      {
        date: "2026-12-02",
        title: "v1.5.0",
        body: "Stable rule IDs for audit findings, a rule catalogue and the explain command, plus published JSON Schemas and a written stability contract.",
      },
    ],
    faq: [
      {
        q: "Does decode verify the token?",
        a: "No. Decode and diff show what a token says without checking the signature. Use verify with the right key before trusting the contents.",
      },
      {
        q: "Is it safe to run crack?",
        a: "Only on tokens you own. It exits 1 when the secret is found, and not finding one with a wordlist does not prove the secret is strong.",
      },
      {
        q: "How do I keep secrets out of my shell history?",
        a: "Pass them as files with --secret-file, and generate new ones with generate-secret --raw straight into a file.",
      },
      {
        q: "Does it send tokens anywhere?",
        a: "No. The only network calls are fetching a JWKS you point it at and downloading wordlists over verified TLS. Tests never touch the network.",
      },
    ],
    related: ["node-authentication-template", "urljail", "dir-analysis-tool"],
  },
  {
    slug: "wakehold",
    name: "Wakehold",
    updatedAt: "2026-11-02",
    tagline:
      "Keeps a Mac awake exactly as long as the work is alive, then lets it sleep.",
    summary:
      "A session-aware wake controller for macOS: a menu bar app, a CLI and a local control endpoint over a Unix socket. A running process, a listening port, a wrapped command, a coding agent's session, a chosen app or a timer each hold the machine open, and the hold releases itself when the last one ends. When it does, the Mac can notify you, sleep or shut down.",
    year: 2026,
    group: "macos",
    kind: "macOS app",
    object: "hourglass",
    stock: "stone",
    stack: ["Swift", "SwiftUI", "IOKit", "Swift Testing"],
    repo: "wakehold",
    links: [
      { label: "Source", href: gh("wakehold") },
      { label: "Agent hooks", href: `${gh("wakehold")}#agent-hooks` },
    ],
    platform: "macOS 14 or later, Apple Silicon or Intel",
    audience: "anyone who runs builds, servers or coding agents on a Mac",
    plain:
      "Macs go to sleep after a few idle minutes, which kills a long download, a build or an AI agent working overnight. The usual fix is a switch you flip on and forget. Wakehold instead watches the thing you care about and keeps the Mac awake only while it is running, then lets it sleep or shuts it down for you.",
    screens: [
      {
        src: "menu",
        title: "The menu, holding four sessions",
        caption:
          "A build, a dev server port, a Claude Code session and a timer each hold the Mac awake, every one with its own End; the countdown sits in the menu bar.",
      },
      {
        src: "power",
        title: "Power",
        caption:
          "The live power state, the battery rules that pause a hold, and the opt-in hold that keeps a closed laptop awake while a session runs.",
      },
      {
        src: "integrations",
        title: "Integrations",
        caption:
          "Whether the CLI is installed, whether Claude Code's hooks are connected, and the commands any other agent points its hooks at.",
      },
      {
        src: "arabic",
        title: "Settings in Arabic",
        caption:
          "Every screen is localised, and the window mirrors right to left from the language the app runs in.",
      },
      {
        src: "durations",
        title: "Durations",
        caption:
          "The default a click on the menu bar eye starts, and the quick picks the menu offers.",
      },
    ],
    proof: [
      {
        value: "6",
        label: "kinds of session",
        note: "timer, process, port, command, agent and app",
      },
      {
        value: "116",
        label: "automated tests",
        note: "swift testing, 95 in the kit and 21 in the app",
      },
      {
        value: "0",
        label: "network ports opened",
        note: "the control endpoint is a unix socket, mode 0600",
      },
      {
        value: "638 KB",
        label: "cli binary",
        note: "release build, arm64, measured on 2 nov 2026",
      },
    ],
    problem:
      "Keep-awake tools are a switch you flip on and forget to flip off. They model a timer, not the thing you actually care about: the build, the dev server, the agent that will finish at some point in the night.",
    approach: [
      {
        title: "Sessions, not switches",
        body: "Tell it what to watch: a build, a dev server on :3000, a process id, an app, a Claude Code or Codex session, or just twenty minutes. Every session is one type conforming to one protocol, and the Mac is awake exactly while at least one is active. Nothing toggles the power assertion directly; one reconcile step derives it from the sessions.",
      },
      {
        title: "Leases, not goodbyes",
        body: "Agent hooks open a lease keyed by the session id and renew it on every event. A crash or a kill never sends an end hook, so the lease's expiry is the source of truth, not the goodbye. The hooks are no-ops when the app is not running, so they never block the agent.",
      },
      {
        title: "Cleans up after itself",
        body: "When the last session ends it can notify, sleep the display, sleep the Mac, shut down or restart. Each action is armed per occasion, shown in the menu and cancelable. Run the agent overnight, shut down when it finishes.",
      },
      {
        title: "Guardrails for the battery",
        body: "A hold can release itself on battery, below a chosen charge or in Low Power Mode. The display stays on by default, with one switch to let it sleep while the system stays awake. The system-level assertion that fights the lid is never used.",
      },
      {
        title: "Legible",
        body: "The menu lists every reason the Mac is awake, including other apps' power assertions like a call, audio or a stray caffeinate, named by their owning process. Wakehold's own holds show up in pmset like everyone else's.",
      },
      {
        title: "A socket, not a port",
        body: "The CLI and hooks talk to the app over HTTP on a Unix domain socket under Application Support, mode 0600 with a peer check. A localhost port would be reachable from a browser and any local process; a socket is scoped by the filesystem, and curl still works.",
      },
    ],
    highlights: [
      "Menu bar app, CLI and a control endpoint over a Unix socket",
      "Watches processes, ports, commands, agents, apps and timers",
      "Hooks for Claude Code, Codex, Gemini CLI and Cursor with crash-safe leases",
      "Post-session sleep, shutdown, restart or notify; battery guardrails",
      "Opt-in hold that keeps a closed laptop awake while a session runs",
      "Localised in English and Arabic, with mirrored layout",
      "Native Swift with IOKit power assertions, no Electron",
    ],
    decisions: [
      {
        chose: "a Unix domain socket for the control endpoint",
        over: "an HTTP server on a localhost port",
        why: "A port is reachable from any local process and, through DNS rebinding or a form POST, from a web page. A socket file with mode 0600 and a peer-uid check is scoped by the filesystem. It cost a hand-written HTTP/1.1 parser, since NWListener cannot bind a socket, but curl --unix-socket still works.",
      },
      {
        chose: "expiring leases for agent sessions",
        over: "trusting start and end hooks",
        why: "End hooks never fire when an agent crashes or is killed, which would leave the Mac awake all night. A lease renewed on every event releases on its own when the agent goes quiet.",
      },
      {
        chose: "preventing idle display sleep",
        over: "the system-wide PreventSystemSleep assertion",
        why: "The system assertion only applies on AC power and still does not stop the sleep that closing the lid forces. Idle sleep is the case every session needs, and it needs no privileges.",
      },
      {
        chose: "a one-line sudoers rule for the lid-closed hold",
        over: "a privileged helper daemon",
        why: "Closing the lid sleeps the Mac whatever any app asserts; only the root-only pmset disablesleep setting overrides it. One admin prompt installs a rule, checked by visudo first, that lets one user run exactly that command on and off. That avoids a signed helper and XPC, but the setting outlives the app, so Wakehold clears it on quit and again on the next launch.",
      },
      {
        chose: "no App Sandbox",
        over: "a sandboxed, store-ready build",
        why: "Watching arbitrary processes and ports and wrapping commands needs access the sandbox forbids. The app is built from source instead of distributed through the App Store.",
      },
    ],
    install: [
      {
        label: "build the menu bar app",
        command:
          "git clone https://github.com/KhaledSaeed18/wakehold && cd wakehold && open Wakehold.xcodeproj",
        note: "xcode 16 or later, macos 14 or later",
      },
      {
        label: "build the cli",
        command:
          "swift build --package-path WakeholdKit -c release --product wakehold",
      },
      {
        label: "hold while a command runs",
        command: "wakehold -- pnpm build",
        note: "the app must be running",
      },
    ],
    timeline: [
      {
        date: "2026-07-21",
        title: "First commit",
        body: "The kit, the IOKit assertion, the socket endpoint, the CLI, agent leases, post-session actions and guardrails, most of it in one day.",
      },
      {
        date: "2026-07-22",
        title: "Arabic localisation",
        body: "Menu, settings and duration plurals in a second language, with a mirrored layout.",
      },
      {
        date: "2026-07-23",
        title: "Other holds in the menu",
        body: "Every process's sleep assertion read from IOKit and listed with its reason.",
      },
      {
        date: "2026-11-02",
        title: "Lid closed, and a real app around it",
        body: "An opt-in hold that keeps a closed laptop awake while a session runs, a click to toggle with the menu on a right click, sessions listed and ended from the menu, and settings rebuilt as a sidebar of panes. Tested end to end by driving the app, which found and fixed a menu crash and an agent lease that could never come back.",
      },
    ],
    faq: [
      {
        q: "Does Wakehold need Accessibility or Screen Recording permission?",
        a: "No. The only system prompt is Automation for System Events, and only if you arm shut down or restart as a post-session action. The notify action asks for notification permission, and turning on the lid-closed hold asks for an admin password once.",
      },
      {
        q: "Does the CLI work without the app running?",
        a: "No. The CLI and the agent hooks talk to the running app over its socket. The hooks do nothing when the app is absent, so an agent is never blocked by them.",
      },
      {
        q: "Does it keep the Mac awake with the lid closed?",
        a: "Yes, if you turn it on. A one-time admin prompt installs a rule that lets Wakehold switch system sleep off, and it does so only while a session holds: a two hour timer keeps a closed Mac awake for those two hours, a build until it exits. When the last session ends, the Mac sleeps.",
      },
      {
        q: "Is there a download or a Homebrew formula?",
        a: "Not yet. Build the app from the Xcode project and the CLI with Swift Package Manager; both are a single command. It runs on Apple Silicon and Intel Macs on macOS 14 or later.",
      },
    ],
    related: ["sever", "baud", "gauge", "dotclaude"],
  },
  {
    slug: "repo-scout",
    name: "Repo Scout",
    updatedAt: "2026-10-30",
    tagline:
      "Explore a codebase through architecture maps, hotspots, ownership and Git history, all on your machine.",
    summary:
      "Repo Scout turns a local Git repository into a navigable atlas of its code and history. A single binary with the interface embedded connects activity calendars, file ownership and bus factor, searchable source, architecture graphs, change coupling and duplicate code, backed by a Go scanner and SQLite with live scan progress. Version 1.0.0 adds a scan command for CI with SARIF output and quality gates, and nothing ever leaves the machine.",
    year: 2026,
    group: "tools",
    kind: "Analytics platform",
    object: "lens",
    stock: "terracotta",
    stack: [
      "Go",
      "SQLite",
      "React",
      "TypeScript",
      "Vite",
      "TanStack Query",
      "React Flow",
      "WebSocket",
      "Playwright",
      "GoReleaser",
    ],
    repo: "repo-scout",
    links: [
      { label: "Source", href: gh("repo-scout") },
      {
        label: "v1.0.0 release",
        href: `${gh("repo-scout")}/releases/tag/v1.0.0`,
      },
      { label: "UI showcase", href: `${gh("repo-scout")}#see-it-in-action` },
    ],
    status: "Released as a single binary for six targets",
    platform:
      "macOS, Linux and Windows, one binary per platform; git on the path",
    audience:
      "engineers joining an unfamiliar codebase, and teams that want a quality gate in CI",
    plain:
      "Point Repo Scout at a software project on your own computer and it reads the code and its change history, then shows in your browser how the project is built, which parts are complicated and keep changing, who knows which parts, and where the hidden connections are. It sends nothing to the internet, and the same tool can fail a build when a change makes things worse.",
    proof: [
      {
        value: "3,602",
        label: "files scanned",
        note: "tanstack query repository, the showcase scan",
      },
      { value: "5,524", label: "commits indexed", note: "same scan" },
      { value: "1,141", label: "contributors mapped", note: "same scan" },
      {
        value: "0",
        label: "bytes sent off the machine",
        note: "loopback only, no telemetry",
      },
      {
        value: "140",
        label: "go tests, 49 unit and 7 browser tests",
        note: "race detector on, run on linux, macos and windows in ci",
      },
      {
        value: "12",
        label: "languages counted, 11 with import graphs",
        note: "plus six dependency manifest formats",
      },
    ],
    problem:
      "Understanding an unfamiliar codebase means juggling five tools with five output formats, and some of them want your source uploaded.",
    approach: [
      {
        title: "An interface built for exploration",
        body: "A survey-map visual identity, a repository switcher and grouped navigation connect seventeen views: overview, activity, commits, contributors, knowledge, branches, files, search, metrics, hotspots, duplicates, architecture, change coupling, dependencies, portfolio and more. Light, dark and system themes, keyboard operation and layouts down to 390 pixels carry the same interface across screens.",
      },
      {
        title: "History with the right clock, and the right names",
        body: "Commit calendars, hour-of-week activity and streaks use each author's local time. Ownership is computed from the files each commit touched, following renames, with identities merged through .mailmap and bots never counted as owners. Knowledge pages show the bus factor and the largest files whose main author has gone quiet.",
      },
      {
        title: "Findings you can trace",
        body: "Architecture graphs collapse imports to folders at a chosen depth and flag cycles, unused folders and possibly dead files. Hotspots rank files by complexity times change frequency. Change coupling finds file pairs that keep changing together and explains each pair by an import, a shared package or a test, or flags it as a hidden dependency. Graphs export as SVG.",
      },
      {
        title: "A scan you can watch and control",
        body: "Eight ordered stages stream and batch-insert files, history, dependencies, imports, coupling and duplicate blocks, then build an FTS5 content index. Persisted jobs report progress over WebSocket, support pause, resume and cancel, and re-queue after a crash. Results are promoted in one transaction, so a failed rescan leaves the old ones, and only new commits are diffed on a rescan.",
      },
      {
        title: "The same engine in CI",
        body: "repo-scout scan prints text, JSON or SARIF for GitHub code scanning, with gates on complexity, duplicates, cycles and hidden coupling. With a base ref it judges a pull request instead of the whole repository: files added, complexity moved, cycles introduced or resolved, gated on the increase. Exit codes say which.",
      },
      {
        title: "Never leaves the machine",
        body: "No account, external APIs, telemetry or source uploads. The server binds to loopback, checks the Host header against DNS rebinding, accepts state changes as JSON only and holds the WebSocket to the same origin. Releases ship checksums, a software bill of materials and signed build provenance instead of a code signature.",
      },
    ],
    highlights: [
      "One binary for six platforms with the interface embedded, 70 days from first commit to v1.0.0",
      "Folder-level architecture maps, hotspots, bus factor and hidden coupling",
      "A scan command for CI with SARIF, quality gates and pull request comparison",
      "Atomic, incremental rescans with pause, resume, cancel and crash recovery",
      "Showcased on a real TanStack Query scan: 3,602 files, 5,524 commits and 1,141 contributors",
      "OpenAPI spec with contract tests, 31 paths",
    ],
    decisions: [
      {
        chose: "the git command line through os/exec",
        over: "a Go git library",
        why: "git already knows every edge case of its own history and is on every developer's machine. Output is streamed line by line into SQLite and cached, so the cost is a process boundary, not a second implementation of git.",
      },
      {
        chose: "pure-Go SQLite with CGO off",
        over: "the C SQLite binding",
        why: "No C toolchain means one build cross-compiles for six targets and the FTS5 content index still works. The price is some raw speed on huge repositories.",
      },
      {
        chose: "loopback only, with no authentication",
        over: "a login screen",
        why: "It is a single-user tool, and the database holds a full-text index of your source. Binding to localhost, checking the Host header and refusing cross-site form posts protect it better than a password would. The docs say what exposing the address would expose.",
      },
      {
        chose: "promoting scan results in one transaction",
        over: "updating rows in place",
        why: "A scan that fails halfway must not leave a half-truth. Results are written under a staging id and swapped in only when every stage succeeds.",
      },
      {
        chose: "unsigned binaries with signed provenance",
        over: "paying for code-signing certificates",
        why: "Checksums, a software bill of materials and GitHub build attestations let anyone verify what built the archive and from which commit. macOS asks you to clear the quarantine flag once.",
      },
    ],
    screens: [
      {
        src: "overview",
        title: "The overview of a scanned repository",
        caption:
          "Lines, files, commits, contributors, dependencies and duplicate blocks at a glance, then languages, a year of commit activity, the top hotspots and who commits most.",
      },
      {
        src: "architecture",
        title: "The import graph",
        caption:
          "Folders as nodes, imports as arrows weighted by how many files cross them, with the circular dependency and the entry points called out underneath.",
      },
      {
        src: "hotspots",
        title: "Hotspots",
        caption:
          "Files ranked by how often they change and how complex they are, so the next refactor starts where bugs tend to appear.",
      },
      {
        src: "knowledge",
        title: "Knowledge and bus factor",
        caption:
          "Who owns which folder, how much code sits with an author who has gone quiet, and a bus factor of one stated plainly.",
      },
      {
        src: "coupling",
        title: "Change coupling",
        caption:
          "Pairs of files that keep changing in the same commits, with the expected pairs explained by an import, a test or a lockfile, and the hidden ones flagged.",
      },
      {
        src: "metrics",
        title: "Metrics",
        caption:
          "Size and complexity by language, with every scan kept so the numbers show their trend after the next one.",
      },
      {
        src: "activity",
        title: "Activity",
        caption:
          "Commits over time and by weekday and hour, for one repository or across the whole portfolio.",
      },
      {
        src: "dark",
        title: "The dark theme",
        caption:
          "The same architecture page in the dark theme; light, dark and system all ship.",
      },
    ],
    install: [
      {
        label: "download a release",
        command:
          "gh release download --repo KhaledSaeed18/repo-scout --pattern '*_darwin_arm64.tar.gz' && tar -xzf repo-scout_*_darwin_arm64.tar.gz && ./repo-scout",
        note: "serves localhost:8080; linux and windows archives on the release page",
      },
      {
        label: "verify what built it",
        command:
          "gh attestation verify repo-scout_*_darwin_arm64.tar.gz --repo KhaledSaeed18/repo-scout",
      },
      {
        label: "gate a pipeline",
        command:
          "repo-scout scan . --max-complexity 150 --max-duplicates 20 --fail-on cycles,hidden-coupling",
        note: "go install github.com/KhaledSaeed18/repo-scout/cmd/repo-scout@latest for ci",
      },
    ],
    timeline: [
      {
        date: "2026-08-01",
        title: "First commit",
      },
      {
        date: "2026-10-09",
        title: "The redesign",
        body: "New pages, a brand kit, loopback by default, contributing and security docs, and the TanStack Query showcase.",
      },
      {
        date: "2026-10-10",
        title: "v1.0.0",
        body: "The single binary for six targets, the scan command with SARIF and gates, pull request comparison, hotspots, knowledge, change coupling, portfolio, trends, atomic rescans, migrations, OpenAPI contract tests and signed provenance.",
      },
    ],
    faq: [
      {
        q: "Does any code or data leave my machine?",
        a: "No. There is no telemetry and no outbound access. Results live in a local SQLite file, and the server answers only on loopback. Treat that file as being as sensitive as the repositories you scan, because it holds a content index of them.",
      },
      {
        q: "Can I run it in CI without the web interface?",
        a: "Yes. Install the binary with go install and run the scan command with SARIF output, which uploads to GitHub code scanning. A failed gate exits with code 1.",
      },
      {
        q: "How does it judge a pull request rather than the whole repository?",
        a: "Pass the base ref. It extracts the base read-only with git archive and reports files added and removed, complexity that moved, cycles introduced or resolved and dependency changes, with gates on the increase.",
      },
      {
        q: "What happens if a rescan is interrupted?",
        a: "Nothing is lost. Results are promoted only when every stage succeeds, and a crash re-queues the job on the next launch.",
      },
      {
        q: "Can I go back to an older version?",
        a: "The database is migrated forward and an older version refuses to open it, so copy the database file before upgrading.",
      },
    ],
    related: ["dir-analysis-tool", "osreflog"],
  },
  {
    slug: "dir-analysis-tool",
    name: "dir-analysis-tool",
    updatedAt: "2026-12-03",
    tagline:
      "Find out what is taking up space: largest folders, duplicates, stale files and size budgets for CI, in one pass.",
    summary:
      "dat is a memory-bounded directory analyzer for the terminal and for CI. It walks a tree once and reports the largest folders and files, duplicated content, empty and stale files and a breakdown by type, then prints it as a table, JSON, Markdown, CSV or a single-file HTML report. Version 3 adds directory diffs, a watch mode, size budgets that fail a build, an explain command that says why a path was skipped, a JSON Schema for every report, and a typed library API that returns exactly what the CLI prints.",
    year: 2025,
    group: "tools",
    kind: "npm CLI",
    object: "folder",
    stock: "bone",
    stack: [
      "TypeScript",
      "Node.js",
      "Vitest",
      "tsdown",
      "semantic-release",
      "GitHub Actions",
      "npm",
    ],
    repo: "dir-analysis-tool",
    links: [
      { label: "npm", href: "https://www.npmjs.com/package/dir-analysis-tool" },
      { label: "Source", href: gh("dir-analysis-tool") },
      { label: "Releases", href: `${gh("dir-analysis-tool")}/releases` },
      {
        label: "Changelog",
        href: `${gh("dir-analysis-tool")}/blob/main/CHANGELOG.md`,
      },
    ],
    status: "Released on npm, maintained",
    platform: "Node.js 22.12 or later on macOS, Linux and Windows",
    audience:
      "developers with a full disk, and teams that want a build to fail when a folder grows",
    plain:
      "When a disk fills up, the hard part is finding out why. dat looks through a folder and tells you which sub-folders and files take the most room, which files are exact copies of each other and what has not been touched in years. It can also watch a folder, compare two folders, and refuse to let a project ship if its output grows past a limit you set.",
    proof: [
      {
        value: "28,660",
        label: "files scanned in 0.13 s",
        note: "this site's node_modules, 442 mib, warm cache, measured on 19 oct 2026",
      },
      {
        value: "0.5 s",
        label: "with duplicate detection",
        note: "same tree: 1,559 duplicate groups, 6.3 mib reclaimable",
      },
      {
        value: "500",
        label: "tests, 95.6% statements",
        note: "vitest, ci run of 30 nov 2026; thresholds enforced on linux and windows with node 22, 24 and 26, and macos with node 22",
      },
      {
        value: "4,501",
        label: "npm downloads in a year",
        note: "api.npmjs.org, year to 2 dec 2026",
      },
    ],
    problem:
      "Disk audits either load everything into memory or give you a wall of output you cannot act on or pipe anywhere. The ones that are fast tend to lie a little: they count hard links twice, follow symlink cycles, or skip unreadable paths without saying so.",
    approach: [
      {
        title: "One walk, bounded memory",
        body: "Every file is stat'ed exactly once. Top-N lists live in bounded heaps, one concurrency limiter covers every filesystem call so wide trees cannot exhaust handles, and depth-first scheduling keeps the queue small. The author's benchmark holds about 9 MB for 140,000 files.",
      },
      {
        title: "Duplicates in three stages",
        body: "Files are grouped by size first. Candidates over 256 KiB are then compared by a SHA-256 sample of their first and last 64 KiB, and only survivors get a full streaming hash with reused buffers. Most files are never read in full, which made duplicates about four times faster than version 2.",
      },
      {
        title: "Answers that point somewhere",
        body: "The headline is the largest folders, and a folder that is 95% one child folds into it so the list points at where the data lives instead of repeating parents. Large, stale, empty and duplicate files come with totals you can act on, and ordering is by size then path, never discovery order.",
      },
      {
        title: "Budgets, diffs and a watch",
        body: "Rules like size<=2MB or duplicates=0 fail a build with exit code 2 and name the rule. dat compare lists what was added, removed and changed between two trees, by content on request. dat watch follows a folder with native filesystem events and streams NDJSON.",
      },
      {
        title: "Five outputs, one shape",
        body: "Pretty, JSON with a versioned schema, Markdown for a pull request summary, CSV with a section column and neutralised formula cells, and an HTML report in a single file with inline charts and a content security policy that blocks all network access. Progress and warnings go to stderr; stdout carries only the report.",
      },
      {
        title: "A library that is the CLI",
        body: "analyze, compare and every renderer are exported as typed ESM, and the library's return value is exactly what --format json prints. Releases are cut by semantic-release from conventional commits with npm provenance, after every pull request passes on three operating systems and the release run passes again on Linux and Windows with three Node versions.",
      },
    ],
    highlights: [
      "Largest folders, largest files, duplicates, stale and empty files, type breakdown",
      "Size budgets for CI that exit 2, directory diffs and a watch mode",
      "Pretty, JSON, Markdown, CSV and single-file HTML output",
      "Hard links counted once, symlink cycles detected, unreadable paths reported",
      "Typed library API with the same results as the CLI",
      "Zero runtime dependencies since 3.1, with an in-house gitignore matcher",
      "Published with npm provenance; every change is tested on macOS, Linux and Windows first",
    ],
    decisions: [
      {
        chose: "staged SHA-256 duplicate detection",
        over: "hashing every file in full",
        why: "Grouping by size and sampling 128 KiB of large candidates rules out most files before any full read. Duplicates got about four times faster on a 140,000-file tree, at the cost of a third code path and tests for every stage.",
      },
      {
        chose: "largest folders as the headline",
        over: "largest files",
        why: "A full disk is usually a folder problem: caches, build output, old exports. Folding a folder into a child that holds 95% of it keeps the list short, though it hides the parent's name until you expand the tree.",
      },
      {
        chose: "binary units by default",
        over: "decimal units",
        why: "Finder, Explorer and du disagree with each other; KiB and MiB match what the filesystem allocates. The --si flag switches, and a bare 100 still means 100 MiB so version 2 scripts keep working.",
      },
      {
        chose: "one exclude pattern per flag",
        over: "a comma-separated list",
        why: "A list argument kept swallowing the directory argument that followed it. Repeating the flag is more typing but never ambiguous, and gitignore syntax covers most of what people were listing anyway.",
      },
      {
        chose: "stdout for the report only",
        over: "mixing progress into the output",
        why: "Piping dat into jq or a step summary has to work without flags. Progress, warnings and status go to stderr and the progress line only draws when stderr is a terminal.",
      },
    ],
    screens: [
      {
        src: "terminal",
        title: "A scan in the terminal",
        caption:
          "This site's working copy with node_modules included: 31,145 files in 131 ms, the breakdown by type, then the five largest folders and files.",
      },
      {
        src: "report",
        title: "The HTML report",
        caption:
          "One self-contained file with the totals, the space duplicates could give back, a path filter and the breakdown by type as a chart.",
      },
      {
        src: "duplicates",
        title: "Duplicate groups",
        caption:
          "Each group leads with what removing the copies would reclaim; opened, it lists every copy and the SHA-256 they share.",
      },
      {
        src: "budgets",
        title: "A budget failing",
        caption:
          "Three rules on this site's public folder: two fail with their actual values, and the exit code is 2, so a CI step stops there.",
      },
      {
        src: "compare",
        title: "Comparing two releases",
        caption:
          "dat's own npm package, v3.0.0 against v3.2.0: the size change, a renamed chunk, and every changed file with its size before and after.",
      },
      {
        src: "folders",
        title: "Largest folders in the report",
        caption:
          "The same tree ranked by folder, each bar scaled to the largest, with the file count beside it.",
      },
    ],
    install: [
      {
        label: "run it on a folder without installing",
        command: "npx dir-analysis-tool ~/Downloads",
        note: "node 22.12 or later",
      },
      {
        label: "find duplicates and files untouched for two years",
        command: "dat . -d --stale 2y",
      },
      {
        label: "fail a build when the output grows",
        command: 'dat dist -b "size<=2MB" -b "duplicates=0" -f markdown',
        note: "exit code 2 when a budget fails",
      },
      {
        label: "use it from code",
        command: "npm install dir-analysis-tool",
      },
    ],
    timeline: [
      {
        date: "2025-06-20",
        title: "v1.0.0",
        body: "An interactive directory analyzer with a progress bar and a tree view, published to npm the same day.",
      },
      {
        date: "2026-04-28",
        title: "v2.0.5",
        body: "A rewrite with a streaming engine and subcommands, a dat binary, and semantic-release cutting versions from conventional commits.",
      },
      {
        date: "2026-07-03",
        title: "v2.0.7",
        body: "A new README with a banner and badges; the npm page stays current because documentation commits ship as patches.",
      },
      {
        date: "2026-10-18",
        title: "v3.0.0",
        body: "Engine and CLI rewritten: largest folders, compare, watch, budgets, Markdown output, a library API, a versioned JSON schema and staged SHA-256 duplicates. Old flag names still work with a warning.",
      },
      {
        date: "2026-10-21",
        title: "v3.1.0",
        body: "The last runtime dependencies removed: gitignore rules matched by an in-house matcher that honours bare wildcards, duplicate candidates hashed with one read per small file, and unreadable folders no longer reported as empty.",
      },
      {
        date: "2026-10-29",
        title: "v3.2.0",
        body: "An official agent skill in the repository, installed with npx skills add, so a coding agent can run size, duplicate and budget checks the way the docs intend.",
      },
      {
        date: "2026-11-11",
        title: "v3.3.0",
        body: "A new dat explain command shows why a scan skips a path and which rule decided. The 3.2.1 patch before it matched Git on ignore rules, stopped wildcard rules from hanging and escaped control characters in file names.",
      },
      {
        date: "2026-11-20",
        title: "v3.5.0",
        body: "A JSON Schema ships for every JSON report. Version 3.4.0 the same day added --compact for bounded one-line JSON, and 3.4.1 stopped Windows files from being mistaken for hard links.",
      },
      {
        date: "2026-11-26",
        title: "v3.5.8",
        body: "Eight patches in a week. Watch updates reports from the folders that changed instead of re-scanning and exits 130 on Ctrl+C, large duplicate sets are hashed on worker threads, and compare --content checks byte by byte instead of hashing both files.",
      },
      {
        date: "2026-11-30",
        title: "v3.6.0",
        body: "Compare gains --compact for bounded one-line JSON. Data reached by several paths is now counted under a fixed path, not the first one the scan reached.",
      },
    ],
    faq: [
      {
        q: "Why does the total differ from du?",
        a: "du reports allocated blocks. dat's headline is the sum of file lengths, and its on-disk line matches du. It also skips .git and node_modules unless you pass --all, and counts hard-linked data once.",
      },
      {
        q: "Is it safe to run on a huge directory?",
        a: "Memory does not grow with the number of files unless you ask for a listing report, filesystem concurrency is capped, unreadable paths are reported instead of aborting the scan, and Ctrl+C exits cleanly with code 130.",
      },
      {
        q: "Does it change anything on disk?",
        a: "No. It only reads. The only files it writes are the reports you ask for with --output, --html or --csv, and the config file created by dat init.",
      },
      {
        q: "How do I use it in CI?",
        a: "Run it with one or more -b budgets and the markdown format, and append the output to the job summary. A failed budget exits with code 2 and names the rule that failed.",
      },
      {
        q: "Will my version 2 scripts break?",
        a: "Mostly not. Old flag names and config keys are still read with a deprecation warning. The JSON shape moved to schema version 3 and units are binary by default, so check anything that parses the output.",
      },
    ],
    related: ["repo-scout", "jwt-toolkit", "cliprobe"],
  },
  {
    slug: "cliprobe",
    name: "cliprobe",
    updatedAt: "2026-12-03",
    tagline:
      "Black-box tests for the terminal bugs that only show up in a pipe, on Ctrl-C or in front of an AI agent.",
    summary:
      "cliprobe runs any command-line program the way scripts, CI runners and AI agents run it, and reports what breaks. It closes stdout before the first write, leaves stdin open with nothing in it, sends Ctrl-C and SIGTERM, and feeds it file names that can clear a screen, then answers each check with a verdict and the line that proves it. Nine checks, four report formats for people, CI and agents, and zero runtime dependencies.",
    year: 2026,
    group: "tools",
    kind: "npm CLI",
    object: "probe",
    stock: "teal",
    stack: [
      "TypeScript",
      "Node.js",
      "Vitest",
      "tsdown",
      "oxlint",
      "semantic-release",
      "GitHub Actions",
      "npm",
    ],
    repo: "cliprobe",
    links: [
      { label: "npm", href: "https://www.npmjs.com/package/cliprobe" },
      { label: "Source", href: gh("cliprobe") },
      { label: "Releases", href: `${gh("cliprobe")}/releases` },
      {
        label: "Changelog",
        href: `${gh("cliprobe")}/blob/main/CHANGELOG.md`,
      },
    ],
    status: "Released on npm, maintained",
    platform: "Node.js 22.12 or later on macOS and Linux, including Alpine",
    audience:
      "people who build command-line tools, and anyone who runs them from scripts, CI or an AI agent",
    plain:
      "Command-line programs are written to be used by a person at a keyboard, but more and more they are run by scripts, build servers and AI agents. Those readers cut output short, never type anything and stop programs by sending signals, and many programs crash, hang or leave junk behind when that happens. cliprobe tests a program under exactly those conditions and shows the proof for every problem it finds, so the author can fix it before users hit it.",
    proof: [
      {
        value: "9 of 119",
        label: "popular commands crashed on a closed pipe",
        note: "the 100 most-downloaded npm packages that ship a command, offline in a container, november 2026",
      },
      {
        value: "0",
        label: "false failures in that census",
        note: "every fail reproduced by hand before it was counted",
      },
      {
        value: "546",
        label: "tests, 96.8% statements",
        note: "vitest, ci run of 2 dec 2026; ci covers linux on node 22, 24 and 26, macos and alpine",
      },
      {
        value: "3,908",
        label: "npm downloads in its first 11 days",
        note: "api.npmjs.org, 11 to 21 nov 2026",
      },
    ],
    problem:
      "When a program's output goes into a reader that stops early, like head, grep -q or an agent that has read enough, its next write fails. A well-behaved program exits quietly. Many Node.js CLIs crash with a stack trace and exit code 1 instead, which breaks scripts under set -o pipefail and confuses agents that read stderr. The same gap hides color codes in logs, prompts that wait forever on a stdin nobody writes to, servers that ignore Ctrl-C or leave children running after kill, and file names that can drive your terminal. These bugs never show up when you try the program yourself, and the best-known existing CLI auditor rated eight of the crashing commands as passing its SIGPIPE check.",
    approach: [
      {
        title: "Conditions you rarely make by hand",
        body: "A closed pipe is a FIFO whose reader is gone before the program starts, so even a fast native binary fails its first write every time. Ctrl-C is SIGINT to the process group, SIGTERM goes to the program alone as kill and docker stop send it, stdin is an open pipe nobody writes to, and the terminal is a real pseudo-terminal at 80 by 24. Every run gets the same minimal environment and a temporary home.",
      },
      {
        title: "Nine checks, each with evidence",
        body: "closed-pipe, write-error, color, pipe-escapes, stdin, ctrl-c, sigterm, restore and control-chars. Each result is PASS, FAIL, WARN or SKIP with a sentence and the line that proves it: the EPIPE error and the first stack frame in the program's own code, the escape sequence that leaked, the process left running. A skip says which probe would have reached the check.",
      },
      {
        title: "Calibrated before it may fail",
        body: "A new check starts as warn-only and runs against real tools before it is allowed to fail: the top 100 npm commands, 78 commands doing real work and 38 watch modes and dev servers, all offline in a throwaway container. Every fail was reproduced by hand. sigterm and restore still only warn, because what they find is a nuisance rather than a broken job, and write-error only warns because it is new.",
      },
      {
        title: "Cleans up after what it tests",
        body: "Programs are run without a shell, with stdin closed unless a check needs it. On a timeout the whole process group is killed, and when a program exits, whatever it left running is listed and killed, including processes it detached into a session of their own. If cliprobe itself is interrupted, it stops the probe, removes its temporary folders and exits by the same signal.",
      },
      {
        title: "Made to sit in CI and agents",
        body: "Exit 0 when nothing failed, 1 when a check did, 2 when the command could not run or the report could not be written. Reports come as human text, JSON described by a schema that ships in the package, Markdown for a job summary and JUnit for CI test views, and text from the program is escaped so a report cannot drive a terminal. Within 1.x a minor release never turns a passing program red.",
      },
      {
        title: "An agent skill in the repository",
        body: "An official agent skill teaches coding agents such as Claude Code, Codex and Gemini CLI to run every check with the right probes, read the JSON report, propose the fix for each failure and add a CI step. It ships with evals, and its options and numbers are tested like code in CI, next to tests that read the README so the docs cannot drift from the tool.",
      },
    ],
    highlights: [
      "Nine checks: closed pipe, failed writes on a full disk, color, escape codes in a pipe, stdin hangs, Ctrl-C, SIGTERM, terminal restore and control characters in file names",
      "Works on any program as a black box, whatever language it is written in",
      "Every verdict quotes its evidence; never a score",
      "Human, JSON, Markdown and JUnit reports, with exit codes for CI",
      "Kills what the program leaves running and removes its own temporary files",
      "Zero runtime dependencies, published with npm provenance",
      "Official agent skill installed with npx skills add",
    ],
    decisions: [
      {
        chose: "black-box testing from the outside",
        over: "a library or lint rule per language",
        why: "It catches the bug whatever the program is written in, and it tests the shipped binary rather than the source. The cost is that cliprobe has to run the program, so it strips the environment, uses a temporary home and asks you to probe only programs you trust.",
      },
      {
        chose: "a pipe closed before the program starts",
        over: "piping into head",
        why: "Short output fits in the pipe buffer, so | head -1 often misses the crash entirely. A reader that is already gone makes the first write fail every time, which turns a flaky bug into a deterministic test, at the price of testing the worst case rather than the common one.",
      },
      {
        chose: "warn first, fail only after calibration",
        over: "letting every check fail from day one",
        why: "One false failure in CI is enough for people to remove a tool. Each check proved itself on real tools before it could fail, so new detections arrive slowly, and three checks still only warn.",
      },
      {
        chose: "evidence, never a score",
        over: "a conformance score out of 100",
        why: "A score cannot be fixed; a quoted stack frame or escape sequence can. It means there is no single number to put on a badge, and the reports are longer.",
      },
      {
        chose: "the system's script command for pseudo-terminals",
        over: "a native pseudo-terminal module",
        why: "It keeps the package at zero runtime dependencies with nothing to compile on install. The cost is handling two flavors of script, BSD on macOS and util-linux on Linux, and an extra package on Alpine.",
      },
    ],
    screens: [
      {
        src: "terminal",
        title: "A default run",
        caption:
          "tsx 4.23.15 in an offline container: --version crashes once stdout is closed, --help prints color into a pipe, and each skip says which probe it needs.",
      },
      {
        src: "interrupts",
        title: "Ctrl-C and SIGTERM",
        caption:
          "Python's default KeyboardInterrupt traceback fails ctrl-c, and a shell wrapper that dies on SIGTERM leaves the server it started still running.",
      },
      {
        src: "file-names",
        title: "File names that drive a terminal",
        caption:
          "On macOS, ls escapes the hostile names in the fixture, while BSD find prints a window title and a screen clear straight to the terminal.",
      },
      {
        src: "json",
        title: "The JSON report",
        caption:
          "The summary and every failure pulled out with jq: check, invocation and evidence, with escape codes from the program kept escaped.",
      },
      {
        src: "markdown",
        title: "The Markdown report",
        caption:
          "--format markdown, rendered: one table row per probe, written for a CI job summary or a pull request comment.",
      },
      {
        src: "junit",
        title: "A JUnit report for CI",
        caption:
          "A failed check exits 1 while the human report still prints, and the XML file gives CI one suite per check and one case per probe.",
      },
    ],
    install: [
      {
        label: "test a command without installing",
        command: "npx cliprobe -- <command>",
        note: "node 22.12 or later, macos or linux",
      },
      {
        label: "cover every check in one run",
        command:
          'npx cliprobe --probe "serve --port 0" --probe "scan {fixture}" -- my-cli',
        note: "a command that keeps running, and one that prints file names",
      },
      {
        label: "write a job summary in github actions",
        command:
          'npx --yes cliprobe@1 --format markdown -o "$GITHUB_STEP_SUMMARY" -- node ./dist/cli.js',
        note: "exit code 1 when a check fails",
      },
      {
        label: "give it to a coding agent",
        command: "npx skills add KhaledSaeed18/cliprobe --skill cliprobe",
      },
    ],
    timeline: [
      {
        date: "2026-11-10",
        title: "census",
        body: "The 100 most-downloaded npm packages that ship a command, run offline with stdout closed: eight crashed every time. The first commit is the closed-pipe check alone.",
      },
      {
        date: "2026-11-11",
        title: "v0.2.0",
        body: "On npm, with --check, --output-file and Markdown and JUnit reports; the pipe-escapes and stdin checks followed the same day.",
      },
      {
        date: "2026-11-12",
        title: "v0.5.0",
        body: "The restore check: a program run under a real terminal, sent Ctrl-C as a keystroke and judged on the terminal modes it leaves on.",
      },
      {
        date: "2026-11-16",
        title: "v1.0.0",
        body: "Each check's measurements moved under details, a JSON schema shipped in the package, and the stability promises for 1.x written down. The sigterm check arrived the same day.",
      },
      {
        date: "2026-11-16",
        title: "v1.2.0",
        body: "--probe, so --version, --help, a watch command and a file-listing command are all tested in one run.",
      },
      {
        date: "2026-11-20",
        title: "v1.3.0",
        body: "The official agent skill, with evals and tests in CI.",
      },
      {
        date: "2026-11-20",
        title: "v1.4.0",
        body: "Each run judged on the program's own exit, whatever it leaves behind listed and killed, and a clean exit when cliprobe itself is interrupted.",
      },
      {
        date: "2026-11-22",
        title: "v1.4.2",
        body: "Stricter options: a --timeout that would overflow and an option given where a value belongs are rejected, and the report file is checked before any probe runs.",
      },
      {
        date: "2026-11-25",
        title: "v1.5.0",
        body: "pipe-escapes warns on the other escape sequences in a pipe. The 1.4.3 and 1.4.4 patches before it made reports clearer: a skipped probe that exited with a failure code says so, and evidence stays unambiguous in narrow rows.",
      },
      {
        date: "2026-11-25",
        title: "v1.6.0",
        body: "restore reads the terminal settings a program leaves behind and warns when it leaves the terminal in raw mode.",
      },
      {
        date: "2026-12-02",
        title: "v1.7.0",
        body: "The ninth check, write-error: it warns when a program exits 0 or crashes as writes to stdout fail, on Linux, where /dev/full exists. cliprobe itself now reports a failed write to stdout and exits 2.",
      },
    ],
    faq: [
      {
        q: "Does it only work for Node.js programs?",
        a: "No. It tests any command from the outside, so a Go, Rust, Python or shell CLI works as well. Only the fixes in the README are specific to Node.js.",
      },
      {
        q: "Why were ctrl-c, sigterm and control-chars skipped?",
        a: "They need probes that --version and --help do not give: a command that keeps running, such as a server or a watcher, and one that prints file names from {fixture}. Add them with --probe and one run covers every check.",
      },
      {
        q: "Is it safe to probe any program?",
        a: "It runs the program with your privileges, in a minimal environment with a temporary home and no tokens from your shell. Probe programs you trust, and anything else in a disposable container with networking off.",
      },
      {
        q: "Will an update break my CI?",
        a: "Not within 1.x unless you use --strict. A minor release never makes a passing or warning program fail; new detections only warn until the next major version. Match on check and verdict in the JSON, not on the wording.",
      },
      {
        q: "Does a pass mean my CLI has no terminal bugs?",
        a: "No. Each check tests one behaviour on the probes that ran, and a subcommand that was not probed was not checked. Add a --probe for each command your users pipe or interrupt.",
      },
      {
        q: "Does it run on Windows?",
        a: "Not yet. It runs on macOS and Linux, including Alpine, where the terminal checks need the script command from util-linux-misc.",
      },
    ],
    related: ["dir-analysis-tool", "repo-scout"],
  },
  {
    slug: "qedshare",
    name: "qedshare",
    updatedAt: "2026-12-05",
    tagline:
      "Shamir's Secret Sharing for the command line, with its key properties proven in Lean 4 about the code that runs.",
    search: {
      title: "qedshare: Shamir's Secret Sharing CLI, verified in Lean 4",
      description:
        "A command-line tool that splits a secret into shares, any k of which rebuild it. Correctness, perfect secrecy and forgery detection are Lean 4 theorems about the code the executable runs.",
    },
    summary:
      "qedshare splits a secret, such as a password manager's master key or an SSH key, into n shares so that any k of them rebuild it and any k - 1 reveal nothing. It is written in Lean 4, and its key properties are theorems checked by Lean's kernel about the exact code the executable runs: the round trip, perfect secrecy, the rejection of bad input and the detection of forged shares. Twenty-one guarantees are proven with no sorry, and CI audits the axioms of every headline theorem on each push.",
    year: 2026,
    group: "tools",
    kind: "Verified CLI",
    object: "shares",
    stock: "stone",
    stack: [
      "Lean 4",
      "Lake",
      "Mathlib",
      "bv_decide",
      "doc-gen4",
      "GitHub Actions",
      "GitHub Pages",
    ],
    repo: "qedshare",
    links: [
      { label: "Source", href: gh("qedshare") },
      { label: "Releases", href: `${gh("qedshare")}/releases` },
      { label: "API docs", href: "https://khaledsaeed18.github.io/qedshare/" },
      {
        label: "Changelog",
        href: `${gh("qedshare")}/blob/main/CHANGELOG.md`,
      },
      {
        label: "Article",
        href: "https://khaledsaeed.tech/writing/i-tried-to-prove-my-secret-sharing-tool-correct-in-lean-4-the-proof-found-an-attack",
      },
    ],
    status: "Early development, not audited: not for real secrets yet",
    platform: "Linux on x86_64 and aarch64, macOS on Apple Silicon",
    audience:
      "people learning cryptography or formal verification, and anyone curious what a proven command-line tool looks like",
    plain:
      "Some secrets are too important to keep in one place and too dangerous to copy: lose the only copy and it is gone, make copies and any one of them can leak. Secret sharing cuts the secret into pieces, so that, say, any three of five pieces bring it back while two pieces tell a thief nothing. qedshare does this, and instead of only testing that it works, it carries mathematical proofs, checked by a computer, that the program does what it promises.",
    proof: [
      {
        value: "21",
        label: "guarantees proven, with zero sorry",
        note: "the guarantees table in the readme at v0.18.1; ci fails on any sorry",
      },
      {
        value: "65,536",
        label:
          "inputs on which the branch-free multiply equals the textbook one",
        note: "every pair of bytes, theorem GF256.mul_eq_mulSpec",
      },
      {
        value: "2^-112",
        label: "most a forgery can pass with exactly k shares",
        note: "(D + 2) / 2^128 for a 1 MiB secret, theorem combine_detects_forgery_tok",
      },
      {
        value: "501",
        label: "tests around the proofs",
        note: "lake test at v0.18.1, on linux and macos in ci, next to an end-to-end run of the real binary",
      },
    ],
    problem:
      "Shamir's scheme is a page of mathematics, and the bugs live in the distance between that page and a program. A top coefficient that is never zero quietly breaks secrecy, a share at x = 0 is the secret itself, and a multiply that branches on secret bytes leaks through timing. Tests sample a few inputs; they cannot say that no k - 1 shares ever reveal anything. Earlier Lean formalizations prove the scheme over an abstract field, which is not the bytes a tool reads and writes. And plain Shamir has no answer to a shareholder who hands in a changed share: the secret comes back wrong, and nobody is told.",
    approach: [
      {
        title: "A pure core and a thin shell",
        body: "The library has no IO. Randomness is an argument to split rather than an effect, so a theorem can speak about every possible random choice at once. Only the command-line shell reads files, stdin and the system's random bytes. Layers import one way: field, polynomials, Shamir, encoding, then the CLI.",
      },
      {
        title: "Bytes, not an abstract field",
        body: "Each byte of the secret is the constant term of its own random polynomial over GF(2^8), the field AES uses. Addition is XOR, and multiplication is a shift-and-add loop with no branches and no lookup tables on secret data. It sits next to a readable textbook multiply, with a theorem that the two agree on all 65,536 inputs.",
      },
      {
        title: "Correct and secret, as theorems",
        body: "Any k distinct shares of one split rebuild exactly the secret. Any k - 1 shares are equally consistent with every secret of the same length, stated over all randomness, so the nonzero top coefficient bug has nowhere to hide. Duplicates, too few shares and x = 0 are proven to be refused.",
      },
      {
        title: "Forged shares are refused",
        body: "With one share more than the threshold, combine checks that all shares lie on one polynomial and refuses any forgery with certainty; with two more it names the share that does not fit. With exactly k, a 32-byte tag over GF(2^128) and a 16-byte token in every share refuse a forgery except with probability about 2^-112, whatever the forgers do.",
      },
      {
        title: "Fast paths proven equal to the spec",
        body: "The definitions the proofs talk about use lists and plain recursion, which a 1 MiB secret turns into gigabytes. The executable runs byte-array versions, each with a theorem that it returns exactly what the simple one returns for every input. Splitting 1 MiB at threshold 20 went from 1.3 GB to about 300 MB without touching a proven definition.",
      },
      {
        title: "An honest trusted base",
        body: "Proven means checked by Lean's kernel, relative to a short list: the kernel and compiler, the system's random number generator, Lean's three standard axioms and one recorded axiom per bv_decide call. A file prints the axioms of every headline theorem, and the build fails on anything outside that list.",
      },
    ],
    highlights: [
      "Five commands: split, combine, verify, info and convert",
      "Any k of n shares rebuild the secret, for 2 to 255 shares and secrets up to 1 MiB",
      "Shares as compact hex or as words for paper, mixed freely in one combine",
      "Four letters are enough for any word, proven unique across the 2,048-word list",
      "A share format frozen since v0.18.0: later versions read the shares written today",
      "The secret is never a command-line argument, and error messages never contain secret bytes",
      "Release binaries built by CI from the tag, with a SHA-256 file and a build provenance attestation",
    ],
    decisions: [
      {
        chose: "randomness as an argument to split",
        over: "calling the random number generator inside it",
        why: "Perfect secrecy is a statement about every random choice, and a function that takes its randomness can be quantified over. The cost is that the uniformity of the system's generator stays an assumption, outside what is proven.",
      },
      {
        chose: "a verified implementation",
        over: "another formalization of the mathematics",
        why: "Shamir's scheme was already proven in Lean over an abstract field. The theorems here are about the byte-level code the executable runs, share formats included. That is slower work: every optimization needs its own proof that nothing changed.",
      },
      {
        chose: "share tokens and a tag",
        over: "Feldman verifiable secret sharing",
        why: "Feldman needs a whole new primitive, weakens perfect secrecy for low-entropy secrets and guards against a cheating dealer, while here the dealer is you. Tokens reuse the field arithmetic that is already proven, at the price of 16 more bytes in every share.",
      },
      {
        chose: "a second format, qs3, when the proof failed",
        over: "narrowing the claim to fit the old one",
        why: "The end-to-end proof for qs2 would not close, because forgers holding k - 1 shares could pick an index that makes the honest shares cancel. Three thousand random simulations had missed it. The fix cost a format change two days in, and old shares still read.",
      },
      {
        chose: "Mathlib only in the proofs package",
        over: "importing it everywhere",
        why: "The CLI builds from the pinned toolchain alone in minutes. The theorems that need Lagrange interpolation or field theory live in a separate package, which means two builds in CI and API docs that cover only the core.",
      },
    ],
    install: [
      {
        label: "download a release binary",
        command:
          "gh release download --repo KhaledSaeed18/qedshare --pattern '*aarch64-macos*'",
        note: "or x86_64-linux, aarch64-linux; from v0.16.0 on",
      },
      {
        label: "check it was built by the repository's ci",
        command:
          "gh attestation verify qedshare-*.tar.gz --repo KhaledSaeed18/qedshare",
      },
      {
        label: "or build from source",
        command:
          "git clone https://github.com/KhaledSaeed18/qedshare && cd qedshare && lake build",
        note: "needs elan; the pinned lean toolchain is fetched automatically, no mathlib",
      },
      {
        label: "split into 3 shares, any 2 rebuild",
        command:
          "printf 'correct horse battery staple' | qedshare split -k 2 -n 3 --words > shares.txt",
      },
      {
        label: "rebuild from any 2",
        command: "head -n 2 shares.txt | qedshare combine",
      },
    ],
    timeline: [
      {
        date: "2026-12-02",
        title: "first commit",
        body: "Started beside a master's course in cryptography, after the lectures on Galois fields: the field arithmetic first, with its laws as theorems.",
      },
      {
        date: "2026-12-03",
        title: "v0.2.0",
        body: "The core: split and combine over GF(2^8), the round trip and perfect secrecy proven, and the first share format, qs1.",
      },
      {
        date: "2026-12-03",
        title: "v0.4.0",
        body: "Word shares for paper and the convert command, with a proven round trip for both forms.",
      },
      {
        date: "2026-12-03",
        title: "v0.5.0",
        body: "Forged-share detection: with one extra share every forgery is refused, and with two the odd share is named.",
      },
      {
        date: "2026-12-03",
        title: "v0.6.0",
        body: "The qs2 format, with a tag over GF(2^128) that checks the rebuilt secret when exactly k shares are given.",
      },
      {
        date: "2026-12-03",
        title: "v0.7.0",
        body: "The end-to-end proof for qs2 would not close and exposed the cancel attack. qs3 adds a token to every share, and the bound is proven with no case condition.",
      },
      {
        date: "2026-12-03",
        title: "v0.9.0",
        body: "The command-line layer proven in v0.8.0, then verify, info and combine -o.",
      },
      {
        date: "2026-12-04",
        title: "v0.16.0",
        body: "Seven releases of memory-light byte-array paths, each proven equal to its list version, and the first release binaries.",
      },
      {
        date: "2026-12-04",
        title: "v0.18.0",
        body: "The qs3 share format frozen, with fixed test vectors, after the theorem that the odd share is named correctly landed in v0.17.0.",
      },
    ],
    faq: [
      {
        q: "Can I use it for real secrets?",
        a: "Not yet. It is early, it has not been audited, and the README says so at the top. The proofs cover the pure core and the CLI's pure steps; a review by someone else is still missing.",
      },
      {
        q: "What exactly is proven, and what is not?",
        a: "Proven: the field arithmetic, the round trip, perfect secrecy, the rejection of bad input, both share encodings, forgery detection and the pure steps of every command. Not proven: reading and writing files, the system's random number generator, the compiler and timing on real hardware. Those are covered by 501 tests and an end-to-end run in CI.",
      },
      {
        q: "Does proven mean there are no bugs?",
        a: "No. A review after the proofs found bugs, and all of them were in the unproven shell: a moment where a new file had loose permissions, files left behind after a failed write, a byte-order mark and a share count written as 1_0. The proofs moved the bugs to where the proofs stop.",
      },
      {
        q: "Are word shares BIP-39 seed phrases?",
        a: "No. qedshare borrows only the BIP-39 English word list. A wallet will not accept a word share, and it is not compatible with SLIP-39 either.",
      },
      {
        q: "Why bring one share more than the threshold?",
        a: "With k + 1 shares, combine checks that they all fit one polynomial, which refuses a forged or wrong share with certainty. With exactly k it relies on the tag and tokens, which fail with probability about 2^-112.",
      },
      {
        q: "How large can the secret be?",
        a: "Up to 1 MiB, with 2 to 255 shares. Shamir sharing is meant for keys and passwords: to protect a large file, encrypt it with a normal tool and split the key.",
      },
    ],
    related: ["jwt-toolkit", "cliprobe"],
  },
  {
    slug: "gauge",
    name: "Gauge",
    updatedAt: "2026-11-03",
    tagline:
      "Pixel-precise rulers, guides, a measuring tape, a color sampler and a loupe over the whole macOS desktop.",
    summary:
      "A native macOS overlay that gives every display physical-pixel rulers and persistent guides, measures any region or any two points, reads the color under the pointer and magnifies it, while every click outside a tool passes straight through to the app underneath.",
    year: 2026,
    group: "macos",
    kind: "macOS app",
    object: "square",
    stock: "teal",
    stack: ["Swift", "AppKit", "SwiftUI", "ScreenCaptureKit"],
    repo: "gauge",
    links: [{ label: "Source", href: gh("gauge") }],
    platform: "macOS 14 or later, Apple Silicon or Intel",
    audience: "designers and front-end developers checking that things line up",
    plain:
      "When you build a screen, things need to line up and be the right size, but the ruler in one app cannot reach into another. Gauge draws see-through rulers and guide lines over the whole Mac screen, measures any distance, picks up the colour under the pointer and magnifies pixels, so you can check any app against any mockup.",
    screens: [
      {
        src: "hero",
        title: "Rulers, guides and a measurement",
        caption:
          "Numbered guides sit on the page's content edges, button row and card row, and the middle card measures 664 by 352 physical pixels.",
      },
      {
        src: "crosshair",
        title: "Crosshair",
        caption:
          "Full-screen lines through the pointer with a live pixel readout, here on the corner of the secondary button.",
      },
      {
        src: "loupe",
        title: "Loupe",
        caption:
          "The anti-aliased edge of a headline letter, magnified with a pixel grid, the exact coordinate and its colour.",
      },
      {
        src: "sampler",
        title: "Color sampler",
        caption:
          "The sRGB colour under the pointer as hex and RGB; a click copies it in the format chosen in settings.",
      },
      {
        src: "settings",
        title: "Menu and settings",
        caption:
          "Every tool and its shortcut in the menu bar, next to the measure settings with their copy formats and badges.",
      },
      {
        src: "guides",
        title: "Guides",
        caption:
          "Place a guide at an exact pixel, nudge any guide with its stepper, or select guides by display and remove them.",
      },
    ],
    proof: [
      {
        value: "6",
        label: "tools in one overlay",
        note: "rulers, guides, measure, crosshair, color sampler and loupe",
      },
      {
        value: "5",
        label: "clipboard formats",
        note: "dimensions, plain, with units, css and with position",
      },
      {
        value: "1.1 MB",
        label: "release binary",
        note: "arm64, built on 3 nov 2026; no dependencies outside the system frameworks",
      },
      {
        value: "0",
        label: "permissions for the core tools",
        note: "screen recording only for the sampler and loupe",
      },
    ],
    problem:
      "Ruler tools live inside one browser tab or one design app, so you cannot line up a native window against a design mockup, or measure the gap between two things that belong to different programs.",
    approach: [
      {
        title: "Real pixels",
        body: "Tick labels respect each screen's backing scale factor, so 100 means 100 actual display pixels on any screen. Guides are stored in physical pixels per display, and a small core library owns every point-to-pixel conversion and the measurement math, so 17 unit tests cover it without a screen.",
      },
      {
        title: "Out of the way",
        body: "Transparent, non-activating panels sit over each display. They ignore mouse events except on the two ruler strips while guide placement is on, and while measure, crosshair, sampler or loupe owns the pointer. Everything else clicks through.",
      },
      {
        title: "Measure, then take it with you",
        body: "Drag a box for width by height, or Option-drag two points for distance and angle. Measurements stay held on screen, click one to remove it, and the size copies in any of five formats including CSS, with optional position and aspect-ratio badges.",
      },
      {
        title: "Read the screen itself",
        body: "The color sampler reads the pixel under the pointer as hex and RGB through ScreenCaptureKit, excluding Gauge's own windows from the capture. The loupe magnifies the same feed with a pixel grid, the exact coordinate and its color.",
      },
      {
        title: "Guides that stay put",
        body: "Guides survive a restart, get numbered V1, H1 from their sorted position rather than a stored name, can be placed at an exact pixel from the settings, and are listed with counts in a remove window with select all and remove selected.",
      },
    ],
    highlights: [
      "Rulers, guides, measure, crosshair, color sampler and loupe on every display",
      "Six global shortcuts without Accessibility permission",
      "Two-point measurement with distance and angle",
      "Copy a size as dimensions, plain, units, CSS or with position",
      "Pure Swift Package Manager project, Swift 6 language mode",
    ],
    decisions: [
      {
        chose: "ScreenCaptureKit for the sampler and loupe",
        over: "the older CoreGraphics capture calls",
        why: "The legacy APIs only return the desktop on current macOS, so the colour under a window came back wrong. ScreenCaptureKit returns the real composite and can exclude Gauge's own overlays, at the cost of a Screen Recording prompt for those two tools only.",
      },
      {
        chose: "an explicit sRGB capture read through CoreGraphics",
        over: "the capture's default output",
        why: "By default the captured image carries no colour space, and reading it as sRGB lifted the dark channels: a #0EA5E9 button sampled as #5FB4EA. Asking for sRGB and colour-matching the one pixel in CoreGraphics reads it as #17A6E9, within rounding.",
      },
      {
        chose: "Carbon hot keys for the global shortcuts",
        over: "an event tap",
        why: "RegisterEventHotKey works without Accessibility permission, which keeps the install to a single open command. While a tool is active its panel takes keyboard focus without switching apps, so Esc, Delete and Command C reach Gauge with no Input Monitoring and never leak into the app underneath.",
      },
      {
        chose: "guide numbers derived from position",
        over: "stored names",
        why: "Deleting or moving a guide would leave gaps or stale names. Sorting at render time keeps V1 the leftmost guide whatever happened before.",
      },
    ],
    install: [
      {
        label: "build and run in xcode",
        command:
          "git clone https://github.com/KhaledSaeed18/gauge && cd gauge && open Package.swift",
        note: "xcode 16 or later, macos 14 or later",
      },
      {
        label: "or assemble an app bundle from the terminal",
        command: "./Scripts/make-app.sh && open Build/Gauge.app",
      },
    ],
    timeline: [
      {
        date: "2026-08-05",
        title: "First commit",
        body: "The menu bar shell, the physical-pixel ruler overlay and a build workflow.",
      },
      {
        date: "2026-08-08",
        title: "Measure and crosshair",
        body: "Guide numbering, selective removal, separate axis colours, multiple global hot keys and a settings sidebar.",
      },
      {
        date: "2026-08-09",
        title: "Color sampler and loupe",
        body: "Two-point lines, copy formats, exact-pixel guides, a tested geometry core and the switch to ScreenCaptureKit.",
      },
      {
        date: "2026-11-03",
        title: "Hands-on test pass",
        body: "Every tool driven on two displays and nine bugs fixed: a blank window at launch, keys leaking into other apps, washed-out sampled colours, an ignored start-hidden setting and a clipped settings pane among them.",
      },
    ],
    faq: [
      {
        q: "Does Gauge need Screen Recording permission?",
        a: "Only for the color sampler and the loupe, which read the screen through ScreenCaptureKit. Grant it once in Privacy and Security, then reopen Gauge; clicking the notice those tools show opens that pane. A copy you build yourself is signed ad hoc, so remove and grant it again after a rebuild. Rulers, guides, measure and crosshair work without it.",
      },
      {
        q: "Does the overlay block my clicks?",
        a: "No, except on the two ruler strips while guide placement is on, and while measure, crosshair, sampler or loupe is active. Toggle the tool off and the desktop is click-through again.",
      },
      {
        q: "Do guides survive a restart?",
        a: "Yes. They are saved per display in physical pixels. Measurements are kept for the session only.",
      },
      {
        q: "Is there a signed download?",
        a: "Not yet. Build it from the Swift package in Xcode, or run the bundled script that assembles and ad hoc signs an app from a release build. It runs on Apple Silicon and Intel Macs on macOS 14 or later.",
      },
    ],
    related: ["wakehold", "sever", "baud"],
  },
  {
    slug: "sever",
    name: "Sever",
    updatedAt: "2026-10-19",
    tagline:
      "Every running process and open port on your Mac, one click from the menu bar.",
    summary:
      "A menu bar app that lists processes and open network ports side by side, refreshed every few seconds, filtered as you type, and lets you end either by PID: gracefully by default and forcefully one right-click away. It always tells you why something would not die.",
    year: 2026,
    group: "macos",
    kind: "macOS app",
    object: "scissors",
    stock: "terracotta",
    stack: ["Swift", "SwiftUI", "Swift Testing"],
    repo: "sever",
    links: [{ label: "Source", href: gh("sever") }],
    platform: "macOS 14 or later, Apple Silicon or Intel",
    audience: "developers with a dev server that will not let go of its port",
    plain:
      "Sometimes a program on your Mac keeps running when you want it gone, or holds on to a network port your new program needs. Sever shows everything that is running and every port in use in a small menu bar panel, and stops any of them with one click, politely first and forcefully if you insist, always saying whether it worked.",
    proof: [
      {
        value: "825",
        label: "lines of swift",
        note: "the app and its kit, tests excluded; the smallest app on this site",
      },
      {
        value: "23",
        label: "automated tests",
        note: "parsers checked against captured ps and lsof output, no process spawned",
      },
      {
        value: "4",
        label: "outcomes every attempt reports",
        note: "severed, denied, already gone, or the errno by name",
      },
      {
        value: "27 min",
        label: "from repository creation to last push",
        note: "29 commits on 21 aug 2026",
      },
    ],
    problem:
      "Killing a stray dev server means kill -9 $(lsof -ti:3000) or three windows of Activity Monitor, and neither tells you why a process survived.",
    approach: [
      {
        title: "Two lists, one action",
        body: "Processes with CPU, memory and user, and ports with their process, protocol and bind address, share one control. SIGTERM by default; SIGKILL is a separate affordance behind a right-click or a hover, never the default button, so a slip of the mouse cannot force-kill anything.",
      },
      {
        title: "Never fails silently",
        body: "Every attempt reports what happened: severed, denied because the process is root-owned or protected, already gone, or a readable error. Already gone is treated as success, since the goal was for it to stop.",
      },
      {
        title: "Fresh enough, and pausable",
        body: "Both lists poll every three seconds off the main thread, pause on request, refresh on demand and stop when the panel closes. One search field matches name, PID, address, port or protocol, and processes sort by CPU, memory, name or PID.",
      },
      {
        title: "Honest about its sources",
        body: "Today the lists come from ps and lsof, parsed by pure functions that are tested against captured output. Both listers sit behind protocols so a libproc implementation can drop in later without touching the interface. Killing calls kill(2) directly.",
      },
    ],
    highlights: [
      "No Dock icon, no permissions requested, no App Sandbox",
      "Live refresh every three seconds, search as you type, sortable",
      "SIGTERM by default, SIGKILL one right-click away",
      "Honest error reporting, including processes it is not allowed to kill",
      "Monospaced, dense and scannable",
    ],
    decisions: [
      {
        chose: "shelling out to ps and lsof",
        over: "libproc and the socket APIs",
        why: "Simple, observable and fast enough at a refresh interval of a few seconds. The parsers are pure functions behind protocols, so a native implementation is a drop-in later without changing the interface.",
      },
      {
        chose: "a timer-driven poll",
        over: "an event source",
        why: "macOS has no cheap system-wide notification for a process starting or a port opening. A three-second poll that pauses and stops with the panel is bounded and predictable, which matters more here than sub-second freshness.",
      },
      {
        chose: "reporting permission denied",
        over: "a privileged helper",
        why: "Root-owned processes reject the signal and show blank fields from an unprivileged lsof. Sever says so instead of pretending. A launchd helper is a later step with its own security surface.",
      },
    ],
    install: [
      {
        label: "build and run in xcode",
        command:
          "git clone https://github.com/KhaledSaeed18/sever && cd sever && open Sever.xcodeproj",
        note: "xcode 16 or later, macos 14 or later",
      },
      {
        label: "run the kit tests",
        command: "swift test --package-path SeverKit",
      },
    ],
    timeline: [
      {
        date: "2026-08-21",
        title: "Built and published in one sitting",
        body: "Kit, parsers, kill controller with typed results, the panel, tests, CI and docs, in 29 commits over 27 minutes of pushes.",
      },
    ],
    faq: [
      {
        q: "Does Sever need Accessibility or any other permission?",
        a: "No. It runs ps and lsof and calls kill as your user. Its Info.plist declares no usage strings.",
      },
      {
        q: "Can it kill root or system processes?",
        a: "No. Those return permission denied, and Sever shows that instead of failing silently. It ships no privileged helper on purpose.",
      },
      {
        q: "Does it use CPU in the background?",
        a: "It polls every three seconds while the panel is open and stops when it closes. You can pause the poll from the header.",
      },
      {
        q: "Which ports does it show?",
        a: "Listening TCP sockets and active UDP sockets, with the process name, protocol and bind address.",
      },
    ],
    related: ["wakehold", "gauge", "baud"],
  },
  {
    slug: "baud",
    name: "Baud",
    updatedAt: "2026-10-19",
    tagline:
      "Break reminders delivered by a small desktop character that knows when to stay quiet.",
    summary:
      "Instead of a notification you swipe away on reflex, a character slides in from a screen corner, says one short thing, and leaves. It holds reminders during calls, full screen video, a locked screen or a calendar event and delivers them one at a time once the moment clears. Reminders are typed in plain words: water every 45 minutes, stretch at 3pm on weekdays.",
    year: 2026,
    group: "macos",
    kind: "macOS app",
    object: "bubble",
    stock: "bone",
    stack: ["Swift", "SwiftUI", "AppKit", "EventKit", "Swift Testing"],
    repo: "baud",
    links: [{ label: "Source", href: gh("baud") }],
    platform: "macOS 14 or later, Apple Silicon or Intel",
    audience: "anyone who sits at a Mac for too long and ignores banners",
    plain:
      "Most break reminders are banners you dismiss without reading, and they arrive in the middle of a call. Baud is a tiny animated character that slides in at the corner of the screen to remind you to stand up, drink water or rest your eyes, and waits if you are on a call, watching something full screen or in a meeting. No streaks, no guilt.",
    proof: [
      {
        value: "85",
        label: "automated tests",
        note: "scheduler, preferences, the plain-words parser, suppression and presets",
      },
      {
        value: "5",
        label: "reasons to hold a reminder",
        note: "locked screen, camera or mic in use, full screen, away, and optionally a calendar event",
      },
      {
        value: "1",
        label: "permission it can ask for",
        note: "calendars, only if you turn on the meeting-aware hold",
      },
      {
        value: "0",
        label: "bytes sent anywhere",
        note: "the plain-words parser is deterministic and local; no ai, no network",
      },
    ],
    problem:
      "Break reminders are banners you dismiss without reading, and they interrupt at the worst moments. The apps that solve this with a character are paid and closed.",
    approach: [
      {
        title: "Never at a bad moment",
        body: "No reminders while the camera or microphone is in use, a window is full screen, the screen is locked or you are away, and optionally while a calendar event is on. Held reminders queue in order and drain one at a time; the queue is never flushed, because nobody wants four characters in a row after a meeting.",
      },
      {
        title: "The moment after",
        body: "When a long call or full-screen stretch ends, a reminder that was nearly due arrives right then. Coming back from a real break restarts every interval, so you are not told to move five minutes after you did.",
      },
      {
        title: "Reminders in plain words",
        body: "Press a global shortcut anywhere and type water every 45 minutes, call Tom at 3 or stretch at 3pm on weekdays. A deterministic on-device parser turns it into a repeating, one-time or weekday reminder with its own mood. Presets retune the four built-ins in one click.",
      },
      {
        title: "Never guilts you",
        body: "No streaks, no sad faces. Ignore it and it leaves on its own after a few seconds. Quiet hours, per-reminder active hours, snooze and a minimum gap between appearances keep it from nagging.",
      },
      {
        title: "Three layers, one seam",
        body: "The scheduler decides when and never touches AppKit, the presenter decides how it looks and never decides timing, and reminders are plain data in a documented JSON file you can hand-edit. The character, the app icon and the menu bar mark are drawn from the same geometry in code.",
      },
    ],
    highlights: [
      "Free and open source, unlike every comparable app with a character",
      "Plain-words quick add with a global shortcut, no AI and no network",
      "Holds for calls, full screen, lock, idle and optional calendar events",
      "One-time, weekday and repeating reminders, presets and quiet hours",
      "Native Swift, menu bar only, hand-editable reminders.json",
    ],
    decisions: [
      {
        chose: "holding reminders and draining them one at a time",
        over: "flushing the queue when a meeting ends",
        why: "This is the single behaviour the app is built around. A flush delivers four characters in a row; a queue keyed by original due time delivers one, then the next after the gap.",
      },
      {
        chose: "reading camera and microphone state",
        over: "asking for camera or microphone permission",
        why: "Baud never captures anything. It reads whether another app has a device running through CoreMediaIO and CoreAudio, so call detection works with no permission prompt.",
      },
      {
        chose: "a deterministic parser for quick add",
        over: "a language model",
        why: "Water every 45 minutes has a small grammar. A local parser is instant, private, testable with fifteen fixed cases and never wrong in a creative way.",
      },
      {
        chose: "a code-drawn character and icon",
        over: "an asset pipeline",
        why: "The character, the app icon and the menu bar template share one geometry, so there is nothing to keep in sync. Personality comes from motion: a 400 ms slide-in that becomes a fade under Reduce Motion.",
      },
    ],
    install: [
      {
        label: "build and run in xcode",
        command:
          "git clone https://github.com/KhaledSaeed18/baud.git && cd baud && open Baud.xcodeproj",
        note: "xcode 16 or later, macos 14 or later",
      },
      {
        label: "run the tests",
        command:
          "xcodebuild test -project Baud.xcodeproj -scheme Baud -destination 'platform=macOS'",
      },
    ],
    timeline: [
      {
        date: "2026-07-23",
        title: "First commit",
        body: "The reminder model, the scheduler, the character presenter and the hold-not-drop queue.",
      },
      {
        date: "2026-07-24",
        title: "Quick add and holds",
        body: "Settings, snooze, quiet hours, calendar hold, presets, one-time and weekday reminders, and the plain-words parser with its global shortcut.",
      },
      {
        date: "2026-07-25",
        title: "The moment after",
        body: "A nearly due reminder delivered when a bad moment clears, and preferences with injectable defaults.",
      },
    ],
    faq: [
      {
        q: "Does Baud need camera or microphone permission to detect calls?",
        a: "No. It does not capture anything. It reads whether another app has the camera or microphone running, which needs no permission.",
      },
      {
        q: "Does anything leave my Mac?",
        a: "No. There is no network use. The calendar is read on the device only when you enable the meeting-aware hold, and nothing is stored from it.",
      },
      {
        q: "Can I edit reminders by hand?",
        a: "Yes. They live in a JSON file under Application Support with a documented, stable schema. Quit Baud first so the editor does not overwrite your changes; a malformed file falls back to the built-ins without being overwritten.",
      },
      {
        q: "Is there a download?",
        a: "Not yet. Clone the repository, open the Xcode project and run it. It runs on Apple Silicon and Intel Macs on macOS 14 or later.",
      },
    ],
    related: ["wakehold", "sever", "gauge"],
  },
  {
    slug: "urljail",
    name: "urljail",
    updatedAt: "2026-12-03",
    tagline:
      "Opens a link you don't trust inside a throwaway microVM and reports what the page actually does.",
    summary:
      "urljail restores a Firecracker microVM from a snapshot, opens the URL in sandboxed Chrome and records the visit from two sides: the browser through the DevTools Protocol, and the host through eBPF, its own DNS resolver and the firewall. The report covers redirects, DNS, TLS SNI, forms, screenshots and phishing indicators scored against eight blind held-out sets, then the VM is destroyed. It is in active development on my Linux machine.",
    year: 2026,
    group: "systems",
    kind: "Phishing URL sandbox",
    object: "cage",
    stock: "bone",
    stack: [
      "Go",
      "Firecracker",
      "KVM",
      "eBPF",
      "C",
      "nftables",
      "WireGuard",
      "Chrome DevTools Protocol",
      "gRPC",
      "SELinux",
      "NestJS",
      "Next.js",
      "PostgreSQL",
    ],
    repo: "urljail",
    links: [
      { label: "Source", href: gh("urljail") },
      { label: "Roadmap", href: `${gh("urljail")}/blob/main/docs/roadmap.md` },
      {
        label: "Architecture",
        href: `${gh("urljail")}/blob/main/docs/architecture.md`,
      },
      {
        label: "Cloaking study",
        href: `${gh("urljail")}/blob/main/docs/research/r1-results.md`,
      },
      {
        label: "Decisions",
        href: `${gh("urljail")}/tree/main/docs/decisions`,
      },
    ],
    status: "In active development",
    featured: true,
    platform: "Linux with KVM, cgroups v2 and BTF; developed on Fedora 44",
    audience:
      "security teams triaging reported links, and anyone who wants to see what a page does before a person does",
    plain:
      "Someone sends you a link and you are not sure it is safe. urljail opens it inside a tiny throwaway virtual computer that is destroyed afterwards, and writes down everything the page tried to do: where it redirected, what it asked for, what it looked like. You never have to open the link yourself, and the page cannot tell it is being watched.",
    proof: [
      {
        value: "242 ms",
        label: "snapshot restore to navigation",
        note: "p50 under the jailer, p95 306 ms, on the development laptop",
      },
      {
        value: "123 MiB",
        label: "memory per running microvm",
        note: "three clones running chrome at once, host memory measured",
      },
      {
        value: "172",
        label: "fresh urls under every profile",
        note: "certificate transparency candidates, the cloaking study",
      },
      {
        value: "8,881",
        label: "stored runs replayed per rule",
        note: "every new indicator is checked against them for false alarms",
      },
      {
        value: "52%",
        label: "of phishing pages flagged, blind",
        note: "40 of 77 in the eighth held-out set, 3 false alarms on 32 others; 47% across all eight sets",
      },
      {
        value: "19",
        label: "decision records in 7 days",
        note: "132 commits from 10 to 16 oct 2026",
      },
    ],
    problem:
      "You get a link you don't trust. Static checks look at the URL string, the domain's age or a blocklist, which is exactly what attackers optimize against, and they say nothing about what the page does. Hosted scanners answer part of it but are black boxes: you can't see how the browser was set up, how traffic was captured, or how often the page lied to the scanner. Opening it on your own machine is the one thing you must not do.",
    approach: [
      {
        title: "A fresh microVM for every link",
        body: "Each URL gets a Firecracker microVM restored from a snapshot with Chrome already running, about a quarter of a second before navigation starts. A guest agent drives Chrome over a DevTools Protocol pipe and streams the evidence back over vsock. When the visit ends, the VM is destroyed and nothing survives except the evidence.",
      },
      {
        title: "Two witnesses",
        body: "The browser reports requests, redirects, forms and the DOM from inside. The host watches from outside: an eBPF program on the VM's TAP device records flows and the TLS ClientHello SNI, a resolver logs DNS, the firewall logs blocked attempts and a pcap is written. The report reconciles both views, and a disagreement between them is itself a finding.",
      },
      {
        title: "Fails closed",
        body: "Each VM sits in its own network namespace with no route to the host, the LAN or cloud metadata addresses. Live traffic leaves only through a WireGuard tunnel in a separate namespace, so if the tunnel drops there is no route at all. The daemon refuses to serve until its own isolation self-test passes. During a two-minute tunnel outage, 93 URLs were refused, as designed.",
      },
      {
        title: "Jailed and confined",
        body: "Every Firecracker process runs under the jailer as its own unprivileged user, in a chroot with seccomp, cgroup limits on memory, tasks and CPU, rate-limited network and disk, and an SELinux policy module. The guest is treated as hostile, so reports are built by an unprivileged helper and everything the guest says is evidence, not truth.",
      },
      {
        title: "No proxy in the middle",
        body: "There is no man-in-the-middle proxy, so servers see a real Chrome TLS fingerprint. Chrome's key log ships back with the capture so traffic can be decrypted offline, and every report comes with a HAR export.",
      },
      {
        title: "Cloaking measured, not assumed",
        body: "Browser countermeasures are switchable snapshot profiles, so the same URL opens under up to six of them at once. On 172 fresh candidates from Certificate Transparency logs, only the HeadlessChrome User-Agent ever changed what a site showed, and every case was infrastructure such as Cloudflare's bot challenge, not a phishing kit.",
      },
      {
        title: "Indicators scored against labels",
        body: "Report indicators flag details forms on free hosting, brand lures, fake human checks and phishing kits recognised by page structure. Each rule is scored against labelled pages and eight blind held-out sets from live feeds, then replayed across every stored run to count false alarms before it stays. A rule that fired on nothing was removed.",
      },
      {
        title: "A dashboard on top",
        body: "A NestJS service with Postgres and a BullMQ queue talks gRPC to the daemon, and a Next.js dashboard submits URLs, lists runs and renders the redirect chain, network graph and screenshot. Hostile data is shown as text and never linked, and the daemon stays the only privileged component.",
      },
    ],
    highlights: [
      "A Firecracker microVM per URL, restored from a snapshot in about 0.24 s",
      "Host-side eBPF capture of flows and TLS SNI, reconciled with the browser's view",
      "WireGuard-only egress that fails closed, gated by an isolation self-test",
      "Every VMM jailed as its own user, with seccomp, cgroups and SELinux",
      "A cloaking study across six browser profiles on fresh phishing candidates",
      "Indicators held to eight blind sets: 52% of phishing pages flagged in the latest, kits matched 4 of 4",
      "In active development; the live gate and the control plane are done",
    ],
    decisions: [
      {
        chose: "restoring a snapshot on demand",
        over: "a pool of pre-warmed VMs",
        why: "A restore takes a quarter of a second, which made the pool and its bookkeeping unnecessary. Clone safety needed real work instead: the kernel clock and the VM generation id reseed each clone, and 25 of 25 TLS ClientHello randoms came out distinct.",
      },
      {
        chose: "TLS visibility through Chrome's key log",
        over: "a man-in-the-middle proxy",
        why: "A proxy changes the TLS fingerprint, and fingerprinting is exactly what cloaking looks at. The key log ships with the pcap, so traffic decrypts offline and the server saw a real Chrome.",
      },
      {
        chose: "a root daemon with unprivileged VMMs",
        over: "a rootless design",
        why: "Namespaces, nftables, eBPF and the jailer need root. The daemon keeps that privilege, every VMM runs as its own uid in a chroot, the report builder is an unprivileged child, and the parsers that face the guest are fuzzed.",
      },
      {
        chose: "a VPN exit in its own network namespace",
        over: "egress from the home connection",
        why: "The guest saw the VPN's address and never the home address, and when the tunnel is down there is no route at all. One datacenter exit is a known limit of the cloaking study.",
      },
      {
        chose: "indicators without a verdict",
        over: "a phishing classifier in the core",
        why: "The tool reports behaviour and scored heuristics; deciding is downstream. Every rule carries its in-sample and held-out numbers, and false alarms are listed rather than tuned away.",
      },
    ],
    install: [
      {
        label: "build the daemon and the cli",
        command: "make build && make test && make fuzz",
        note: "go 1.27, firecracker 1.17, kvm, clang, nft, unbound and wireguard tools",
      },
      {
        label: "open a link in a throwaway vm",
        command: "urljail detonate https://suspicious.example",
        note: "only after the isolation tests and the live gate pass on your machine",
      },
      {
        label: "bring up the dashboard, no root",
        command: "control-plane/scripts/setup.sh",
        note: "postgres and redis as podman quadlets; dashboard at 127.0.0.1:7800",
      },
    ],
    timeline: [
      {
        date: "2026-10-10",
        title: "First commit",
      },
      {
        date: "2026-10-12",
        title: "Live gate passed",
        body: "Hand boot, the vertical slice, the network layer with eBPF SNI capture, snapshot restore at 202 ms, the jailer and SELinux, then WireGuard-only egress with the development sudo rule removed.",
      },
      {
        date: "2026-10-13",
        title: "Cloaking study published",
        body: "172 fresh URLs under five or six profiles: only the User-Agent ever mattered.",
      },
      {
        date: "2026-10-14",
        title: "Control plane done",
        body: "NestJS, Postgres and BullMQ behind a Next.js dashboard, HAR export, perceptual-hash similarity and the first indicators.",
      },
      {
        date: "2026-10-16",
        title: "Six held-out sets",
        body: "Gate, lure and kit rules scored blind on four more sets, 137 kit references, 6,400 stored runs replayed per rule.",
      },
      {
        date: "2026-10-20",
        title: "Eight held-out sets and the detection results",
        body: "Two more blind sets brought the total to 407 phishing pages, 47% flagged at medium and up with 8.9% false alarms on 304 others. The results are written up, with two new rules for fake software updates and crypto send pages replayed across 8,881 stored runs.",
      },
    ],
    faq: [
      {
        q: "Is it safe to run?",
        a: "It is designed to fail closed: each VM has no route to the host, the LAN or metadata addresses, live traffic leaves only through a WireGuard tunnel in another namespace, and the daemon refuses to serve until its isolation self-test passes. The README still says not to open live phishing until those tests pass on your machine.",
      },
      {
        q: "Does it need root?",
        a: "The daemon runs as root as a systemd service. Every VMM runs as its own unprivileged user in a chroot, the report builder is unprivileged, and the whole dashboard runs as you.",
      },
      {
        q: "Which hardware and distribution?",
        a: "Linux with KVM, cgroups v2 and BTF, on bare metal. It is developed on Fedora 44 with SELinux enforcing, on a four-core laptop with 7 GiB of memory running three VMs at once. It is built from source; there is no package yet.",
      },
      {
        q: "Can a page tell it is being watched?",
        a: "Measured rather than assumed. On 172 fresh candidates, only the HeadlessChrome User-Agent changed what a site showed, and the sites that reacted were infrastructure like Cloudflare, not phishing kits. One exit and one Chrome version are stated limits.",
      },
      {
        q: "Does it decide whether a link is phishing?",
        a: "No. It reports what the page did plus heuristic indicators with their blind-set scores. The verdict belongs to whoever reads the report.",
      },
    ],
    related: ["osreflog", "drainscope", "jwt-toolkit", "patchgrid"],
  },
  {
    slug: "osreflog",
    name: "osreflog",
    updatedAt: "2026-12-03",
    tagline:
      "A reflog for a Linux system: what changed, who changed it, and which change broke it.",
    summary:
      "osreflog records every change to a Fedora system together with its cause: the package transaction, service, command or app that made it. It rebuilds the system as it was at any point, bisects a regression down to a single cause by testing each step in a throwaway container, a VM or a one-shot reboot on real hardware, and undoes that cause file by file. It ships from COPR with a GNOME app; 0.3.0 says what the kept snapshots cost in disk, attributes Flatpak and templated services correctly, and confines the daemon's workers under SELinux.",
    year: 2026,
    group: "systems",
    kind: "Change history for Linux",
    object: "bisect",
    stock: "stone",
    stack: [
      "Rust",
      "btrfs",
      "fanotify",
      "eBPF",
      "systemd",
      "D-Bus",
      "polkit",
      "SQLite",
      "QEMU",
      "KVM",
      "dnf5",
      "GTK",
      "libadwaita",
    ],
    repo: "osreflog",
    links: [
      { label: "Source", href: gh("osreflog") },
      {
        label: "Fedora COPR",
        href: "https://copr.fedorainfracloud.org/coprs/khaledsaeed18/osreflog/",
      },
      { label: "Releases", href: `${gh("osreflog")}/releases` },
      { label: "Roadmap", href: `${gh("osreflog")}/blob/main/docs/roadmap.md` },
      {
        label: "Architecture",
        href: `${gh("osreflog")}/blob/main/docs/architecture.md`,
      },
      {
        label: "Validation",
        href: `${gh("osreflog")}/blob/main/docs/validation.md`,
      },
    ],
    status: "On COPR, in active development",
    platform:
      "Fedora 44, 45 or rawhide on x86_64 with the root filesystem on btrfs",
    audience:
      "Linux users and admins who know it worked last week, and want to know what changed",
    plain:
      "When a Linux computer breaks, you usually know one thing: it worked last week. osreflog keeps a running record of every change to the system and what caused it, so it can show the exact change responsible, test each suspect in a throwaway copy until it finds the one that broke things, and safely put that one back.",
    proof: [
      {
        value: "5 of 5",
        label: "seeded regressions bisected",
        note: "each found within log2(n) + 1 probes",
      },
      {
        value: "0.9 s",
        label: "slowest container probe",
        note: "nspawn; vm probes boot the snapshot's kernel in 14 s or less",
      },
      {
        value: "87 of 87",
        label: "config changes attributed",
        note: "a scripted workload of about 22 real admin tools",
      },
      {
        value: "0",
        label: "parser crashes under fuzzing",
        note: "8 targets, an hour each, about 3.05 billion inputs",
      },
      {
        value: "3 probes",
        label: "to find a real wi-fi regression on metal",
        note: "6 reboots, default boot entry checksummed untouched after each",
      },
      {
        value: "0.08%",
        label: "of one cpu at rest",
        note: "the daemon on 17 oct 2026; a checkpoint adds under a second to dnf",
      },
    ],
    problem:
      "When a Linux desktop breaks, you know one thing: it worked last week. Package history covers packages only, the journal shows events but not state, and snapshot tools show the whole system at a moment but not what changed between two snapshots, who changed it, or which change broke things. There is no git bisect for an operating system.",
    approach: [
      {
        title: "Two witnesses",
        body: "A live witness records who changes each file as it happens, with a filesystem-wide fanotify mark and eBPF tracing every write back to its process and package transaction. A state witness proves what changed between read-only btrfs snapshots from the send stream. When they disagree, for example a change made while the daemon was stopped, the gap is reported instead of smoothed over.",
      },
      {
        title: "Causes, not files",
        body: "Changes are grouped into causes: a dnf transaction, a systemd service, a terminal command, an app writing a setting. Writes a daemon makes on someone's behalf over D-Bus, from tools like timedatectl or nmcli, are credited to the caller. osreflog why shows who changed a file and a readable diff of what it means.",
      },
      {
        title: "Git's vocabulary on purpose",
        body: "log, show, diff, why, bisect and undo work on causes, and references read like git's reflog: c42, @{1}, @{boot-1}, @{yesterday}. Diffs are computed after each checkpoint and cached, so the diff after a real dnf transaction comes back in 6 ms.",
      },
      {
        title: "Bisect down to one cause, in three tiers",
        body: "Snapshots are coarse, so osreflog rebuilds the states between them by replaying causes into a writable clone. Each step is tested in a throwaway systemd-nspawn container in under a second, in a QEMU VM that boots the clone's own kernel over virtiofs in about 14 seconds, or, for regressions that only show on real hardware, by one reboot into a one-shot boot entry. Every replay says whether it was exact or approximate.",
      },
      {
        title: "Undo without rolling back",
        body: "osreflog undo reverts one cause path by path as a 3-way merge, leaving alone anything that changed since and refusing on conflict. Package causes are handed to dnf. Dry run is the default, a checkpoint is taken before every apply, replaced files go to an attic, and an undo can itself be undone. GNOME settings get the same treatment through dconf.",
      },
      {
        title: "Observe before touching",
        body: "Nothing wrote to the live root until a write gate passed: the full undo matrix in a contained scratch root, with symlink-swap races and magic links refused by openat2 resolution, 3,541 race runs and no escape. Metal probes waited for a boot gate tested in a nested VM first, with a boot doctor checking the default entry at every boot. Config parsers run in a sandboxed worker and were each fuzzed for an hour. Secrets are never stored and command lines are redacted.",
      },
      {
        title: "A desktop app, packaged and hardened",
        body: "A GTK and libadwaita app browses history, shows what changed since, previews an undo and walks a bisect, with search, coloured diffs and toasts. Signed COPR packages cover Fedora 44, 45 and rawhide, and were installed on a fresh Fedora 44 VM with every check passing. Version 0.2.0 added system call filters, a sandboxed user agent and an SELinux module; systemd rates the user agent's exposure at 1.0, down from 8.0.",
      },
      {
        title: "Cheap enough to leave on",
        body: "The daemon uses 0.08% of one CPU at rest and a checkpoint adds under a second to a dnf transaction. Memory sits around 41 MB just started and grows with big diffs, capped by a 768 MB unit limit. The ledger is local, root-only SQLite with a hash chain, so tampering is evident. The first soak ended after 6.1 hours at a restart; a second that survives restarts and shutdowns started on 20 October and had 28.6 of its 48 hours sampled a month later; its result is published once it is complete.",
      },
    ],
    highlights: [
      "Every change to /etc and system state recorded with its cause",
      "A live fanotify and eBPF witness reconciled with btrfs send-stream diffs",
      "Cause-level bisect in containers, in VMs that boot the snapshot's kernel, or on real hardware",
      "3-way undo that refuses on conflict, dry run by default, undoable itself",
      "5 of 5 seeded regressions found within the probe bound; a real regression found on metal in 3 probes",
      "Installable from COPR on Fedora 44, 45 and rawhide, with a GNOME app",
      "0.3.0 measures what the kept snapshots cost and cut 41,000 noise rows from one appstream refresh to a single cause",
    ],
    decisions: [
      {
        chose: "two witnesses that can disagree",
        over: "a live recorder alone, or snapshots alone",
        why: "A live recorder has silent gaps whenever it is stopped. Snapshots know what changed but not who. The send-stream diff is the truth for what and the fanotify and eBPF trace is the truth for who, and a disagreement is reported as a gap rather than hidden.",
      },
      {
        chose: "parsing the btrfs send stream in its own crate",
        over: "btrfs subvolume find-new",
        why: "find-new misses every deletion. The stream parser sees creates, deletes, renames and content, and diffs are computed eagerly after each checkpoint so a later query costs milliseconds.",
      },
      {
        chose: "undo per cause as a 3-way merge",
        over: "rolling the whole subvolume back",
        why: "A rollback also reverts logs, VM images and every unrelated change since. Reverting one cause path by path leaves later work alone and refuses on conflict. Package causes go to dnf, which needs the old packages to still be downloadable.",
      },
      {
        chose: "three bisect tiers, cheapest first",
        over: "always rebooting",
        why: "A container probe takes under a second and a VM probe about fourteen; a reboot takes minutes and touches the boot loader. The tool uses the cheapest tier that reproduces the problem, and every replay says whether it was exact.",
      },
      {
        chose: "a tamper-evident ledger",
        over: "a tamper-proof one",
        why: "A root attacker can rewrite anything on the machine, including a hash chain. The chain makes rewriting visible, which is the honest claim; the threat model says so in those words.",
      },
    ],
    install: [
      {
        label: "install from copr",
        command:
          "sudo dnf copr enable khaledsaeed18/osreflog && sudo dnf install osreflog osreflog-app",
        note: "fedora 44, 45 or rawhide, root on btrfs",
      },
      {
        label: "start the daemon and the boot doctor",
        command:
          "sudo systemctl enable --now osreflogd.service osreflog-boot-doctor.service && systemctl --user enable --now osreflog-user.service",
      },
      {
        label: "check the setup, then ask what changed",
        command: "osreflog doctor && osreflog log",
        note: "reading needs no password; checkpoint, undo and bisect ask through polkit",
      },
    ],
    timeline: [
      {
        date: "2026-10-14",
        title: "Planning closed",
        body: "Scope, the two-witness design and the gates written down before code.",
      },
      {
        date: "2026-10-15",
        title: "Witnesses, causes, undo and bisect",
        body: "The state witness, the live witness with cause attribution, semantic diffs, the write gate, undo, and bisect in containers and VMs, one phase after another.",
      },
      {
        date: "2026-10-16",
        title: "v0.1.0 and the boot gate",
        body: "Metal bisect behind a boot gate passed in a nested VM, then a real Wi-Fi power-save regression found on the laptop in three probes. First release on COPR for Fedora 44.",
      },
      {
        date: "2026-10-17",
        title: "v0.2.0",
        body: "The GNOME app grows search, headers, toasts and coloured diffs; system call filters, a sandboxed user agent and an SELinux module; CI and a release workflow. A 48-hour soak begins.",
      },
      {
        date: "2026-10-20",
        title: "v0.3.0",
        body: "status reports the disk the kept snapshots hold as a range and doctor warns before they outgrow free space; retention is a config file. The live witness starts before the boot checkpoint. Flatpak's system installation is one cause instead of 41,000 unknown rows, templated units are attributed by name, and DHCP leases are noise. SELinux domains confine the summarizer and undo workers. A second soak that survives restarts begins.",
      },
    ],
    faq: [
      {
        q: "Does it need root?",
        a: "The daemon runs as root with a capability bounding set, system call filters, a memory cap and no network at all. Reading history needs no password for the person at the machine. Checkpoint, undo and bisect ask for the admin password through polkit every time.",
      },
      {
        q: "Which systems does it support?",
        a: "Fedora 44, 45 and rawhide on x86_64 with the root filesystem on a btrfs subvolume, which is the Workstation default. Immutable systems like Silverblue, and anything not on btrfs, are out of scope. It warns if Snapper or Timeshift manage the same root.",
      },
      {
        q: "Can undo make things worse?",
        a: "It is a dry run by default. An apply takes and verifies a checkpoint first, never overwrites a file that changed since, refuses on conflict, moves replaced files to an attic, and can itself be undone. The write gate ran the full undo matrix in a scratch root with 3,541 race attempts and no escape.",
      },
      {
        q: "What happens to my secrets?",
        a: "They are never stored. Shadow, Wi-Fi and VPN credentials and private keys are recorded as changed with a hash only, password-style keys and command-line secrets are redacted, and nothing leaves the machine.",
      },
      {
        q: "What is not validated yet?",
        a: "A week of everyday use in the app, the full 48-hour soak result, replay soundness in edge cases, and hardware other than one Intel laptop. The validation document lists each of these.",
      },
    ],
    related: ["drainscope", "urljail", "repo-scout"],
  },
  {
    slug: "drainscope",
    name: "drainscope",
    updatedAt: "2026-12-03",
    tagline:
      "See where your Linux laptop's battery goes, by app, terminal command and service.",
    summary:
      "drainscope measures energy from hardware counters and the battery, then estimates each app's share, including time in use and in the background. A GNOME Quick Settings extension, desktop app and CLI show local history, sleep loss, battery health, wakeups and network activity. Version 1.0.0 is the first stable release, backed by failure testing and a 48-hour soak test on the development laptop.",
    year: 2026,
    group: "systems",
    kind: "Energy monitor for Linux",
    object: "battery",
    stock: "teal",
    stack: [
      "Rust",
      "eBPF",
      "systemd",
      "D-Bus",
      "SQLite",
      "SELinux",
      "GNOME Shell",
      "GTK",
      "libadwaita",
      "TypeScript",
    ],
    repo: "drainscope",
    links: [
      { label: "Source", href: gh("drainscope") },
      {
        label: "Fedora COPR",
        href: "https://copr.fedorainfracloud.org/coprs/khaledsaeed18/drainscope/",
      },
      {
        label: "v1.0.1 release",
        href: `${gh("drainscope")}/releases/tag/v1.0.1`,
      },
      {
        label: "Architecture",
        href: `${gh("drainscope")}/blob/v1.0.1/docs/architecture.md`,
      },
      {
        label: "Measurements",
        href: `${gh("drainscope")}/blob/v1.0.1/docs/performance.md`,
      },
      {
        label: "Install and setup",
        href: `${gh("drainscope")}/blob/v1.0.1/docs/install.md`,
      },
      {
        label: "Attribution model",
        href: `${gh("drainscope")}/blob/v1.0.1/docs/attribution-model.md`,
      },
    ],
    status: "Stable, packaged for Fedora",
    featured: true,
    platform:
      "Fedora 44, 45 or rawhide with GNOME 50 or 51; Intel laptops validated",
    audience:
      "Linux laptop users who want the per-app battery view phones have had for years",
    plain:
      "A phone tells you which apps drained the battery. A Linux laptop only shows a percentage. drainscope measures the energy the hardware actually used and works out each app's share, including what it burned while you were not looking at it, then shows it in a tile in the top bar, a desktop app and the terminal. Everything stays on your machine, and nothing runs as root.",
    proof: [
      {
        value: "0.18%",
        label: "average daemon cpu",
        note: "of one cpu, 48-hour soak on the development laptop",
      },
      {
        value: "14.1 MB",
        label: "peak daemon memory",
        note: "same soak test; sampler and probe measured separately",
      },
      {
        value: "48 h",
        label: "soak test",
        note: "v0.1.7, the code shipped as 1.0; no service warnings",
      },
      {
        value: "0",
        label: "components running as root",
        note: "one capability on the sampler, three on the optional probe",
      },
      {
        value: "0.6 pt",
        label: "in-use share error",
        note: "against focused time, two equal loads; the criterion was five points",
      },
      {
        value: "9",
        label: "releases in 10 days",
        note: "v0.1.0 on 5 oct to v1.0.0 on 14 oct 2026, model v1 to v4",
      },
    ],
    decisions: [
      {
        chose: "proportional sharing above a learned idle floor",
        over: "a machine-learned power model",
        why: "Every share is derived from counters the kernel exposes and the shares always sum to the measured energy, which is property tested. The known cost is that light, bursty work is undercharged, and the model document says by how much.",
      },
      {
        chose: "recording the battery shortfall",
        over: "a conversion factor between RAPL and the battery",
        why: "Measured, the battery drew 0.77 to 0.90 times what the package counters said, and the ratio moved. Display and devices are reported as battery minus package rather than scaled into the apps.",
      },
      {
        chose: "a separate optional eBPF probe",
        over: "eBPF inside the daemon",
        why: "Wakeups and network bytes need three capabilities. Keeping them in their own service with its own user and an empty network namespace means the daemon and the sampler keep one or none, and the probe can be left uninstalled.",
      },
      {
        chose: "reporting the focused app id only",
        over: "window titles",
        why: "The in-use and background split needs to know which app has focus, not what you are reading. The extension sends the app id, the daemon accepts it only from the Shell's own process, and titles never leave the compositor.",
      },
      {
        chose: "coarsened, rate-limited counter readings",
        over: "raw RAPL to any caller",
        why: "Fine-grained energy counters are a known side channel for reading secrets. polkit limits reads to the active local session and the values are rounded and throttled, which is enough for attribution and not enough for an attack.",
      },
    ],
    install: [
      {
        label: "install from copr",
        command:
          "sudo dnf copr enable khaledsaeed18/drainscope && sudo dnf install drainscope drainscope-sampler drainscope-probe drainscope-app gnome-shell-extension-drainscope",
        note: "fedora 44, 45 or rawhide; gnome 50 or 51 for the tile",
      },
      {
        label: "start it and check what your hardware supports",
        command:
          "systemctl --user enable --now drainscope.service && drainscope doctor",
        note: "log out and in once for the extension",
      },
      {
        label: "see where the battery went since unplugging",
        command: "drainscope summary",
      },
    ],
    timeline: [
      {
        date: "2026-10-05",
        title: "v0.1.0",
        body: "Daemon, sampler, CLI, the GNOME extension and the app, with source, SRPM and Fedora 44 RPMs. COPR went live the next day.",
      },
      {
        date: "2026-10-10",
        title: "v0.1.3 and v0.1.4",
        body: "Model v3 with network interrupt threads, CSV and JSON export, the slower idle tick that cut self-cost from about 0.9% to 0.28%, then the in-use and background split per app.",
      },
      {
        date: "2026-10-12",
        title: "v0.1.6 and v0.1.7",
        body: "Model v4, stable lists, the once-a-minute 7-day view, and the failure checklist run end to end: measuring without writable history, clearer polkit messages.",
      },
      {
        date: "2026-10-14",
        title: "v1.0.0",
        body: "The 0.1.7 code declared stable after the 48-hour soak, with the performance, architecture and installation documents. Next: the extension listing review, model v5 for wake cost, and AMD and Intel xe GPU parts.",
      },
      {
        date: "2026-11-20",
        title: "v1.0.1",
        body: "A security update: SQLite 3.54.1 in the history database, and tokio and rustix updated for two RustSec advisories. D-Bus moves to zbus 6 with the same interfaces, and nothing changes in what drainscope measures or shows. The extension listing on extensions.gnome.org was approved two days earlier.",
      },
    ],
    faq: [
      {
        q: "Does any of it run as root?",
        a: "No. The daemon is a user service. The sampler runs as its own user with one capability to read counters, and the optional probe with three for eBPF, both in systemd sandboxes with SELinux modules enforcing.",
      },
      {
        q: "Which hardware does it support?",
        a: "Intel laptops with RAPL and i915 graphics are developed and validated. AMD Zen is expected to work from fixtures but untested on real hardware. Intel xe works without per-app GPU energy. Machines without RAPL, including virtual machines, fall back to battery readings split by CPU time. The doctor command says which applies.",
      },
      {
        q: "Is it private?",
        a: "No component opens a network socket. History lives in a SQLite file only your user can read, focus is reported by app id and never by window title, and counter readings are limited to the active local session, rate-limited and coarsened.",
      },
      {
        q: "What happens when a part fails?",
        a: "The daemon keeps measuring in memory when history is not writable, degrades the available readings without the sampler or probe, recovers when they return without a restart, and exits cleanly rather than touch a database from a newer version. Nine failure cases were run and documented.",
      },
      {
        q: "How accurate is the per-app split?",
        a: "The total is measured. The split is an estimate from CPU, GPU and network activity, and the model document states where it is weak: light bursty work is undercharged, and about half a percent of energy lands in processes that exited before the tick.",
      },
    ],
    related: ["osreflog", "urljail", "wakehold"],
    problem:
      "A battery percentage says how much charge is left, but not which app spent it or whether it was working in the background. Linux exposes energy and activity counters across the kernel and desktop, with different permissions and gaps in hardware support. I wanted to turn those readings into a useful account of where the battery went, without running a monitor as root.",
    approach: [
      {
        title: "Measure the total, explain each share",
        body: "RAPL counters and battery readings provide the measured energy. A user service combines cgroup v2 CPU time and GPU time from DRM fdinfo to estimate each consumer's share above a learned idle floor. Without RAPL, battery energy is shared by CPU time above a learned idle floor, and model v4 keeps attributing when RAPL drops out partway through a window. Network softirq and threaded interrupt work follow the apps' measured traffic, while Idle and Display & devices remain visible parts of the total.",
      },
      {
        title: "In use or in the background",
        body: "The GNOME extension reports the focused app's ID, never its window title. The daemon uses focused time to split each app's energy into in use, background and unknown, shown in app details, CLI reports and exports. Without focus data, the split stays unknown; terminal tabs and services are not classified. In a controlled test with two equal loads, in-use energy shares matched focused-time shares within 0.6 percentage points.",
      },
      {
        title: "Three ways into the same history",
        body: "GNOME 50 and 51 get a Quick Settings tile showing the top consumers since unplugging. The GTK and libadwaita app adds a stacked timeline, per-consumer detail and views for the last hour, 24 hours or 7 days. The CLI adds live power and reports filtered by period, consumer kind or power source. Lists stay stable as readings change, and the app follows daemon stops and restarts with clear status messages.",
      },
      {
        title: "Activity, sleep and battery wear",
        body: "The optional eBPF probe counts per-app CPU wakeups and network bytes, excluding loopback traffic. Sleep history records battery loss and reports wake reasons only when reliable. Daily battery-health records track capacity against design and charge cycles. Attribution pauses across suspend, and the since-unplugged session resets after charging while the machine was off.",
      },
      {
        title: "Least privilege and local history",
        body: "No component runs as root or opens a network socket. The sampler and optional probe run as dedicated users with one and three Linux capabilities respectively, confined by systemd sandboxes and SELinux where enabled. polkit restricts counter access to the active local session; readings are rate-limited and coarsened. Energy and focus history stay in the user's local SQLite database.",
      },
      {
        title: "Keep measuring when parts fail",
        body: "The daemon can start without writable history, using in-memory storage, and keeps measuring when the disk fills. Missing sampler or probe services degrade the available readings instead of stopping collection. It recovers from an unreadable database, stops safely on a newer schema, and handles counter resets after service restarts. A documented failure checklist covers denied permissions, missing services, full disks and desktop restarts; drainscope doctor explains what needs attention.",
      },
      {
        title: "A stable release with measured overhead",
        body: "Sampling slows to every 15 seconds when no view is watching and returns to 5 seconds while a view is open. Batched readings, faster history queries and a once-a-minute refresh for the 7-day view keep the cost down. Across a 48-hour soak of the code shipped as 1.0, the daemon averaged 0.179% of one CPU and peaked at 14.1 MB on the development laptop, with no service warnings, extension errors or SELinux denials. These are daemon figures, not the cost of all components combined.",
      },
      {
        title: "Reports you can take with you",
        body: "Summary, report, sleep, health, wakeups and network views export every row as CSV or JSON in joules, watts and Unix seconds. Reports include foreground, background and unknown energy plus focused time; JSON includes the period, measured coverage and model version. Unknown readings stay distinct from zero, including history recorded before focus tracking existed.",
      },
      {
        title: "Packaged, documented and upgradeable",
        body: "The first stable release ships signed COPR packages for Fedora 44, 45 and rawhide, with installation checked on Fedora 44 and 45. Updates arrive through dnf and restart the daemon. Release downloads also include Fedora 44 RPMs and the extension zip. Architecture, installation, troubleshooting and contribution guides accompany the release; the extension is also listed on extensions.gnome.org, and still needs the daemon from the packages.",
      },
      {
        title: "Make the limits visible",
        body: "Validation uses recorded trace replays and real measurements on an Intel i7-8550U laptop with i915 graphics. AMD Zen support is expected from fixtures but has not been tested on real hardware; its integrated-GPU energy is split by CPU time, and Intel xe GPU energy is not yet split per app. Light, bursty work remains undercharged by proportional sharing. The published model and validation explain these limits rather than presenting per-app estimates as direct measurements.",
      },
    ],
    highlights: [
      "First stable release, v1.0.0, published on October 14, 2026",
      "Foreground and background energy in app details, CLI reports and exports, with unknown time kept explicit",
      "Model v4 supports battery-only attribution alongside CPU, GPU and network activity accounting",
      "Per-app wakeups and traffic, suspend loss and daily battery-health history",
      "48-hour soak test with 0.18% average daemon CPU and 14.1 MB peak daemon memory on the development laptop",
      "Failure recovery checked across missing services, permission denials, full disks and restarts",
      "Signed Fedora 44, 45 and rawhide packages; GNOME 50 and 51 support",
      "Local history, no network access and no component running as root",
    ],
  },
  {
    slug: "freertos-riscv",
    name: "FreeRTOS on RISC-V",
    updatedAt: "2026-10-19",
    tagline:
      "FreeRTOS brought up on 64-bit RISC-V and booted on QEMU with no firmware, from the startup code and linker script up.",
    summary:
      "A bare-metal bring-up of the FreeRTOS kernel on QEMU's RV64 virt machine: startup in assembly, a linker script that lays out RAM from 0x80000000, the CLINT machine timer driving a 1 kHz tick through the stock RISC-V port, and two preemptive tasks that prove the scheduler. The whole image is 30 KB. Built for the CENG507 embedded systems course.",
    year: 2026,
    group: "systems",
    kind: "Embedded systems project",
    object: "chip",
    stock: "stone",
    stack: [
      "C",
      "RISC-V assembly",
      "FreeRTOS",
      "QEMU",
      "GNU toolchain",
      "Make",
    ],
    repo: "CENG507-Project",
    links: [{ label: "Source", href: gh("CENG507-Project") }],
    platform: "QEMU on Linux, macOS or Windows with a bare-metal RISC-V GCC",
    audience:
      "students meeting an RTOS for the first time, and anyone curious what runs before the kernel",
    plain:
      "A real-time operating system is the small program that lets a microcontroller juggle several timed jobs at once. This project starts one up on a simulated open-standard processor with no manufacturer firmware helping it: the first instruction that runs is ours, memory is laid out by hand, and a hardware timer ticks a thousand times a second so two jobs can take turns.",
    proof: [
      {
        value: "1 kHz",
        label: "scheduler tick",
        note: "clint machine timer at 10 mhz, 10,000 counts per tick",
      },
      {
        value: "30 KB",
        label: "whole image",
        note: "13,014 bytes of code; most of the rest is the 16 kb heap",
      },
      {
        value: "0",
        label: "lines of bios",
        note: "qemu starts with -bios none; _start is the first code to run",
      },
      {
        value: "303",
        label: "lines written for the bring-up",
        note: "startup, linker script, config, makefile, run script and the demo; the port is upstream",
      },
    ],
    problem:
      "A real-time OS hides the hardware from applications, but first someone has to tame the hardware: start the core with no firmware, lay out memory, take the timer interrupt and hand the kernel a context to switch. The goal was to do that by hand on an open instruction set.",
    approach: [
      {
        title: "Bare metal, from the reset vector",
        body: "An assembly startup file sets up a 4 KB boot stack, zeroes .bss, points mtvec at the FreeRTOS trap handler, enables machine interrupts and jumps to C with no BIOS at all. A linker script places code, data and a 64 KB interrupt stack in RAM from 0x80000000 on QEMU's virt machine.",
      },
      {
        title: "The timer drives the scheduler",
        body: "The CLINT machine timer, through mtime and mtimecmp, raises a 1 kHz tick: 10,000 counts at 10 MHz. Every trap, timer or ecall, enters the upstream RISC-V port's handler, which saves the context in assembly, lets the kernel pick a task, and returns with mret to whichever one it chose.",
      },
      {
        title: "Proven by tasks, checked in the disassembly",
        body: "Two tasks with 500 ms and 1000 ms periods interleave under preemption, using vTaskDelayUntil so they never drift, with stack overflow checking on. The build emits an ELF with symbols, a raw binary and a full disassembly listing, targeting rv64imac_zicsr with the lp64 ABI and the medany code model.",
      },
      {
        title: "Small-data sections, found the hard way",
        body: "RISC-V compilers put small globals in .sbss, which the first startup code did not zero. The linker script now folds the small-data sections into .rodata, .data and .bss so one loop clears everything, and the interrupt stack is aligned to 16 bytes because the port asserts it.",
      },
    ],
    highlights: [
      "Boots with no firmware on QEMU's virt machine",
      "Preemptive scheduling on a 1 kHz tick, stack overflow checks on",
      "RV64IMAC with Zicsr, medany code model, 30 KB image",
      "Setup documented for Linux, macOS and Windows, with GDB over QEMU",
      "Course project for CENG507, Embedded Systems",
    ],
    decisions: [
      {
        chose: "starting with -bios none",
        over: "booting through OpenSBI",
        why: "With no firmware, the ELF's first instruction runs in machine mode at the reset address, which is the point of the exercise. The cost is owning the stack, .bss and the trap vector yourself.",
      },
      {
        chose: "the upstream RISC-V port unmodified",
        over: "writing the context switch",
        why: "The port's trap handler and context save are the kernel's own, kept byte-identical for reference. The work of the project is everything around it: startup, memory map, configuration and the timer.",
      },
      {
        chose: "vTaskDelayUntil for both tasks",
        over: "vTaskDelay",
        why: "A delay from now drifts by the task's own run time every period. Delaying until the next absolute tick keeps the 500 ms and 1000 ms schedules exact, which makes the interleaving in the output predictable.",
      },
    ],
    install: [
      {
        label: "install qemu and a bare-metal toolchain on macos",
        command:
          "brew install qemu && brew tap riscv-software-src/riscv && brew install riscv-tools",
        note: "linux and windows setup in the readme; distro linux-targeting compilers will not link",
      },
      {
        label: "build and run",
        command: "make && ./run.sh",
        note: "quit qemu with ctrl+a then x",
      },
    ],
    timeline: [
      {
        date: "2026-01-08",
        title: "First commit",
        body: "Trap vector setup and machine-mode interrupt enable, the two tasks and the first README.",
      },
      {
        date: "2026-10-09",
        title: "Fixes and a full README",
        body: "Small-data sections zeroed at boot, the interrupt stack aligned, and diagrams of the boot, memory map, trap path and scheduling.",
      },
    ],
    faq: [
      {
        q: "Why does task 2 print twice as often, and first when both wake?",
        a: "Its period is 500 ms against 1000 ms, and its priority is higher, so on a tick where both are due it preempts.",
      },
      {
        q: "How does a context switch happen?",
        a: "Every trap enters the port's handler, which saves all registers to the current task's stack. A switch is a change of the current task pointer, and mret restores whichever task it points to.",
      },
      {
        q: "Which toolchain do I need?",
        a: "A bare-metal RISC-V GCC with newlib: the Homebrew riscv-tools or the xPack toolchain, passed as the PREFIX. Linux-targeting cross compilers from distribution packages fail at link time.",
      },
      {
        q: "Can I debug it?",
        a: "Yes. Start QEMU with -s -S, connect GDB on port 1234 and break on main, a task or the trap handler.",
      },
    ],
    related: ["eeng527-dsp", "mcce"],
  },
  {
    slug: "eeng527-dsp",
    name: "Delay and tone, by hand",
    tagline:
      "Finding an echo's delay by cross-correlation and removing one tone from a recording with a filter designed from first principles.",
    summary:
      "Two digital signal processing exercises in MATLAB and GNU Octave for the EENG527 course. Part A builds a decaying, noisy copy of a sine pulse and recovers its delay from the cross-correlation peak. Part B finds the dominant tone in a seven-second recording, designs a bandstop FIR filter with the window method and filters it out, writing the result back as audio.",
    year: 2026,
    updatedAt: "2026-10-19",
    group: "systems",
    kind: "Signal processing project",
    object: "wave",
    stock: "bone",
    stack: ["MATLAB", "GNU Octave", "FFT", "FIR filters"],
    repo: "EENG527-Project",
    links: [{ label: "Source", href: gh("EENG527-Project") }],
    platform:
      "GNU Octave 6 or later with the signal package, or MATLAB with two small edits",
    audience:
      "students meeting correlation and filter design, and anyone who wants the arithmetic behind a notch filter",
    plain:
      "Two small experiments in how computers handle signals. The first measures how late a noisy, fading echo of a beep arrives, by sliding the original over it until they line up. The second takes a recording with an annoying whistle in it, finds the whistle's pitch, and designs a filter that removes that one tone while leaving the rest of the sound alone.",
    proof: [
      {
        value: "0",
        label: "samples of delay error",
        note: "100 samples expected, 100 found, at 1 khz with noise on a decaying pulse",
      },
      {
        value: "1500.01 Hz",
        label: "tone detected",
        note: "fft peak of a 7 s recording; the stopband is 1470 to 1530 hz",
      },
      {
        value: "2,521",
        label: "filter taps",
        note: "hann window for a 40 db target, 70 hz transition bands at 44.1 khz",
      },
    ],
    problem:
      "A course on digital signal processing is full of formulas that only mean something once you have watched them work on a real signal. The assignment was to implement two of them without a toolbox doing the thinking: estimate a delay in noise, and remove a tone with a filter you sized yourself.",
    approach: [
      {
        title: "Delay from the correlation peak",
        body: "A truncated sine pulse is copied into a longer signal at a chosen delay, scaled by an exponential decay and buried in Gaussian noise. Cross-correlating the noisy copy with the original gives a peak at the lag where they line up, and dividing by the sample rate turns it into seconds. The script asks for every parameter so the noise and decay can be pushed until the peak is lost.",
      },
      {
        title: "Find the tone before removing it",
        body: "The recording is made mono and normalised, and a zero-padded FFT finds the strongest component between 50 Hz and 8 kHz. A test tone at that frequency can be added so the whistle is easy to hear before and after.",
      },
      {
        title: "Size the filter from the specification",
        body: "The window is chosen from the required stopband attenuation: rectangular to 21 dB, Hann to 44, Hamming above. The length comes from the narrower transition band, rounded to odd so the centre tap is an integer and the phase is linear. The ideal bandstop is a delta minus the difference of two ideal lowpass responses, then multiplied by the window.",
      },
      {
        title: "Check the result in both domains",
        body: "The filtered audio is written next to the input, and figures show the signal and its spectrum before and after, the ideal and windowed impulse responses and the magnitude response in dB. After filtering, the band around the tone sits about 22 dB below the strongest remaining component.",
      },
    ],
    highlights: [
      "Cross-correlation delay estimate exact to the sample on a decaying, noisy pulse",
      "Bandstop FIR designed by the window method from the attenuation spec",
      "Runs in GNU Octave with the signal package; MATLAB needs two edits",
      "Course project for EENG527, Digital Signal Processing",
    ],
    decisions: [
      {
        chose: "the window method",
        over: "an equiripple design",
        why: "The window method is the one the course teaches and every number in it can be derived by hand: the window from the attenuation, the length from the transition width. Equiripple designs are shorter but opaque.",
      },
      {
        chose: "an odd filter length",
        over: "the computed even length",
        why: "An odd length puts the centre tap on an integer sample, so the filter has exact linear phase and the delay it adds is a whole number of samples.",
      },
      {
        chose: "random noise on every run",
        over: "a fixed seed",
        why: "The point of part A is to see the peak survive noise. Each run draws fresh noise, so the plots change while the delay estimate should not.",
      },
    ],
    install: [
      {
        label: "install octave with the signal package",
        command:
          "brew install octave && octave --eval \"pkg load signal; disp('signal ok')\"",
        note: "fedora: dnf install octave octave-signal; ubuntu: apt install octave octave-signal",
      },
      {
        label: "estimate a delay",
        command: "cd PartA && octave --persist PartA.m",
        note: "asks for eight values; the readme lists the example inputs",
      },
      {
        label: "remove the tone",
        command: "cd PartB && octave --persist PartB.m",
        note: "writes audio_v1-filtered.wav next to the input",
      },
    ],
    timeline: [
      {
        date: "2026-01-10",
        title: "First commit",
        body: "Both parts, written in a day.",
      },
      {
        date: "2026-10-09",
        title: "README with the design rules",
        body: "Setup for three platforms, the window table, the length formula and the verified results.",
      },
    ],
    faq: [
      {
        q: "Why a Hann window?",
        a: "The specification asks for 40 dB of stopband attenuation. That falls between the 21 dB a rectangular window gives and the 44 dB Hann reaches, so Hann is the shortest window that meets it.",
      },
      {
        q: "Why 2,521 taps?",
        a: "The transition bands are 70 Hz wide at a 44.1 kHz sample rate. The Hann rule of eight pi over the transition width gives 2,520, plus one to make the length odd.",
      },
      {
        q: "Does it run in MATLAB?",
        a: "Yes, with the Signal Processing Toolbox and two edits the README lists: drop the package load line and replace one Octave-only function.",
      },
    ],
    related: ["freertos-riscv", "mcce"],
  },
  {
    slug: "yalla-learn",
    name: "Yalla Learn",
    updatedAt: "2026-10-30",
    tagline:
      "My final year project: an AI learning platform across web, mobile, desktop and API.",
    summary:
      "The senior project for my B.S. in Computer Engineering. A learning and productivity platform with AI chat over PDFs and images, mind maps, flashcards, study plans, quizzes and a voice assistant, plus a Pomodoro timer, kanban boards, a resume builder and a community with Q&A, a blog and a job board. Delivered across four repositories: a Next.js web app, an Express API, an Expo mobile app for the campus marketplace and an Electron notebook, then marked as no longer maintained and kept public as a record.",
    year: 2025,
    group: "web",
    kind: "Final year project",
    object: "bulb",
    stock: "stone",
    stack: [
      "Next.js",
      "React Native",
      "Expo",
      "Electron",
      "Express",
      "Prisma",
      "PostgreSQL",
      "AI SDK",
      "TypeScript",
    ],
    repo: "yalla-learn",
    links: [
      { label: "Web source", href: gh("yalla-learn") },
      { label: "Backend", href: gh("yalla-learn-backend") },
      { label: "Mobile app", href: gh("yalla-learn-app") },
      { label: "Desktop app", href: gh("yalla-learn-desktop") },
    ],
    status: "Not maintained, kept as a record",
    platform:
      "Web, iOS and Android through Expo, and Windows, macOS and Linux through Electron",
    audience:
      "students, and anyone reviewing what a four-client senior project looks like",
    plain:
      "Students juggle a dozen apps to study one subject. Yalla Learn put them in one place: upload a PDF and ask it questions, turn a topic into flashcards, a quiz, a mind map or a study plan, keep a focus timer and a task board, write a resume, and ask the community. It was built as my graduation project and is kept online as a record, not maintained.",
    repos: [
      {
        repo: "yalla-learn",
        role: "The web app, where the whole platform lives",
        body: "Next.js 15 and React 19 with Tailwind 4, Redux Toolkit for client state and React Query for the API. Every AI tool is here: chat over PDFs and images, mind maps, flashcards, quizzes, study plans, a concept explainer and AI web search through the AI SDK with Gemini and OpenAI, and a voice assistant through Vapi. Around it sit the Pomodoro timer, focus mode, kanban, expense tracker, resume builder, and the community's Q&A, blog and job board. 344 commits; the README opens with the notice that it is no longer maintained.",
        stack: [
          "Next.js 15",
          "React 19",
          "Tailwind CSS 4",
          "Redux Toolkit",
          "AI SDK",
          "Vapi",
        ],
      },
      {
        repo: "yalla-learn-backend",
        role: "The API every client talks to",
        body: "Express and TypeScript on PostgreSQL through Prisma, organised as one module per feature: auth, user, blog, Q&A, jobs, kanban, expense tracker, listings, services and contact. JWT access and refresh tokens with TOTP two-factor codes, Zod validation on every route, sanitised HTML, rate limiting, and email through Nodemailer with Google OAuth2. Every response shares one envelope of status, code, message and data. 140 commits.",
        stack: [
          "Express",
          "Prisma",
          "PostgreSQL",
          "Zod",
          "speakeasy",
          "Nodemailer",
        ],
      },
      {
        repo: "yalla-learn-app",
        role: "The mobile app, a campus marketplace",
        body: "Rather than squeeze the whole platform onto a phone, the Expo app took the slice that belongs there: students listing textbooks, electronics and study material, and offering or finding tutoring and other services, with search, filters and profiles against the same API. React Native 0.76 on Expo 52 with Expo Router, Gluestack UI and NativeWind, Redux Toolkit with persistence, and React Hook Form. 146 commits.",
        stack: [
          "React Native",
          "Expo 52",
          "Expo Router",
          "Gluestack UI",
          "NativeWind",
        ],
      },
      {
        repo: "yalla-learn-desktop",
        role: "The desktop notebook",
        body: "An Electron 31 app for markdown notes with a live preview, auto-save every three seconds and notes kept as plain files in a YallaLearn folder in the home directory, so nothing is locked in. The renderer runs sandboxed with context isolation and talks to the main process through a preload bridge; state is Jotai atoms. A 1.0.0 release shipped a Windows installer and a macOS disk image. 16 commits.",
        stack: ["Electron 31", "React 18", "Jotai", "electron-vite"],
      },
    ],
    proof: [
      {
        value: "4",
        label: "repositories",
        note: "web, api, mobile and desktop, listed below with live github facts",
      },
      {
        value: "9",
        label: "ai study tools",
        note: "pdf and image chat, mind maps, flashcards, study plans, quizzes, concept explainer, web search and a voice assistant",
      },
      {
        value: "646",
        label: "commits across the four repositories",
        note: "344 web, 140 api, 146 mobile and 16 desktop, counted on 30 oct 2026",
      },
    ],
    problem:
      "Students juggle a dozen tools to study one subject. The goal was one place that turns material into practice, on whatever device the student has in hand.",
    approach: [
      {
        title: "One API, three clients with different jobs",
        body: "An Express and Prisma API on PostgreSQL carries the accounts, with JWT sessions, two-factor codes and email through OAuth2. The web app is the full platform. The mobile app takes the part that belongs on a phone, the campus marketplace of listings and services. The desktop app is a notebook that keeps notes as plain markdown files. Each client is its own repository, listed below.",
      },
      {
        title: "AI where it helps",
        body: "Chat with PDFs and images, generate mind maps, flashcards, quizzes with scoring and explanations, concept explanations and study plans from any topic, with an AI web search and a voice assistant, built on the AI SDK with Gemini and OpenAI models behind it.",
      },
      {
        title: "The rest of a student's day",
        body: "A Pomodoro timer and focus mode, kanban boards with drag and drop, an expense tracker, a resume builder with templates, and a community with questions and answers, a blog and a job portal.",
      },
    ],
    highlights: [
      "Web, API, mobile and desktop in TypeScript, four repositories",
      "Nine AI-powered study tools and five productivity tools",
      "Delivered as my B.S. senior project, then marked not maintained with a notice that says so",
    ],
    decisions: [
      {
        chose: "one backend for four clients",
        over: "a backend per client",
        why: "Every feature shipped everywhere at once and the account model stayed consistent. The cost was that every client waited on the same API, which a senior project's timeline could absorb.",
      },
      {
        chose: "hosted AI models through one SDK",
        over: "self-hosted models",
        why: "A student project needs the tools to work on launch day. One SDK made swapping models a configuration change; the price is that the archived version needs API keys to run.",
      },
      {
        chose: "a plain notice at the top of the README",
        over: "quietly letting it rot, or hiding the repositories",
        why: "The web repository says in its first lines that it is not maintained and that some functions may be broken, while the code stays public and forkable. That is more useful to a reader than a project that looks alive and is not, and more honest than deleting the record.",
      },
    ],
    install: [
      {
        label: "run the web app",
        command:
          "git clone https://github.com/KhaledSaeed18/yalla-learn.git && cd yalla-learn && pnpm install && pnpm dev",
        note: "needs api keys in .env.local; see the readme for the list",
      },
    ],
    timeline: [
      {
        date: "2025-05",
        title: "Mobile and desktop apps",
        body: "The Expo app and the Electron app, with a 1.0.0 desktop release for Windows and macOS.",
      },
      {
        date: "2025-06",
        title: "Backend and web app delivered",
        body: "The senior project submitted for the B.S. in Computer Engineering, then the repositories marked as no longer maintained.",
      },
    ],
    faq: [
      {
        q: "Is it still running?",
        a: "No. It was a final year project and is no longer maintained. The code is public as a record, and some functions may be broken.",
      },
      {
        q: "Why does the mobile app look different from the web app?",
        a: "It covers a different slice. The web app is the whole platform; the mobile app is the campus marketplace, where students list study material and offer services, because that is what people reach for a phone to do. Both talk to the same API.",
      },
      {
        q: "Which AI models did it use?",
        a: "Google Gemini and OpenAI models through the AI SDK, with a voice assistant through Vapi. Running it today needs your own API keys.",
      },
    ],
    related: ["mcce", "patchgrid"],
  },
]

export const featuredProjects = projects.filter((p) => p.featured)

/** The order groups appear in on /work. */
export const groupOrder: ProjectGroup[] = [
  "platforms",
  "tools",
  "macos",
  "systems",
  "web",
]

/**
 * Every project in catalogue order (by group, then as listed above). Job
 * numbers on /work, case study numbers and previous/next all follow it.
 */
export const catalog = groupOrder.flatMap((g) =>
  projects.filter((p) => p.group === g)
)

/**
 * What the catalogue covers, from its groups: "platforms and backends,
 * developer tools, ... and web products". Used wherever the whole portfolio
 * is summed up, so a new group or project never leaves a summary stale.
 */
export const catalogPhrase = (() => {
  const parts = groupOrder
    .filter((g) => projects.some((p) => p.group === g))
    .map((g) => groups[g].phrase)
  return parts.length > 1
    ? `${parts.slice(0, -1).join(", ")} and ${parts.at(-1)}`
    : (parts[0] ?? "")
})()

/** The projects an organization holds, in catalogue order. */
export const projectsInOrg = (org: OrgLogin) =>
  catalog.filter((p) => p.org === org)

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug)
}

/**
 * Projects referenced from other content (a degree, a certification). An
 * unknown slug is a content bug, so it fails the build instead of rendering
 * a gap.
 */
export function projectsBySlug(slugs: readonly string[]) {
  return slugs.map((slug) => {
    const p = getProject(slug)
    if (!p) throw new Error(`Unknown project slug: ${slug}`)
    return p
  })
}

/** A project's kind mid-sentence: "Open source template" becomes "open source template", acronyms stay. */
export function kindPhrase(kind: string) {
  // only a plain capitalised first word: "SaaS", "AI", "macOS" stay as they are
  return /^[A-Z][a-z]*([\s-]|$)/.test(kind)
    ? kind[0].toLowerCase() + kind.slice(1)
    : kind
}

/** "a" or "an" before a kind, by sound: "an npm CLI", "a SaaS platform". */
export function withArticle(phrase: string) {
  // mass nouns take no article: "AI developer tooling by ..."
  if (/tooling$/.test(phrase)) return phrase
  return `${/^([aeiou]|npm|AI)/i.test(phrase) && !/^(SaaS|use)/.test(phrase) ? "an" : "a"} ${phrase}`
}
