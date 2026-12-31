"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { X } from "lucide-react";
import { NMG_NAME, NMG_PATH, nmgFeatured } from "@/lib/events/nourishMoveGlow";
import styles from "./EventBar.module.css";

/** Paid landing pages and pages with their own mobile call bar keep the screen; the event page is where the bar points. */
const HIDDEN = ["/landing", "/landing-v1", "/daxxify", "/lyra", NMG_PATH, "/glo2facials", "/membership", "/christmas", "/offer-test-fixture", "/unsubscribe"];
const DISMISS_KEY = "harmony_nmg_bar_dismissed_2027_01";

const everyMinute = (onChange: () => void) => { const id = window.setInterval(onChange, 60_000); return () => window.clearInterval(id); };
const noSubscribe = () => () => {};
function storedDismissal() { try { return sessionStorage.getItem(DISMISS_KEY) === "1"; } catch { return false; } }

function hiddenOn(pathname: string) {
  const path = pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname;
  return HIDDEN.some((p) => path === p || path.startsWith(`${p}/`));
}

/** Site-wide event bar. Takes over from the gift card bonus bar on Jan 1 00:00 ET and ends with the event. No drug names: ads land on pages that show it. */
export default function EventBar() {
  const active = useSyncExternalStore(everyMinute, () => nmgFeatured(), () => false);
  const pathname = usePathname() ?? "";
  const storedDismissed = useSyncExternalStore(noSubscribe, storedDismissal, () => true);
  const [closed, setClosed] = useState(false);
  const bar = useRef<HTMLElement>(null);

  const visible = active && !storedDismissed && !closed && !hiddenOn(pathname);

  // Reserve room at the bottom of the page so the bar never covers the footer.
  useEffect(() => {
    if (!visible || !bar.current) return;
    const body = document.body;
    const previous = body.style.paddingBottom;
    const publish = () => { body.style.paddingBottom = `${bar.current?.offsetHeight ?? 0}px`; };
    publish();
    const observer = new ResizeObserver(publish);
    observer.observe(bar.current);
    return () => { observer.disconnect(); body.style.paddingBottom = previous; };
  }, [visible]);

  if (!visible) return null;
  const close = () => { try { sessionStorage.setItem(DISMISS_KEY, "1"); } catch { /* shows again next page */ } setClosed(true); };

  return (
    <aside ref={bar} className={styles.bar} aria-label={`${NMG_NAME} event`} data-no-reveal>
      <p className={styles.text}><strong>{NMG_NAME}</strong> Free wellness evening, <span>Friday, January 15, 5–7 PM</span></p>
      <Link href={NMG_PATH} className={styles.cta}>RSVP</Link>
      <button type="button" className={styles.close} onClick={close} aria-label="Hide the event message"><X size={18} aria-hidden="true" /></button>
    </aside>
  );
}
