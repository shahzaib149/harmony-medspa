"use client";

import { useSyncExternalStore } from "react";

/** The "Christmas" header link shows Dec 1 – Dec 31, 2026 (ET), the last day of the 12 Days extension. */
export const CHRISTMAS_NAV_WINDOW = { startsAt: "2026-12-01T00:00:00-05:00", endsAt: "2027-01-01T00:00:00-05:00" } as const;

export function christmasNavActive(now = Date.now()): boolean {
  return now >= Date.parse(CHRISTMAS_NAV_WINDOW.startsAt) && now < Date.parse(CHRISTMAS_NAV_WINDOW.endsAt);
}

/** Re-checks once when the window closes, so an open tab drops the link at midnight ET on Jan 1. */
function subscribe(onChange: () => void) {
  const wait = Date.parse(CHRISTMAS_NAV_WINDOW.endsAt) - Date.now();
  if (wait <= 0 || wait > 2 ** 31 - 1) return () => {};
  const timer = window.setTimeout(onChange, wait + 1000);
  return () => window.clearTimeout(timer);
}

/** False in server HTML, then the browser clock decides: static pages built in December must not carry the link into January. */
export function useChristmasNavActive(): boolean {
  return useSyncExternalStore(subscribe, () => christmasNavActive(), () => false);
}
