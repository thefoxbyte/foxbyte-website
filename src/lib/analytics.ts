const configured = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;

export const GA_MEASUREMENT_ID = configured && /^G-[A-Z0-9]+$/.test(configured) ? configured : "G-H04LTBMWKY";

export type Consent = "granted" | "denied" | "unset";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

const storageKey = "fox-analytics";
const listeners = new Set<() => void>();
let remembered: Consent = "unset";

export function readConsent(): Consent {
  try {
    const stored = localStorage.getItem(storageKey);
    return stored === "granted" || stored === "denied" ? stored : "unset";
  } catch {
    return remembered;
  }
}

export function setConsent(choice: Consent) {
  remembered = choice;
  try {
    if (choice === "unset") localStorage.removeItem(storageKey);
    else localStorage.setItem(storageKey, choice);
  } catch {}
  listeners.forEach((notify) => notify());
}

export function subscribeConsent(notify: () => void) {
  listeners.add(notify);
  window.addEventListener("storage", notify);
  return () => {
    listeners.delete(notify);
    window.removeEventListener("storage", notify);
  };
}

function allowCollection(allowed: boolean) {
  Object.assign(window, { [`ga-disable-${GA_MEASUREMENT_ID}`]: !allowed });
}

function start() {
  const init = document.createElement("script");
  init.textContent = "window.dataLayer=window.dataLayer||[];window.gtag=function(){dataLayer.push(arguments)};gtag('js',new Date());";
  const tag = document.createElement("script");
  tag.async = true;
  tag.src = `https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`;
  document.head.append(init, tag);
}

export function trackPage(path: string) {
  allowCollection(true);
  if (!window.gtag) start();
  window.gtag?.("config", GA_MEASUREMENT_ID, { page_path: path, page_title: document.title });
}

export function trackEvent(name: string, params?: Record<string, unknown>) {
  if (typeof window === "undefined") return;
  if (readConsent() !== "granted") return;
  try {
    allowCollection(true);
    if (!window.gtag) start();
    window.gtag?.("event", name, params);
  } catch {}
}

export function trackInstallCommandCopy(source: string) {
  trackEvent("install_command_copy", { source });
}

export function trackGithubClick(url: string) {
  trackEvent("github_click", { link_url: url, outbound: true });
}

export function trackGenerateLead(topic: string) {
  trackEvent("generate_lead", { topic });
}

let lastQuickstartAt = 0;

export function trackQuickstartStart() {
  if (readConsent() !== "granted") return;
  const now = Date.now();
  if (now - lastQuickstartAt < 2500) return;
  lastQuickstartAt = now;
  trackEvent("quickstart_start");
}

export function stopAnalytics() {
  allowCollection(false);
  const parts = location.hostname.split(".");
  const domains = ["", ...parts.map((_, i) => `; domain=.${parts.slice(i).join(".")}`)];
  for (const cookie of document.cookie.split("; ")) {
    const name = cookie.split("=")[0];
    if (!name.startsWith("_ga")) continue;
    for (const domain of domains) document.cookie = `${name}=; path=/; max-age=0${domain}`;
  }
}
