/**
 * 12 Days of Christmas 2026: the date gate. Pure and dependency-free, so the server page,
 * the popup route and the unit tests (scripts/test-xmas.mjs) share one definition.
 *
 * Every boundary is midnight Eastern. December has no DST change, so ET is a fixed -05:00.
 * Day n (1–12) opens Dec (13 + n) 00:00 ET and closes 23:59:59 ET the same day.
 */

const ET_OFFSET = "-05:00";
const DAY_MS = 24 * 60 * 60 * 1000;

export const XMAS_DAYS = 12;
/** Day 1 opens Mon Dec 14, 2026, 12:00 AM ET. */
export const XMAS_FIRST_OPEN = Date.parse(`2026-12-14T00:00:00${ET_OFFSET}`);
/** Dec 26, 2026, 12:00 AM ET: the calendar has ended. */
export const XMAS_END = Date.parse(`2026-12-26T00:00:00${ET_OFFSET}`);

export type XmasPhase = "teaser" | "open" | "ended";
/** `day` is the open day (1–12) during the "open" phase, otherwise null. */
export type XmasState = { phase: XmasPhase; day: number | null };

export function xmasState(now: number): XmasState {
  if (now < XMAS_FIRST_OPEN) return { phase: "teaser", day: null };
  if (now >= XMAS_END) return { phase: "ended", day: null };
  return { phase: "open", day: Math.floor((now - XMAS_FIRST_OPEN) / DAY_MS) + 1 };
}

/** Preview mode: day 0 = teaser, 1–12 = that day open, 13 or more = ended. */
export function xmasStateForPreviewDay(day: number): XmasState {
  if (day <= 0) return { phase: "teaser", day: null };
  if (day > XMAS_DAYS) return { phase: "ended", day: null };
  return { phase: "open", day };
}

/** Day n's date in December (Day 1 = 14). */
export const decDate = (day: number) => 13 + day;

const WEEKDAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
/** Dec 14, 2026 is a Monday. */
export const weekdayFor = (day: number) => WEEKDAYS[(day - 1) % 7];

export type DoorState = "past" | "today" | "locked";
export function doorState(day: number, state: XmasState): DoorState {
  if (state.phase === "ended") return "past";
  if (state.phase === "teaser" || state.day === null) return "locked";
  if (day < state.day) return "past";
  return day === state.day ? "today" : "locked";
}
