
export const site = {
  name: "FoxByte",
  url:
    process.env.NEXT_PUBLIC_SITE_URL ??
    (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000"),
  title: "FoxByte: self-hosted PostgreSQL 18 with branches",
  shortTitle: "FoxByte",
  description:
    "FoxByte is self-hosted PostgreSQL 18 with instant copy-on-write branches. Free open-source Standard edition (AGPL-3.0).",
  tagline: "Every schema change, on the record.",
  github: "https://github.com/thefoxbyte/foxbyte",
  x: "https://x.com/getfoxbyte",
  instagram: "https://www.instagram.com/getfoxbyte",
  contact: "/contact",
  install: "curl -fsSL https://get.thefoxbyte.com/install.sh | sh",
  installWindows: "irm https://get.thefoxbyte.com/install.ps1 | iex",
} as const;

export const productLinks = [
  { label: "Overview", href: "/product", line: "How FoxByte fits around Postgres", icon: "db" },
  { label: "Branching", href: "/product/branching", line: "A full copy in seconds", icon: "branch" },
  { label: "Blackbox", href: "/product/blackbox", line: "Every schema change, on record", icon: "box" },
  { label: "Realtime", href: "/product/realtime", line: "Every row, live, on your servers", icon: "pulse" },
  { label: "Guardrails", href: "/product/guardrails", line: "Mistakes stop before they land", icon: "shield" },
  { label: "Time travel & HA", href: "/product/time-travel", line: "Rewind, back up, fail over", icon: "rewind" },
  { label: "Web console", href: "/product/console", line: "The whole database in one tab", icon: "import" },
  { label: "Personal data", href: "/product/personal-data", line: "Find it and mask it", icon: "box" },
  { label: "Sign-in and access", href: "/product/access", line: "Passkeys, SSO and reviews", icon: "shield" },
  { label: "Audit and hardening", href: "/product/audit", line: "Who touched what", icon: "pulse" },
] as const;

export const navLinks = [
  { label: "AI agents", href: "/ai-agents" },
  { label: "Use cases", href: "/use-cases" },
  { label: "Pricing", href: "/pricing" },
  { label: "Security", href: "/security" },
  { label: "Docs", href: "/docs" },
  { label: "Blog", href: "/blog" },
] as const;

const repo = "https://github.com/thefoxbyte/foxbyte";

export const footerColumns = [
  {
    title: "Product",
    links: [
      { label: "Overview", href: "/product" },
      { label: "Branching", href: "/product/branching" },
      { label: "Blackbox", href: "/product/blackbox" },
      { label: "Realtime", href: "/product/realtime" },
      { label: "Guardrails", href: "/product/guardrails" },
      { label: "Time travel & HA", href: "/product/time-travel" },
      { label: "Web console", href: "/product/console" },
      { label: "Personal data", href: "/product/personal-data" },
      { label: "Sign-in and access", href: "/product/access" },
      { label: "Audit and hardening", href: "/product/audit" },
    ],
  },
  {
    title: "Solutions",
    links: [
      { label: "AI agents", href: "/ai-agents" },
      { label: "Use cases", href: "/use-cases" },
      { label: "Regulated teams", href: "/regulated" },
      { label: "Why FoxByte", href: "/why-foxbyte" },
      { label: "Pricing", href: "/pricing" },
      { label: "Security", href: "/security" },
    ],
  },
  {
    title: "Developers",
    links: [
      { label: "Download", href: "/download" },
      { label: "Docs", href: "/docs" },
      { label: "Support and versions", href: "/docs/support" },
      { label: "Changelog", href: "/changelog" },
      { label: "Changelog RSS", href: "/changelog/rss.xml" },
      { label: "Blog", href: "/blog" },
      { label: "Blog RSS", href: "/blog/rss.xml" },
      { label: "GitHub", href: repo },
      { label: "GitHub releases", href: `${repo}/releases` },
    ],
  },
  {
    title: "Learn",
    links: [
      { label: "Postgres audit log", href: "/postgres-audit-log" },
      { label: "Postgres branching", href: "/postgres-branching" },
      { label: "Blackbox auditor", href: "/blackbox-auditor" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "/company" },
      { label: "Contact", href: "/contact" },
      { label: "Data privacy", href: "/privacy" },
      { label: "Licences", href: "/legal/licence" },
      { label: "Website privacy", href: "/legal/privacy" },
    ],
  },
] as const;
