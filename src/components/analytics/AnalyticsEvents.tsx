"use client";

import { useEffect } from "react";
import { trackGithubClick, trackQuickstartStart } from "@/lib/analytics";

function isGithubHost(hostname: string) {
  return hostname === "github.com" || hostname.endsWith(".github.com");
}

function isQuickstartPath(pathname: string) {
  return pathname.replace(/\/$/, "") === "/docs/quickstart";
}

export function AnalyticsEvents() {
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const target = event.target;
      if (!(target instanceof Element)) return;
      const link = target.closest("a");
      if (!link?.href) return;
      try {
        const url = new URL(link.href, window.location.origin);
        if (isGithubHost(url.hostname)) trackGithubClick(url.href);
        if (url.origin === window.location.origin && isQuickstartPath(url.pathname)) trackQuickstartStart();
      } catch {}
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);

  return null;
}
