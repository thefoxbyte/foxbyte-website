export type ReleaseGroup = { title: string; note?: string; items: string[] };

export type Release = { version: string; date: string; title: string; unreleased?: boolean; items?: string[]; groups?: ReleaseGroup[] };

export const releases: Release[] = [
  {
    version: "Latest",
    date: "December 2026",
    title: "Personal data, privacy law, sign-in and audit",
    unreleased: true,
    groups: [
      {
        title: "Personal data and masking",
        note: "Enterprise",
        items: [
          "Find where a branch holds personal data, in columns, JSON documents and free text. You review each finding from masked samples (fox pii).",
          "A report of where Aadhaar numbers are exposed, in tables and in the logs.",
          "Mask confirmed columns for the accounts you choose, and make branches that open only once their marked columns are masked (fox mask).",
          "Let one account see real values on one branch, with every read in the audit log when it is on.",
          "Embeddings, chunks and summaries are traced to the text they were built from, hidden wherever that text is masked, and erased with it.",
        ],
      },
      {
        title: "Help with the DPDP Act and the GDPR",
        note: "Enterprise; reading and exporting the DPDP inventory is free",
        items: [
          "An inventory of what personal data each table holds, why, on what legal basis and for how long, with the gaps marked (fox dpdp inventory).",
          "Erase one person’s data on main and on every branch, with evidence of what was done.",
          "Retention periods acted on, with a notice to your webhook 48 hours before that carries a message for the person.",
          "A breach register with each law’s deadlines: under the DPDP Act, the Board and the people told without delay and the Board’s report within 72 hours; under the GDPR, the authority within 72 hours. Warnings in the console, in fox check and to your webhook.",
          "Drafts of every notice a breach calls for under each law, filled from the register with the gaps marked. FoxByte sends none of them (fox privacy breach draft).",
          "The DPDP Rules’ Rule 6 security safeguards checked clause by clause, with what you declare recorded, as evidence for an auditor (fox dpdp evidence).",
          "For the EU and UK GDPR: the Article 30 record, access and portability exports, correction and restriction.",
        ],
      },
      {
        title: "A vault for sensitive values",
        note: "Enterprise",
        items: [
          "Keep Aadhaar numbers encrypted in a hardware security module, with reference keys in their place (fox vault). The built-in software token is for trying it out and does not meet UIDAI’s rules.",
          "Access granted per account, with an hourly limit and an expiry, and a log that never holds a value.",
          "Move existing numbers in by rehearsing on a branch first, then rotate keys while the vault keeps answering.",
        ],
      },
      {
        title: "Sign-in and access",
        items: [
          "Authenticator apps, passkeys and recovery codes in every edition. Admins must have one by default, and sensitive actions ask for a fresh code.",
          "Single sign-on over OpenID Connect, groups that give access, domains that must use it, and hourly checks of your LDAP or Active Directory for people who have left (Enterprise).",
          "An access review: who can reach what and who has gone quiet, approved or revoked line by line (Enterprise).",
          "On a new install, only admins and the accounts they grant can change main. Everyone else can read it. Existing installs stay as they are until an admin switches.",
          "A deleted account becomes a pseudonym in the security log, people can download or delete their own account through the API, and the security log can be given a retention period.",
        ],
      },
      {
        title: "Audit and hardening",
        items: [
          "An audit log of changes to the schema, to roles and to the tables you mark, and of who read them if you ask for it. It can be forwarded to your SIEM (fox audit-log).",
          "The Blackbox records what its event triggers miss: a catalog scan every five minutes, with who made the change marked unknown (fox blackbox scan).",
          "An agent’s data changes are recorded with their values as placeholders. The original text is kept apart, readable only by FoxByte itself, so an erasure can remove it.",
          "Anchors can be kept in their own Object Lock bucket, and fox-verify reads them from there (fox blackbox anchor-target).",
          "A report on how PostgreSQL and the install are set up, with the evidence and the fix for each check (fox hardening). Making the fixes for you is Enterprise.",
        ],
      },
      {
        title: "Agents and applications",
        items: [
          "Row limits for agents: at most 100 rows of a table per statement and 1,000 per hour, both adjustable (fox guardrail). An UPDATE or DELETE with no WHERE is still refused.",
          "Applications get their own identity and can say which of their users a change was for (fox app register).",
          "Row tracking: when each row of a tracked table was made and changed, by whom and for whom (fox track).",
        ],
      },
      {
        title: "Console and SQL",
        items: [
          "Sort, filter and edit rows, see each object’s CREATE script, and make tables, functions and triggers from a form.",
          "Query history for each person, never the results, with saved queries and suggestions as you type (fox history).",
          "Copy results as TSV, CSV, Markdown, JSON or INSERTs, and stream a full result to CSV, JSON or Excel (fox export).",
          "Query plans, VACUUM and ANALYZE, and a page of open sessions where you can cancel a query.",
          "The console brings its own fonts, so opening it contacts no other site.",
        ],
      },
      {
        title: "Backups, Realtime and running it",
        items: [
          "Backups to a newly set remote bucket are encrypted before they leave the machine.",
          "Realtime can stream only the columns you name, and refuses confirmed personal data unless you allow it.",
          "A warning wherever a branch hands on personal data that is not masked, and a limit on how many branches an account can own.",
          "On a Mac, one command installs FoxByte and sets up its virtual machine.",
          "Security and reliability fixes throughout, among them: a client can drop its own temporary tables, a branch in use is no longer suspended, and Realtime tells a client it cannot replay from its position instead of skipping ahead.",
        ],
      },
    ],
  },
  {
    version: "v2.2.1",
    date: "2026-10-15",
    title: "Switch editions in place",
    items: ["fox upgrade --edition enterprise or standard, with the licence shown and accepted first; data untouched.", "Install Enterprise from the console."],
  },
  {
    version: "v2.2",
    date: "2026-10-15",
    title: "High availability across machines",
    items: [
      "A standby on another machine, replicating over TLS, with automatic failover behind a witness and failover drills.",
      "Opt-in zero-data-loss mode with synchronous commit, and read-only sessions served by the standby.",
      "Realtime subscribers keep their place through a failover.",
      "Cross-site request refusal, browser security headers, and imports and pipelines that run as the requesting account.",
      "A warning when backups share the database’s disk.",
    ],
  },
  {
    version: "v2.1.1 – v2.1.2",
    date: "2026-10-10 – 2026-10-11",
    title: "Fixes",
    items: ["A fix for a console Realtime crash.", "Activate a licence from the console."],
  },
  {
    version: "v2.1",
    date: "2026-10-10",
    title: "Realtime for applications",
    items: [
      "fox realtime doctor and prepare make tables ready to stream, recorded in the Blackbox.",
      "A front door at /realtime/v1 with fox-realtime:// connection strings and stream-only keys.",
      "Transaction framing with ?transactions=1, and an activity meter (fox realtime activity).",
      "The TypeScript and Python SDKs can subscribe to the feed.",
    ],
  },
  {
    version: "v2.0.1",
    date: "2026-10-08",
    title: "Maintenance",
    items: ["Toolchain and release tooling updates."],
  },
  {
    version: "v2.0",
    date: "2026-10-07",
    title: "Enterprise, and the Realtime change feed",
    items: [
      "Signed licence files and evaluation licences.",
      "The Realtime row-level change feed, with a stream route and a console page.",
      "Writing signed anchors, writing policy rules, impact analysis, change requests, Blackbox export and pipelines move to Enterprise. Checking stays free.",
    ],
  },
  {
    version: "v1.0.1 – v1.0.4",
    date: "2026-10-03 – 2026-10-05",
    title: "Polish",
    items: ["Older installs can update again, and the installers can no longer hang on a download.", "The new FoxByte logo everywhere."],
  },
  {
    version: "v1.0",
    date: "2026-10-03",
    title: "Two editions from one tree",
    items: [
      "Standard and Enterprise, built from the same source.",
      "The SQL console becomes a workbench: multi-statement scripts, line numbers and error positions.",
      "Session tokens are hashed at rest.",
    ],
  },
  {
    version: "v0.5",
    date: "2026-09-29",
    title: "Change requests and a friendlier first run",
    items: [
      "A branch’s schema changes can be reviewed as a change request and applied to main (fox request).",
      "The first run seeds sample data, opens the console, and fox check diagnoses an install.",
      "The Blackbox shows changes live, and fox backup verify proves a restore works.",
      "An agent’s UPDATE or DELETE with no WHERE is refused. pgvector is bundled.",
    ],
  },
  {
    version: "v0.4",
    date: "2026-09-23",
    title: "Maintenance",
    items: ["Documentation and CI."],
  },
  {
    version: "v0.3",
    date: "2026-09-23",
    title: "Safe by default",
    items: [
      "Loopback listeners, a setup token and TLS that fails closed.",
      "Branches belong to their maker, and every database role has its own password.",
      "The Blackbox guards and records TRUNCATE and agents’ data changes; anchors are signed; a security log is added.",
      "A remote S3 backup target with Object Lock, and scheduled backups.",
      "Signed releases, build attestations and an SBOM.",
    ],
  },
  {
    version: "v0.2",
    date: "2026-09-21",
    title: "PostgreSQL 18",
    items: ["Fresh installs run PostgreSQL 18; installs made on 16 keep 16.", "fox backup export and restore, and fox pg upgrade to move between majors.", "A more resilient setup that finishes an interrupted install."],
  },
  {
    version: "v0.1",
    date: "2026-09-21",
    title: "The first FoxByte release",
    items: [
      "Instant copy-on-write branches with suspend and resume, behind one gateway on :6432.",
      "The Blackbox: a hash-chained record of schema changes, with checkpoints, anchors and branch-before.",
      "A policy gate, backups to object storage, point-in-time restore and a hot standby.",
      "Imports from Postgres, MySQL, MongoDB and files, the Agent Branch API, the MCP server and the web console.",
    ],
  },
];
