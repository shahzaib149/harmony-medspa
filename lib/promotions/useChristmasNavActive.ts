"use client";

import { useSyncExternalStore } from "react";

/** The "Christmas" header link shows Dec 1 – Dec 25, 2026 (ET); the calendar ends after Christmas Day. */
export const CHRISTMAS_NAV_WINDOW = { startsAt: "2026-12-01T00:00:00-05:00", endsAt: "2026-12-26T00:00:00-05:00" } as const;

export function christmasNavActive(now = Date.now()): boolean {
  return now >= Date.parse(CHRISTMAS_NAV_WINDOW.startsAt) && now < Date.parse(CHRISTMAS_NAV_WINDOW.endsAt);
}

/** Re-checks once when the window closes, so an open tab drops the link at midnight ET on Dec 26. */
function subscribe(onChange: () => void) {
  const wait = Date.parse(CHRISTMAS_NAV_WINDOW.endsAt) - Date.now();
  if (wait <= 0 || wait > 2 ** 31 - 1) return () => {};
  const timer = window.setTimeout(onChange, wait + 1000);
  return () => window.clearTimeout(timer);
}

/** Server render uses the server clock; the browser clock decides after hydration. */
export function useChristmasNavActive(): boolean {
  return useSyncExternalStore(subscribe, () => christmasNavActive(), () => christmasNavActive());
}
