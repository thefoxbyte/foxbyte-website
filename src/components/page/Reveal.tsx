"use client";

import type { ReactNode } from "react";
import * as m from "motion/react-m";

export function Reveal({ children, className, delay = 0, amount = 0.2 }: { children: ReactNode; className?: string; delay?: number; amount?: number }) {
  return (
    <m.div className={className} initial={{ y: 26 }} whileInView={{ y: 0 }} viewport={{ once: true, amount }} transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay }}>
      {children}
    </m.div>
  );
}
