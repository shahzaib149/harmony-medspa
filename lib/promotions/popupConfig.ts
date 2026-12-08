export type PopupCta = { label: string; href: string; action: string };
export type PromotionPopupPhase = {
  /** Also the sessionStorage dismissal key suffix and the analytics item id. */
  id: string;
  /** Inclusive start / exclusive end (ISO with offset). The ?bf_phase override picks a phase by `bfPhase`. */
  startsAt: string;
  endsAt: string;
  bfPhase: "pre" | "early" | "public";
  eyebrow: string;
  title: string;
  body: string;
  primaryCta: PopupCta;
  secondaryCta: PopupCta;
  note?: string;
  theme: "noir";
};

/** No promotion popup is scheduled. Black Friday 2026 (Nov 19–30) was removed in the December cleanup. */
export const promotionPopupPhases: PromotionPopupPhase[] = [];

/** Paths where no promotion popup shows. Matched by whole segment, so "/landing" does not cover "/landing-v1". */
export const POPUP_EXCLUDED_PATHS = [
  "/landing", "/landing-v1", "/offer-test-fixture", "/unsubscribe", "/patient-forms", "/contact-us", "/gift-cards", "/glo2facials", "/lyra",
];

export function popupExcluded(pathname: string): boolean {
  const path = pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname;
  return POPUP_EXCLUDED_PATHS.some((p) => path === p || path.startsWith(`${p}/`));
}
