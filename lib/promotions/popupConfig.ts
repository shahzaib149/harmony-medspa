import { JANUARY_PATH, JANUARY_WINDOW, januaryOffers } from "@/lib/data/januaryOffers2027";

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
  /** A site photo for the side panel; wins over `image`. */
  photo?: { src: string; alt: string };
  eyebrow: string;
  title: string;
  body: string;
  primaryCta: PopupCta;
  secondaryCta: PopupCta;
  note?: string;
  theme: "noir";
};

const { hormone, weightLoss } = januaryOffers;

/** 12 Days of Christmas 2026 through Dec 31, nothing Jan 1–3, then January Wellness Specials Jan 4–31, 2027. */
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
  {
    id: "xmas-2026-extended", startsAt: "2026-12-26T00:00:00-05:00", endsAt: "2027-01-01T00:00:00-05:00",
    eyebrow: "12 Days of Christmas", title: "All 12 holiday specials are open",
    body: "Missed one, or want another? Open any day and request one or several specials through December 31.",
    primaryCta: { label: "See all 12 specials", href: "/christmas", action: "xmas_calendar" },
    secondaryCta: { label: "Request a gift card", href: "/gift-cards", action: "gift_cards" },
    theme: "noir", image: "giftCard",
  },
  {
    id: "january-2027-wellness", startsAt: JANUARY_WINDOW.startsAt, endsAt: JANUARY_WINDOW.endsAt,
    eyebrow: "January 4–31", title: "January wellness specials",
    body: `Initial hormone exam ${hormone.price}, members ${hormone.memberPrice}. Initial weight loss exam ${weightLoss.price}, members free, with enrollment in at least one month of treatment at regular pricing. Sign up for either and receive four vitamin injections plus 50% off your first IV therapy session.`,
    primaryCta: { label: "See both specials", href: JANUARY_PATH, action: "january_specials" },
    secondaryCta: { label: "Request an exam", href: `${JANUARY_PATH}#request`, action: "january_request" },
    note: "Labs and treatment are separate. Subject to provider evaluation and eligibility.",
    theme: "noir", photo: { src: "/images/office/october-2026/iv-lounge-recliners.jpg", alt: "The IV lounge at Harmony Med Spa" },
  },
];

/** Paths where no promotion popup shows. Matched by whole segment, so "/landing" does not cover "/landing-v1". */
export const POPUP_EXCLUDED_PATHS = [
  "/landing", "/landing-v1", "/offer-test-fixture", "/unsubscribe", "/patient-forms", "/contact-us", "/gift-cards", "/glo2facials", "/lyra", "/nourish-move-glow", "/christmas", "/daxxify", JANUARY_PATH,
];

export function popupExcluded(pathname: string): boolean {
  const path = pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname;
  return POPUP_EXCLUDED_PATHS.some((p) => path === p || path.startsWith(`${p}/`));
}
