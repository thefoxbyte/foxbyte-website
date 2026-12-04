"use client";

import * as m from "motion/react-m";
import { useTick } from "@/lib/hooks";
import styles from "@/components/home/Features.module.css";

const columns = { gridTemplateColumns: "1fr 1.1fr 1.3fr" };

const readers = [
  { who: "admin", cells: ["Asha Nair", "asha@example.com", "2345 6789 0124"] },
  { who: "support, masked", cells: ["Meera Rao", "9f2c61e0b7…", "XXXX XXXX 0124"] },
];

export function MaskArt() {
  const t = useTick(2200, readers.length);
  return (
    <div className={styles.stack}>
      <div className={styles.row}>
        {readers.map((r, i) => (
          <span key={r.who} className={`${styles.chip} ${i === t ? styles.sel : ""}`}>
            {r.who}
          </span>
        ))}
      </div>
      <div className={`${styles.miniRow} ${styles.miniHead}`} style={columns}>
        <span>name</span>
        <span>email</span>
        <span>aadhaar</span>
      </div>
      <m.div key={t} className={styles.miniRow} style={columns} initial={{ backgroundColor: "rgba(238,108,77,.25)" }} animate={{ backgroundColor: "rgba(238,108,77,0)" }} transition={{ duration: 1.2 }}>
        {readers[t].cells.map((c) => (
          <span key={c} className={styles.ellipsis}>
            {c}
          </span>
        ))}
      </m.div>
      <span className={styles.note}>same table · same query · example data</span>
    </div>
  );
}

const factors = ["Password", "Passkey", "Signed in"];

export function SignInArt() {
  const t = useTick(1400, factors.length + 1);
  return (
    <div className={styles.stack}>
      {factors.map((f, i) => (
        <div key={f} className={`${styles.chip} ${styles.row} ${i === t ? styles.sel : ""}`}>
          <span className={i < t ? styles.plus : styles.note}>{i < t ? "✓" : "○"}</span>
          {f}
        </div>
      ))}
      <span className={styles.note}>sensitive actions ask for a fresh code</span>
    </div>
  );
}

const records = [
  { who: "priya@team.dev", what: "UPDATE customers" },
  { who: "agent-claude", what: "SELECT customers" },
  { who: "you@team.dev", what: "ALTER ROLE support" },
];

export function AuditLogArt() {
  const t = useTick(1600, records.length);
  return (
    <div className={styles.stack}>
      {records.map((r, i) => (
        <m.div key={r.what} className={styles.miniRow} style={{ gridTemplateColumns: "1fr 1.2fr" }} animate={{ backgroundColor: i === t ? "rgba(238,108,77,.16)" : "rgba(238,108,77,0)" }}>
          <span className={styles.ellipsis}>{r.who}</span>
          <span className={styles.ellipsis}>{r.what}</span>
        </m.div>
      ))}
      <span className={styles.note}>
        <span className={styles.plus}>✓</span> chain intact · no values kept
      </span>
    </div>
  );
}
