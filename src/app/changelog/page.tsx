import { PageHero } from "@/components/page/PageHero";
import { CtaBand } from "@/components/page/CtaBand";
import { Reveal } from "@/components/page/Reveal";
import { releases } from "@/content/changelog";
import { site } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";
import styles from "@/components/page/Prose.module.css";

const base = pageMetadata({
  title: "Changelog",
  description: "Every FoxByte release, from the first branch to multi-machine high availability, in plain English.",
  path: "/changelog",
});

export const metadata = { ...base, alternates: { ...base.alternates, types: { "application/rss+xml": "/changelog/rss.xml" } } };

export default function ChangelogPage() {
  return (
    <>
      <PageHero
        hero={{
          eyebrow: "Changelog",
          title: "What shipped, and when",
          lede: "User-visible changes in every release. Run fox update to get the latest; it checks the release signature before installing anything.",
          ctas: [
            { label: "All releases on GitHub", href: `${site.github}/releases`, primary: true },
            { label: "Watch releases", href: `${site.github}/releases.atom` },
            { label: "Changelog RSS", href: "/changelog/rss.xml" },
          ],
        }}
        trail={[{ label: "Changelog", href: "/changelog" }]}
      />
      <section className="sec" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <ol className={styles.timeline}>
            {releases.map((r) => (
              <li key={r.version} className={styles.release}>
                <div className={`${styles.version} ${r.unreleased ? styles.unreleased : ""}`}>
                  <b>{r.version}</b>
                  {r.date.match(/^\d/) ? <time dateTime={r.date.slice(0, 10)}>{r.date}</time> : <span>{r.date}</span>}
                </div>
                <Reveal className={styles.notes} amount={0.02}>
                  <h2>{r.title}</h2>
                  {r.items && (
                    <ul>
                      {r.items.map((i) => (
                        <li key={i}>{i}</li>
                      ))}
                    </ul>
                  )}
                  {r.groups?.map((g) => (
                    <div key={g.title} className={styles.group}>
                      <h3>{g.title}</h3>
                      {g.note && <p>{g.note}</p>}
                      <ul>
                        {g.items.map((i) => (
                          <li key={i}>{i}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <CtaBand title="Stay on the latest." lede="fox update installs the newest release, and never one whose signature fails." />
    </>
  );
}
