"use client";

import { useSyncExternalStore } from "react";
import { GIFT_CARD_BONUS_WINDOW, giftCardBonusActive } from "@/lib/data/giftCardBonusDecember";

/** Re-checks once when the window closes, so an open tab hides the bonus at Dec 31 23:59 ET. */
function subscribe(onChange: () => void) {
  const wait = Date.parse(GIFT_CARD_BONUS_WINDOW.endsAt) - Date.now();
  if (wait <= 0 || wait > 2 ** 31 - 1) return () => {};
  const timer = window.setTimeout(onChange, wait + 1000);
  return () => window.clearTimeout(timer);
}

/** False in server HTML, then the browser clock decides: static pages built in December must not carry the bonus into January. */
export function useGiftCardBonusActive(): boolean {
  return useSyncExternalStore(subscribe, () => giftCardBonusActive(), () => false);
}
