/**
 * January Wellness Specials 2027: the single source for every price, term and date of the two
 * exam offers (popup, homepage band, /january-specials, service pages, paid landing pages).
 * Client brief Dec 29, 2026. Never advertise a discount on medication. This file ships to the
 * homepage and the ad landing pages, so it names no prescription drug or drug class: the full
 * medication terms live only in app/january-specials/page.tsx.
 */

/** America/New_York. Start inclusive; end exclusive (= after Jan 31 2027 23:59 ET). */
export const JANUARY_WINDOW = {
  startsAt: "2027-01-04T00:00:00-05:00",
  endsAt: "2027-02-01T00:00:00-05:00",
} as const;

export function januaryOffersActive(now: number = Date.now()): boolean {
  return now >= Date.parse(JANUARY_WINDOW.startsAt) && now < Date.parse(JANUARY_WINDOW.endsAt);
}

export const JANUARY_PATH = "/january-specials";
export const JANUARY_DATES = "January 4–31";

export type JanuaryOfferId = "hormone" | "weightLoss";

export type JanuaryOffer = {
  id: JanuaryOfferId;
  /** Treatment Interest value saved on the lead. */
  interest: string;
  /** Saved as "Offer Code" so the Growth Dashboard can filter these leads. */
  offerCode: string;
  name: string;
  /** Published nonmember price. */
  price: string;
  memberPrice: string;
  regularPrice?: string;
  condition: string;
  /** When the injections and the IV coupon are given. */
  signUp: string;
};

export const januaryOffers: Record<JanuaryOfferId, JanuaryOffer> = {
  hormone: {
    id: "hormone",
    interest: "Hormone Optimization",
    offerCode: "JAN27-HRT",
    name: "Initial hormone (BHRT) exam",
    price: "$199",
    memberPrice: "$179",
    regularPrice: "$306",
    condition: "Labs and treatment are separate.",
    signUp: "When you sign up and pay your exam fee, you also receive:",
  },
  weightLoss: {
    id: "weightLoss",
    interest: "Medical Weight Loss",
    offerCode: "JAN27-WL",
    name: "Initial medical weight loss exam",
    price: "$49.99",
    memberPrice: "Free",
    condition: "With enrollment in at least one month of treatment at regular pricing.",
    signUp: "When you enroll, you also receive:",
  },
};

export const januaryExtras = [
  "Four complimentary vitamin injections, one per week: B-12, MICC, Bio-Boost, glutathione or vitamin D, as clinically appropriate",
  "A coupon for 50% off your first IV therapy session",
] as const;

export const JANUARY_ELIGIBILITY =
  "For new and established Harmony patients not currently enrolled in the program. All treatments are subject to provider evaluation and eligibility.";

export const JANUARY_MEMBER_NOTE =
  "The four injections and the IV coupon are the same for members and nonmembers.";
