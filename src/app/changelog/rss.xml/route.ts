import { releases } from "@/content/changelog";
import { site } from "@/content/site";

export const dynamic = "force-static";

const escape = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

function itemsOf(release: (typeof releases)[number]) {
  if (release.items?.length) return release.items;
  return (release.groups ?? []).flatMap((group) => group.items);
}

export function GET() {
  const items = releases
    .filter((release) => !release.unreleased && /^\d{4}-\d{2}-\d{2}$/.test(release.date))
    .map((release) => {
      const url = `${site.url}/changelog`;
      const description = [release.title, ...itemsOf(release)].join(" ");
      return `<item><title>${escape(`${release.version}: ${release.title}`)}</title><link>${url}</link><guid isPermaLink="false">${escape(`${site.url}/changelog#${release.version}`)}</guid><pubDate>${new Date(`${release.date}T00:00:00Z`).toUTCString()}</pubDate><description>${escape(description)}</description></item>`;
    })
    .join("");
  const xml = `<?xml version="1.0" encoding="UTF-8"?><rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom"><channel><title>FoxByte changelog</title><link>${site.url}/changelog</link><description>Every FoxByte release, in plain English.</description><language>en</language><atom:link href="${site.url}/changelog/rss.xml" rel="self" type="application/rss+xml"/>${items}</channel></rss>`;
  return new Response(xml, { headers: { "content-type": "application/rss+xml; charset=utf-8" } });
}
