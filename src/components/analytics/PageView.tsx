"use client";

import { useEffect, useRef } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import { stopAnalytics, trackPage } from "@/lib/analytics";
import { useConsent } from "./useConsent";

export function PageView() {
  const consent = useConsent();
  const pathname = usePathname();
  const query = useSearchParams().toString();
  const pagePath = query ? `${pathname}?${query}` : pathname;
  const seen = useRef<string | null>(null);

  useEffect(() => {
    if (consent !== "granted") {
      seen.current = null;
      stopAnalytics();
      return;
    }
    if (seen.current === pagePath) return;
    seen.current = pagePath;
    trackPage(pagePath);
  }, [consent, pagePath]);

  return null;
}
