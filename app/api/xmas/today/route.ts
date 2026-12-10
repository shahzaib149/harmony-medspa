import { NextResponse } from "next/server";
import { offerTitle } from "@/lib/xmas/offers.server";
import { xmasState } from "@/lib/xmas/calendar";
import { xmasNow } from "@/lib/xmas/state.server";

/** Today's 12 Days state for the holiday popup. Only the open day's title, never a future day. */
export const dynamic = "force-dynamic";

export function GET() {
  const state = xmasState(xmasNow());
  const title = state.phase === "open" && state.day ? offerTitle(state.day) : "";
  return NextResponse.json({ phase: state.phase, day: state.day, title }, { headers: { "Cache-Control": "public, s-maxage=60, stale-while-revalidate=60" } });
}
