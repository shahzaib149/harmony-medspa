"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { X } from "lucide-react";
import { useGiftCardBonusActive } from "@/lib/promotions/useGiftCardBonusActive";
import styles from "./GiftCardBonusBar.module.css";

/** Paid landing pages and pages with their own mobile call bar keep the screen; /gift-cards is where the bar points. */
const HIDDEN = ["/landing", "/landing-v1", "/daxxify", "/lyra", "/gift-cards", "/glo2facials", "/membership", "/christmas", "/offer-test-fixture", "/unsubscribe"];
const DISMISS_KEY = "harmony_gc_bar_dismissed_2026_12";

const noSubscribe = () => () => {};
function storedDismissal() { try { return sessionStorage.getItem(DISMISS_KEY) === "1"; } catch { return false; } }

function hiddenOn(pathname: string) {
  const path = pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname;
  return HIDDEN.some((p) => path === p || path.startsWith(`${p}/`));
}

/** Site-wide December 2026 gift card bonus bar (Dec 1–31 ET). Hidden from Jan 1 00:00 ET. */
export default function GiftCardBonusBar() {
  const active = useGiftCardBonusActive();
  const pathname = usePathname() ?? "";
  // Server render and hydration treat the bar as dismissed; the browser reads this session's choice.
  const storedDismissed = useSyncExternalStore(noSubscribe, storedDismissal, () => true);
  const [closed, setClosed] = useState(false);
  const dismissed = storedDismissed || closed;
  const bar = useRef<HTMLElement>(null);

  const visible = active && !dismissed && !hiddenOn(pathname);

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
    <aside ref={bar} className={styles.bar} aria-label="December gift card bonus" data-no-reveal>
      <p className={styles.text}>Give the gift of Harmony: gift cards over $100 come with 10% bonus credit through Dec 31.</p>
      <Link href="/gift-cards" className={styles.cta}>Request a gift card</Link>
      <button type="button" className={styles.close} onClick={close} aria-label="Hide the gift card message"><X size={18} aria-hidden="true" /></button>
    </aside>
  );
}
