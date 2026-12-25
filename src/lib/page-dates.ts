import { lastCommitDate, lastCommitRange, latestDate } from "./last-modified";

type PageHistory = {
  paths?: string[];
  /** `git log -L` ranges, so one page inside a shared module keeps its own date. */
  lines?: string[];
  /** Used when git history is missing or too shallow to trust. UTC. */
  updated: string;
};

const productFile = "src/content/product.ts";
const protectFile = "src/content/protect.ts";
const productRoute = "src/app/product/[slug]/page.tsx";

function route(path: string): string {
  return path === "/" ? "src/app/page.tsx" : `src/app${path}/page.tsx`;
}

function symbol(file: string, name: string): string {
  return `:${name}:${file}`;
}

function slugSpan(file: string, slug: string, next?: string): string {
  const start = `/^    slug: "${slug}",/`;
  const end = next ? `/^    slug: "${next}",/` : file === protectFile ? "/^];/" : "/^  \\.\\.\\.protectPages,/";
  return `${start},${end}:${file}`;
}

function page(symbolName: string, path: string, updated: string): PageHistory {
  return { lines: [symbol("src/content/pages.ts", symbolName)], paths: [route(path)], updated };
}

function product(slug: string, next: string | undefined, updated: string): PageHistory {
  return { lines: [slugSpan(productFile, slug, next)], paths: [productRoute], updated };
}

function protect(slug: string, next: string | undefined, updated: string): PageHistory {
  return { lines: [slugSpan(protectFile, slug, next)], paths: [productRoute], updated };
}

// Dates are the last commit that changed that page's copy. Shared modules are
// tracked by export or slug, not by the whole file. Refresh `updated` when the
// build clone cannot see the new commit (Vercel keeps ten commits).
const pageHistory: Record<string, PageHistory> = {
  "/": { paths: ["src/app/page.tsx", "src/content/home.ts", "src/components/home"], updated: "2026-12-04T15:10:13.000Z" },
  "/product": { lines: [symbol(productFile, "productOverview")], paths: ["src/app/product/page.tsx"], updated: "2026-12-04T13:26:25.000Z" },
  "/ai-agents": page("aiAgentsPage", "/ai-agents", "2026-12-04T15:10:13.000Z"),
  "/pricing": page("pricingPage", "/pricing", "2026-12-06T14:57:45.000Z"),
  "/download": { paths: [route("/download")], updated: "2026-12-04T11:51:20.000Z" },
  "/use-cases": page("useCasesPage", "/use-cases", "2026-12-04T15:10:13.000Z"),
  "/security": page("securityPage", "/security", "2026-12-04T15:10:13.000Z"),
  "/regulated": page("regulatedPage", "/regulated", "2026-12-06T14:57:45.000Z"),
  "/docs/support": page("supportPage", "/docs/support", "2026-12-04T15:10:13.000Z"),
  "/privacy": page("dataPrivacyPage", "/privacy", "2026-12-04T15:10:13.000Z"),
  "/why-foxbyte": page("whyPage", "/why-foxbyte", "2026-12-04T15:10:13.000Z"),
  "/docs": page("docsPage", "/docs", "2026-12-04T15:10:13.000Z"),
  "/docs/quickstart": { paths: [route("/docs/quickstart")], updated: "2026-10-21T11:37:38.000Z" },
  "/blog": { paths: [route("/blog"), "src/content/blog.ts"], updated: "2026-12-04T15:10:13.000Z" },
  "/changelog": { paths: [route("/changelog"), "src/content/changelog.ts"], updated: "2026-12-06T14:57:45.000Z" },
  "/company": page("companyPage", "/company", "2026-12-04T15:10:13.000Z"),
  "/contact": { paths: [route("/contact"), "src/content/contact.ts", "src/components/page/ContactForm.tsx"], updated: "2026-12-04T15:10:13.000Z" },
  "/product/branching": product("branching", "blackbox", "2026-12-04T15:10:13.000Z"),
  "/product/blackbox": product("blackbox", "guardrails", "2026-12-04T15:10:13.000Z"),
  "/product/guardrails": product("guardrails", "realtime", "2026-12-04T15:10:13.000Z"),
  "/product/realtime": product("realtime", "time-travel", "2026-10-26T06:23:36.000Z"),
  "/product/time-travel": product("time-travel", "console", "2026-12-04T15:10:13.000Z"),
  "/product/console": product("console", undefined, "2026-12-04T15:10:13.000Z"),
  "/product/personal-data": protect("personal-data", "access", "2026-12-06T14:57:45.000Z"),
  "/product/access": protect("access", "audit", "2026-12-04T15:10:13.000Z"),
  "/product/audit": protect("audit", undefined, "2026-12-04T13:26:25.000Z"),
  "/postgres-audit-log": { lines: [symbol("src/content/guides.ts", "auditLogPage")], paths: [route("/postgres-audit-log")], updated: "2026-12-04T15:10:13.000Z" },
  "/postgres-branching": { lines: [symbol("src/content/guides.ts", "branchingGuidePage")], paths: [route("/postgres-branching")], updated: "2026-12-04T15:10:13.000Z" },
  "/blackbox-auditor": { lines: [symbol("src/content/guides.ts", "blackboxAuditorPage")], paths: [route("/blackbox-auditor")], updated: "2026-12-25T00:00:00.000Z" },
};

function recordedDate(path: string): Date | undefined {
  const iso = pageHistory[path]?.updated;
  if (!iso) return undefined;
  const date = new Date(iso);
  return Number.isNaN(date.getTime()) ? undefined : date;
}

export function gitPageDate(path: string, cwd = process.cwd()): Date | undefined {
  const history = pageHistory[path];
  if (!history) return undefined;
  return latestDate([
    history.paths ? lastCommitDate(history.paths, cwd) : undefined,
    ...(history.lines ?? []).map((range) => lastCommitRange(range, cwd)),
  ]);
}

export function pageLastModified(path: string, explicit?: Date, cwd = process.cwd()): Date | undefined {
  return latestDate([gitPageDate(path, cwd), recordedDate(path), explicit]);
}
