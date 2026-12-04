# FoxByte website

The marketing site for FoxByte, built with Next.js 16 (App Router), React 19, TypeScript, CSS Modules, Motion and Lenis.

## Run it

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Development server |
| `npm run build` | Production build, every page prerendered |
| `npm run start` | Serve the production build |
| `npm run lint` | ESLint |
| `npm run typecheck` | TypeScript, no emit |

## Environment

| Variable | Used for | Default |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Canonical URLs, sitemap, Open Graph, structured data | `http://localhost:3000` |
| `NEXT_PUBLIC_GA_MEASUREMENT_ID` | GA4 measurement ID, loaded only after a visitor accepts analytics cookies | `G-H04LTBMWKY` |
| `CONTACT_WEBHOOK_URL` | Where `/api/contact` forwards contact-form messages as JSON (Slack, Zapier, a CRM) | not set: the form says it is not connected and points to GitHub Discussions |

## Layout

```
src/app            routes, metadata, sitemap, robots, manifest, Open Graph image
src/components     layout, home sections, FoxBot, shared UI
src/content        every word on the site: home, product, pages, blog, changelog, legal
src/lib            hooks, theme, smooth scrolling
public/brand       logo files
public/shots       console screenshots
```

## When FoxByte releases

Features that are on the product's `main` but not in a release are labelled "next release". One setting controls those labels, in `src/content/release.ts`:

```ts
export const nextRelease = { version: "v2.3", date: "2026-12-20" };
```

Filling in the version and date:

- removes every "next release" label;
- switches each `byRelease(before, after)` text to its second version, so statements that stop being true change at the same moment;
- gives the top changelog entry its version and date.

Read the changelog entry against the published release notes before merging. When work for the following release starts:

1. Replace each `byRelease(before, after)` call with its second text.
2. Write the released version and date into its changelog entry and remove `unreleased`.
3. Set both fields back to `""` and add a new entry at the top.
