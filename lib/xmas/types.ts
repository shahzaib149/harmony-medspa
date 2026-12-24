/**
 * Client-safe shapes for the 12 Days calendar. These types carry no data: the page builds one
 * CalendarView on the server (lib/xmas/offers.server.ts) holding only what may be shown right now.
 */
import type { DoorState, XmasPhase } from "./calendar";

/** [area, regular, nonmember, member] */
export type AreaPrice = [string, number, number, number];

export type OfferOption = { value: string; label: string; regular: number; nonmember: number; member: number };

export type OfferView = {
  day: number;
  date: number;
  weekday: string;
  title: string;
  subtitle: string;
  treatmentInterest: string;
  kind: "fixed" | "areas" | "bundles" | "vip";
  /** fixed: the primary option first, then any alternatives (Day 3 Face + Neck, Day 12 upgrades). */
  options?: OfferOption[];
  optionsHeading?: string;
  /** areas (Day 6 LHR, Day 8 IPL): every area, the featured one first. */
  areas?: AreaPrice[];
  areaNote?: string;
  /** Day 8: areas beyond the featured one sit in an expandable list. */
  featureFirstArea?: boolean;
  bundles?: { value: string; label: string; contents: string; retail: number; soldOut: boolean }[];
  bundlePrice?: { nonmember: number; member: number };
  vipTiers?: { label: string; monthly: number }[];
  /** Day 10: the travel-size gifts, by brand. The guest picks one. */
  gifts?: { brand: string; items: string[] }[];
  notes: string[];
  closedNotice?: string;
  successMessage: string;
  finePrint: string;
};

export type DoorView = { day: number; date: number; weekday: string; state: DoorState; title?: string };

export type CalendarView = {
  phase: XmasPhase;
  openDay: number | null;
  doors: DoorView[];
  offer: OfferView | null;
  signupOpen: boolean;
  preview: boolean;
};
