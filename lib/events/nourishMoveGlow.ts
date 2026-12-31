/*
 * Nourish, Move & Glow (Fri Jan 15, 2027, 5–7 PM ET) at Harmony Med Spa with The Elevated Plate.
 * Facts come from the client's Dec 29 message and the client's own Eventbrite listing.
 */
export const NMG_PATH = "/nourish-move-glow";
export const NMG_NAME = "Nourish, Move & Glow";
export const NMG_SOURCE = "Nourish Move Glow RSVP Page";
export const NMG_OFFER_CODE = "NMG_2027_01_15";
export const NMG_UTM_CAMPAIGN = "nmg_2027_01_15";
export const NMG_CONSENT_VERSION = "nmg-2027-01-v1";
export const NMG_STARTS_AT = "2027-01-15T17:00:00-05:00";
/** RSVPs close when the event ends. */
export const NMG_ENDS_AT = "2027-01-15T19:00:00-05:00";
export const NMG_MAX_PARTY = 4;

/** The homepage features the event once the 12 Days of Christmas campaign ends (Jan 1, 12:00 AM ET). */
export const NMG_FEATURE_STARTS_AT = "2027-01-01T00:00:00-05:00";
export const nmgFeatured = (now: number = Date.now()) => now >= Date.parse(NMG_FEATURE_STARTS_AT) && now < Date.parse(NMG_ENDS_AT);

export type EventPackage = { name: string; price: string; details: string[] };

/**
 * Confirmed by the client in writing on Dec 31, 2026. No dollar savings in the copy (client request).
 * Transform names a prescription drug, so keep the packages off the homepage and off any page used for ads.
 */
export const NMG_PACKAGES: EventPackage[] = [
  {
    name: "Nourish", price: "$369",
    details: ["Initial nutrition consultation with Ashley", "Initial medical weight loss exam with Jessica", "Personalized plan"],
  },
  {
    name: "Thrive", price: "$1,199",
    details: ["Everything in Nourish", "Four additional nutrition sessions", "Metabolic bloodwork and lab review"],
  },
  {
    name: "Transform", price: "$1,499",
    details: ["Everything in Thrive", "Four weeks of semaglutide, subject to medical eligibility and provider approval"],
  },
];

export const NMG_GOOGLE_CALENDAR_URL =
  "https://calendar.google.com/calendar/render?" +
  new URLSearchParams({
    action: "TEMPLATE",
    text: "Nourish, Move & Glow at Harmony Med Spa",
    dates: "20270115T170000/20270115T190000",
    ctz: "America/New_York",
    location: "Harmony Med Spa, 2184 Gulf Gate Dr., Unit B, Sarasota, FL 34231",
    details: "An evening on nutrition, hormone health and medical weight management with Ashley McIntyre and Jessica Simone. Questions? (941) 923-8990",
  }).toString();
