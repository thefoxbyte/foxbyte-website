import Link from "next/link";
import type { Metadata } from "next";
import styles from "./not-found.module.css";

// Next.js already injects one robots noindex on a 404. These nulls drop the
// root layout's index rules and its homepage canonical, which this segment
// would otherwise inherit. Real pages still use the layout and their own canonicals.
export const metadata: Metadata = { title: "Page not found", robots: null, alternates: null };

export default function NotFound() {
  return (
    <section className={`sec ${styles.page}`}>
      <div className="wrap">
        <span className="eyebrow">404</span>
        <h1 className={styles.title}>This branch doesn’t exist.</h1>
        <p className="lede">The page you asked for isn’t here. Main is fine, though.</p>
        <Link href="/" className="btn primary">
          Back to main
        </Link>
      </div>
    </section>
  );
}
