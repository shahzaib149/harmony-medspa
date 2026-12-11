export type PopupCta = { label: string; href: string; action: string };
export type PromotionPopupPhase = {
  /** Also the sessionStorage dismissal key suffix and the analytics item id. */
  id: string;
  /** Inclusive start / exclusive end (ISO with offset). The ?bf_phase override picks a phase by `bfPhase`. */
  startsAt: string;
  endsAt: string;
  bfPhase?: "pre" | "early" | "public";
  /** 12 Days of Christmas: the title comes from /api/xmas/today, so future days never ship in JS. */
  xmasLive?: boolean;
  /** Image slot from lib/data/blackFriday2026 (approved assets). Defaults to the provider photo. */
  image?: "provider" | "giftCard";
  eyebrow: string;
  title: string;
  body: string;
  primaryCta: PopupCta;
  secondaryCta: PopupCta;
  note?: string;
  theme: "noir";
};

/** 12 Days of Christmas 2026. Teaser until Dec 13, then "Day {n} is open" Dec 14–25, nothing from Dec 26. */
export const promotionPopupPhases: PromotionPopupPhase[] = [
  {
    id: "xmas-2026-teaser", startsAt: "2026-12-01T00:00:00-05:00", endsAt: "2026-12-14T00:00:00-05:00",
    eyebrow: "12 Days of Christmas", title: "Twelve holiday gifts, one a day",
    body: "A new Harmony Med Spa gift opens each day, December 14–25. Join the Christmas list for an email or text when each one opens.",
    primaryCta: { label: "See the calendar", href: "/christmas", action: "xmas_calendar" },
    secondaryCta: { label: "Get alerts", href: "/christmas#alerts", action: "xmas_alerts" },
    theme: "noir", image: "giftCard",
  },
  {
    id: "xmas-2026-day", startsAt: "2026-12-14T00:00:00-05:00", endsAt: "2026-12-26T00:00:00-05:00", xmasLive: true,
    eyebrow: "12 Days of Christmas", title: "Today’s gift is open",
    body: "Each gift can be requested on its day only, until 11:59 PM ET.",
    primaryCta: { label: "Open today’s gift", href: "/christmas", action: "xmas_calendar" },
    secondaryCta: { label: "Get alerts", href: "/christmas#alerts", action: "xmas_alerts" },
    theme: "noir", image: "giftCard",
  },
];

/** Paths where no promotion popup shows. Matched by whole segment, so "/landing" does not cover "/landing-v1". */
export const POPUP_EXCLUDED_PATHS = [
  "/landing", "/landing-v1", "/offer-test-fixture", "/unsubscribe", "/patient-forms", "/contact-us", "/gift-cards", "/glo2facials", "/lyra", "/christmas", "/daxxify",
];

export function popupExcluded(pathname: string): boolean {
  const path = pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname;
  return POPUP_EXCLUDED_PATHS.some((p) => path === p || path.startsWith(`${p}/`));
}
