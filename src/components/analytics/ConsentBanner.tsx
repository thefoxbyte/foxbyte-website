"use client";

import Link from "next/link";
import { setConsent } from "@/lib/analytics";
import { useConsent } from "./useConsent";
import styles from "./ConsentBanner.module.css";

export function ConsentBanner() {
  const consent = useConsent();
  if (consent !== "unset") return null;
  return (
    <section className={styles.banner} aria-label="Analytics cookies">
      <p>
        May we count your visit? With your permission, Google Analytics sets a cookie so we can see which pages people read. <Link href="/legal/privacy">Website privacy</Link>
      </p>
      <div className={styles.actions}>
        <button type="button" className="btn sm ghost" onClick={() => setConsent("denied")}>
          Decline
        </button>
        <button type="button" className="btn sm ghost" onClick={() => setConsent("granted")}>
          Accept
        </button>
      </div>
    </section>
  );
}

export function CookieChoices({ className }: { className?: string }) {
  return (
    <button type="button" className={className} onClick={() => setConsent("unset")}>
      Cookie choices
    </button>
  );
}
