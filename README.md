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
| `RESEND_API_KEY` | Sends contact-form messages through Resend to `CONTACT_TO` | not set: `/api/contact` tries `CONTACT_WEBHOOK_URL` |
| `CONTACT_TO` | Inbox that receives contact-form messages | `info@thefoxbyte.com` |
| `CONTACT_FROM` | From address for those messages | `FoxByte <hello@contact.thefoxbyte.com>` |
| `CONTACT_WEBHOOK_URL` | Used when `RESEND_API_KEY` is unset: forwards contact-form messages as JSON | not set, and no Resend key: the form says it is not connected and points to email |
| `TURNSTILE_SECRET_KEY` | Server check for the contact form | not set: the challenge is skipped |
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY` | Browser widget for that check | not set: the widget is hidden |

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

The top entry in `src/content/changelog.ts` holds the work that is on the product's `main` but not yet in a release. When the release is published, give that entry its version and date, remove `unreleased`, and check it against the release notes. The next work starts a new entry above it.
