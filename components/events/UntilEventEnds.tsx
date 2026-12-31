"use client";

import { useSyncExternalStore, type ReactNode } from "react";
import { NMG_ENDS_AT } from "@/lib/events/nourishMoveGlow";

const subscribe = (onChange: () => void) => { const id = window.setInterval(onChange, 60_000); return () => window.clearInterval(id); };
const hasEnded = () => Date.now() >= Date.parse(NMG_ENDS_AT);

/** For static pages: shows the event until it ends, by the visitor's clock. */
export default function UntilEventEnds({ children }: { children: ReactNode }) {
  return useSyncExternalStore(subscribe, hasEnded, () => false) ? null : children;
}
