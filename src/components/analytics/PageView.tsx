"use client";

import { useEffect, useRef } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import { GA_MEASUREMENT_ID } from "@/lib/analytics";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

export function PageView() {
  const pathname = usePathname();
  const query = useSearchParams().toString();
  const pagePath = query ? `${pathname}?${query}` : pathname;
  const seen = useRef<string | null>(null);

  useEffect(() => {
    // The inline gtag config already reports the first view. App Router
    // navigations do not change the document, so report those here.
    if (seen.current === null) {
      seen.current = pagePath;
      return;
    }
    if (seen.current === pagePath) return;
    seen.current = pagePath;
    window.gtag?.("config", GA_MEASUREMENT_ID, { page_path: pagePath, page_title: document.title });
  }, [pagePath]);

  return null;
}
