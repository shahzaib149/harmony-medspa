import "server-only";
import { XMAS_DAYS, decDate, doorState, weekdayFor, type XmasState } from "./calendar";
import type { AreaPrice, CalendarView, OfferView } from "./types";

/*
 * The approved 12 Days of Christmas 2026 offers (Harmony final approval, Dec 8). Server-only:
 * buildCalendarView() hands the client nothing but today's offer and the titles of past days,
 * so a future day's title or price never reaches the HTML, the RSC payload or a JS chunk.
 * LHR and IPL are copied verbatim from REF/12-days-preview.html (verified to the cent).
 */

const LHR: AreaPrice[] = [["Abdomen",1020,816,765],["Back",2550,2040,1912.50],["Bikini",892.50,714,669.38],["Breast",510,408,382.50],["Buttocks",1020,816,765],["Cheeks",1020,816,765],["Chest",2500,2000,1875],["Chin",510,408,382.50],["Entire Arm with Hand",2040,1632,1530],["Entire Leg with Feet",2550,2040,1912.50],["Feet",510,408,382.50],["Fingers/Toes",1020,816,765],["Forearms",1530,1224,1147.50],["Hands",510,408,382.50],["Lip",510,408,382.50],["Lower Leg",1500,1200,1125],["Thighs",1500,1200,1125],["Underarms",750,600,562.50],["Upper Arm",1530,1224,1147.50]];
const IPL: AreaPrice[] = [["Full Face",1326,1127.10,1060.80],["Forearms",816,693.60,652.80],["Full Arms",1377,1170.45,1101.60],["Full Back",1530,1300.50,1224],["Full Chest",1173,997.05,938.40],["Full Legs",2040,1734,1632],["Hands",612,520.20,489.60],["Individual Spot",408,346.80,326.40],["Neck",816,693.60,652.80],["Partial Face",1020,867,816]];

/** Day 2 inventory switch: set a bundle to true to show "Sold out" and drop it from the form. */
const SOLD_OUT: Record<"A" | "B" | "C" | "D", boolean> = { A: false, B: false, C: false, D: false };

const WEEKEND_NOTICE = "We're closed this weekend. Our team will contact you Monday, Dec 21.";
const CHRISTMAS_NOTICE = "We're closed Christmas Day. Our team will contact you Monday, Dec 28.";
const CHRISTMAS_EVE_NOTICE = "We're open 9 AM–12 PM on Christmas Eve and closed Christmas Day. Requests sent after noon are answered Monday, Dec 28.";
const SUCCESS = "Request received! This isn't a booking yet. Our team will contact you during office hours.";

type OfferData = Omit<OfferView, "day" | "date" | "weekday" | "successMessage" | "finePrint">;

const OFFERS: Record<number, OfferData> = {
  1: { title: "RHA® Filler", subtitle: "One full syringe", treatmentInterest: "Dermal Fillers", kind: "fixed",
    options: [{ value: "RHA filler, one syringe", label: "RHA® Filler, one syringe", regular: 714, nonmember: 639, member: 614 }],
    notes: ["One syringe per guest.", "Provider approval and treatment eligibility required."] },
  2: { title: "Holiday Skincare Bundles", subtitle: "Choose 1 of 4", treatmentInterest: "Skincare Treatments", kind: "bundles",
    bundlePrice: { nonmember: 199, member: 175 },
    bundles: [
      { value: "A", label: "A · Clear & Protect", contents: "AlphaRet Clearing Serum, Cleansing Gel, UV Clear SPF", retail: 243.78, soldOut: SOLD_OUT.A },
      { value: "B", label: "B · Overnight Renewal", contents: "AlphaRet Intensive Overnight, Cleansing Gel, UV Clear SPF", retail: 243.78, soldOut: SOLD_OUT.B },
      { value: "C", label: "C · Hydrate & Brighten", contents: "C+ Brightening Eye Complex, HA Serum", retail: 233.58, soldOut: SOLD_OUT.C },
      { value: "D", label: "D · Eyes & Hydration", contents: "DEJ Eye Cream, HA Serum", retail: 238.68, soldOut: SOLD_OUT.D },
    ],
    notes: ["Same products for members and nonmembers.", "While supplies last, no substitutions."] },
  3: { title: "RF Microneedling, Face ×3", subtitle: "Plus a Revision post-procedure kit", treatmentInterest: "RF Microneedling", kind: "fixed",
    optionsHeading: "Face + Neck option",
    options: [
      { value: "Face x3 + kit", label: "RF Microneedling Face ×3 + kit", regular: 2305.20, nonmember: 1999, member: 1899 },
      { value: "Face + Neck x3 + kit", label: "Face + Neck ×3 + kit", regular: 2765.20, nonmember: 2459, member: 2359 },
    ],
    notes: ["Package $2,040 + kit retail $265.20.", "Complimentary kit while supplies last.", "Provider approval required."] },
  4: { title: "Glo2Facial™ Duo", subtitle: "Two treatments", treatmentInterest: "Glo2Facial", kind: "fixed",
    options: [{ value: "Glo2Facial Duo", label: "Glo2Facial™ Duo", regular: 408, nonmember: 329, member: 299 }],
    notes: ["Members also receive one complimentary Dermaplane enhancement ($25.50 value), nontransferable."] },
  5: { title: "Daxxify®, 50 units", subtitle: "50-unit package", treatmentInterest: "Injectables", kind: "fixed",
    options: [{ value: "Daxxify 50 units", label: "Daxxify®, 50-unit package", regular: 600, nonmember: 525, member: 475 }],
    notes: ["Actual dosing is provider-determined; you may need more or fewer units."] },
  6: { title: "Laser Hair Removal ×6", subtitle: "Six treatments, same area", treatmentInterest: "Laser Hair Removal", kind: "areas",
    areas: LHR, areaNote: "All packages include six treatments for the same area. Nonmembers save 20%, members save 25%.",
    notes: ["Choose your treatment area above."], closedNotice: WEEKEND_NOTICE },
  7: { title: "Hormone Optimization Exam", subtitle: "Initial exam, Dec 20 only", treatmentInterest: "Hormone Optimization", kind: "fixed",
    options: [{ value: "Hormone Optimization Initial Exam", label: "Hormone Optimization Initial Exam", regular: 0, nonmember: 150, member: 125 }],
    notes: ["Labs and any treatment are separate.", "Eligibility determined at consultation."], closedNotice: WEEKEND_NOTICE },
  8: { title: "IPL Photofacial ×3", subtitle: "Three treatments, same area, plus a gift", treatmentInterest: "IPL Photofacial", kind: "areas",
    areas: IPL, featureFirstArea: true, areaNote: "All packages include three treatments for the same area. Nonmembers save 15%, members save 20%.",
    notes: ["One Revision Brightening Facial Wash (travel size) per package, while supplies last and subject to provider suitability."] },
  9: { title: "Sculptra®, two vials", subtitle: "Collagen biostimulator", treatmentInterest: "Sculptra", kind: "fixed",
    options: [{ value: "Sculptra two vials", label: "Sculptra®, two vials", regular: 1632, nonmember: 1532, member: 1432 }],
    notes: ["Provider eligibility required."] },
  10: { title: "VIP Beauty Bank + Travel Skincare Gift", subtitle: "New VIP membership enrollment", treatmentInterest: "Memberships", kind: "vip",
    vipTiers: [{ label: "VIP Beauty Bank", monthly: 159 }, { label: "ELITE", monthly: 259 }, { label: "ULTIMATE", monthly: 349 }],
    gifts: [
      { brand: "Revision Skincare", items: ["CMT Post-Procedure Cream", "DermProtect Barrier Defense", "Brightening Facial Wash", "D.E.J. Daily Boosting Serum"] },
      { brand: "Skinbetter Science", items: ["Even Intensive Skin Tone Correcting Serum", "Alto Advanced Defense and Repair Serum"] },
    ],
    notes: ["New VIP Beauty Bank members choose one complimentary travel-size product when they join today.", "Regular membership dues apply.", "While supplies last, no substitutions."] },
  11: { title: "Signature Facial Trio", subtitle: "Three facials", treatmentInterest: "Facials", kind: "fixed",
    options: [{ value: "Signature Facial Trio", label: "Signature Facial Trio", regular: 290.70, nonmember: 249, member: 229 }],
    notes: ["Cannot replace a membership-included facial."], closedNotice: CHRISTMAS_EVE_NOTICE },
  12: { title: "Fractional CO2, Face ×3", subtitle: "Christmas Day grand finale", treatmentInterest: "Fractional CO2 Laser", kind: "fixed",
    optionsHeading: "Upgrade options (same savings)",
    options: [
      { value: "CO2 Face x3", label: "Fractional CO2 Face ×3", regular: 1836, nonmember: 1699, member: 1599 },
      { value: "CO2 Face + Neck x3", label: "CO2 Face + Neck ×3", regular: 2346, nonmember: 2209, member: 2109 },
      { value: "CO2 + RF Face x3", label: "CO2 + RF Face ×3", regular: 3468, nonmember: 3331, member: 3231 },
      { value: "CO2 + RF Face + Neck x3", label: "CO2 + RF Face + Neck ×3", regular: 3978, nonmember: 3841, member: 3741 },
    ],
    notes: ["Not a confirmed booking or purchase."], closedNotice: CHRISTMAS_NOTICE },
};

const finePrintFor = (day: number) =>
  `Request window: December ${decDate(day)} only, until 11:59 PM ET. This is a request, not a purchase; our team confirms price, availability and eligibility. Purchased promotional services and packages are valid for 365 days from purchase. Complimentary items while supplies last, subject to availability and provider suitability. Cannot be combined with other offers. Provider determines treatment eligibility.`;

function successFor(day: number) {
  if (day === 11) return `Request received! This isn't a booking yet. ${CHRISTMAS_EVE_NOTICE}`;
  if (day === 12) return `Request received! This isn't a booking yet. ${CHRISTMAS_NOTICE}`;
  if (day === 6 || day === 7) return `Request received! This isn't a booking yet. ${WEEKEND_NOTICE}`;
  return SUCCESS;
}

/** One day's full offer. Only ever call this for the day that is open now (or a valid preview day). */
export function offerForDay(day: number): OfferView {
  const data = OFFERS[day];
  if (!data) throw new Error(`No 12 Days offer for day ${day}`);
  return { ...data, day, date: decDate(day), weekday: weekdayFor(day), successMessage: successFor(day), finePrint: finePrintFor(day) };
}

/** Today's title only (popup and past-day doors). */
export const offerTitle = (day: number) => OFFERS[day]?.title ?? "";

/** Everything the page may show for `state`. Future days carry their number and date only. */
export function buildCalendarView(state: XmasState, preview = false): CalendarView {
  const doors = Array.from({ length: XMAS_DAYS }, (_, i) => {
    const day = i + 1;
    const door = { day, date: decDate(day), weekday: weekdayFor(day), state: doorState(day, state) };
    return door.state === "locked" ? door : { ...door, title: OFFERS[day].title };
  });
  return {
    phase: state.phase,
    openDay: state.day,
    doors,
    offer: state.phase === "open" && state.day ? offerForDay(state.day) : null,
    signupOpen: state.phase !== "ended",
    preview,
  };
}
