import { useSyncExternalStore } from "react";
import { readConsent, subscribeConsent, type Consent } from "@/lib/analytics";

export function useConsent() {
  return useSyncExternalStore<Consent | null>(subscribeConsent, readConsent, () => null);
}
