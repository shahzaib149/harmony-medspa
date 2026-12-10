import "server-only";
import { timingSafeEqual } from "node:crypto";
import { xmasState, xmasStateForPreviewDay, type XmasState } from "./calendar";

/**
 * The calendar's "now". XMAS_FAKE_NOW (an ISO time) is honoured only off Vercel, for local
 * screenshots and checks; on Vercel (VERCEL=1, every environment) the real clock always decides.
 */
export function xmasNow(): number {
  const fake = process.env.VERCEL ? "" : process.env.XMAS_FAKE_NOW?.trim();
  const parsed = fake ? Date.parse(fake) : NaN;
  return Number.isFinite(parsed) ? parsed : Date.now();
}

/** True when `token` matches the server env XMAS_PREVIEW_TOKEN. Compared on the server only. */
export function validPreviewToken(token: unknown): boolean {
  const expected = process.env.XMAS_PREVIEW_TOKEN?.trim();
  if (!expected || typeof token !== "string" || !token) return false;
  const a = Buffer.from(token);
  const b = Buffer.from(expected);
  return a.length === b.length && timingSafeEqual(a, b);
}

/** Today's state, or the requested day when a valid preview token is present. */
export function resolveXmasState(params: { preview?: string | string[]; day?: string | string[] }): { state: XmasState; preview: boolean } {
  const token = Array.isArray(params.preview) ? params.preview[0] : params.preview;
  if (token !== undefined && validPreviewToken(token)) {
    const raw = Array.isArray(params.day) ? params.day[0] : params.day;
    const day = Number.parseInt(raw ?? "", 10);
    return { state: Number.isFinite(day) ? xmasStateForPreviewDay(day) : xmasState(xmasNow()), preview: true };
  }
  return { state: xmasState(xmasNow()), preview: false };
}
