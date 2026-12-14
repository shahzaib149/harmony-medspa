import type { Metadata } from "next";
import Link from "next/link";
import SiteHeader from "@/components/layout/SiteHeader";
import SiteFooter from "@/components/layout/SiteFooter";
import XmasCalendar from "@/components/xmas/XmasCalendar";
import XmasSignupForm from "@/components/xmas/XmasSignupForm";
import { buildCalendarView } from "@/lib/xmas/offers.server";
import { resolveXmasState } from "@/lib/xmas/state.server";
import { xmasSans, xmasSerif } from "@/lib/xmas/fonts";
import { ONLINE_BOOKING_URL, PHONE_DISPLAY } from "@/lib/constants";
import { HOLIDAY_HOURS_LINE, holidayHoursActive } from "@/lib/data/holidayHours";
import { openGraphFor } from "@/lib/seo/metadata";
import styles from "@/components/xmas/Xmas.module.css";

/*
 * 12 Days of Christmas 2026 (Dec 14–25). The date gate runs on the server in Eastern time on
 * every request: before Dec 14 every drawer is locked and no price is sent; Dec 14–25 only
 * today's offer is sent; from Dec 26 the calendar shows that it has ended. Offer data lives in
 * lib/xmas/offers.server.ts. ?preview=<XMAS_PREVIEW_TOKEN>&day=<0–13> renders any day (noindex).
 */
export const dynamic = "force-dynamic";

type SearchParams = Promise<{ preview?: string | string[]; day?: string | string[] }>;

const TITLE = "12 Days of Christmas | Harmony Med Spa Sarasota";
const DESCRIPTION = "Unlock a new holiday gift from Harmony Med Spa each day, December 14–25. Join the Christmas list for email or text reveals.";

export async function generateMetadata({ searchParams }: { searchParams: SearchParams }): Promise<Metadata> {
  const params = await searchParams;
  const isPreviewUrl = params.preview !== undefined || params.day !== undefined;
  return {
    title: { absolute: TITLE },
    description: DESCRIPTION,
    alternates: { canonical: "/christmas" },
    openGraph: openGraphFor("/christmas", { title: TITLE }),
    ...(isPreviewUrl ? { robots: { index: false, follow: false } } : {}),
  };
}

function lede(phase: "teaser" | "open" | "ended") {
  if (phase === "teaser") return "A new holiday gift opens each day, December 14–25. The first drawer opens Monday, December 14 at 12:00 AM ET.";
  if (phase === "ended") return "Thank you for celebrating with us. The 12 Days of Christmas have ended.";
  return "Today’s gift is open until 11:59 PM ET. Earlier days stay visible as ended; future days stay locked.";
}

export default async function ChristmasPage({ searchParams }: { searchParams: SearchParams }) {
  const { state, preview } = resolveXmasState(await searchParams);
  const view = buildCalendarView(state, preview);
  const heading = state.phase === "teaser" ? "The 12 Days of Christmas start December 14"
    : state.phase === "ended" ? "The 12 Days have ended. Thank you!" : "Unlock Harmony’s 12 Days of Christmas";

  return (
    <main className={`${xmasSerif.variable} ${xmasSans.variable} ${styles.page}`}>
      <SiteHeader className="site-header" />
      <header className={styles.hero} data-no-reveal>
        <div className={styles.wrap}>
          {preview ? <p className={styles.previewTag}>Preview for review. Forms are switched off.</p> : null}
          <p className={styles.eyebrow}>Harmony Med Spa · Sarasota · December 14–25</p>
          <h1 className={styles.h1}>{heading}</h1>
          <p className={styles.lede}>{lede(state.phase)}</p>
          {state.phase === "ended" ? (
            <div className={styles.endedActions}>
              <Link className={styles.btn} href="/gift-cards">Request a gift card</Link>
              <a className={`${styles.btn} ${styles.btnGhost}`} href={ONLINE_BOOKING_URL} target="_blank" rel="noopener noreferrer">Book a consultation</a>
            </div>
          ) : null}
          {state.phase !== "ended" ? <XmasCalendar view={view} /> : null}
          {view.signupOpen ? <a className={styles.btn} href="#alerts">Get email or text alerts</a> : null}
        </div>
      </header>

      {view.signupOpen ? (
        <section className={styles.band} id="alerts" aria-labelledby="xmas-alerts">
          <div className={`${styles.wrap} ${styles.grid2}`}>
            <div>
              <h2 id="xmas-alerts" className={styles.h2}>Never miss a reveal</h2>
              <p>Each new gift opens at 12:00 AM Eastern and ends at 11:59 PM the same day. Choose email, text, or both. You can see every offer here without signing up.</p>
              <p className={styles.note}>Email and text are separate, optional choices. Neither box is checked for you.</p>
            </div>
            <XmasSignupForm preview={preview} />
          </div>
        </section>
      ) : null}

      <section className={`${styles.band} ${styles.gc}`} aria-labelledby="xmas-gc">
        <div className={styles.wrap}>
          <span className={styles.stamp}>December 1–31, 2026</span>
          <h2 id="xmas-gc" className={styles.h2}>Give a Harmony gift card, receive 10% bonus credit</h2>
          <p>Gift cards over $100 purchased December 1–31, 2026 receive complimentary bonus credit equal to 10% of the purchase amount.</p>
          <Link className={styles.btn} href="/gift-cards#request">Request a gift card</Link>
        </div>
      </section>

      <section className={styles.band} aria-labelledby="xmas-terms">
        <div className={styles.wrap}>
          <h2 id="xmas-terms" className={styles.h3}>Holiday offer terms</h2>
          <ul className={styles.terms}>
            <li>Each offer can be requested on its date only, 12:00 AM to 11:59 PM Eastern. Requests are not purchases; our team confirms price, availability and next steps.</li>
            <li>Holiday prices cannot be combined with other specials, membership discounts or promotional gift-card bonus credit. Purchased gift-card funds may be used as payment.</li>
            <li>Treatment eligibility, dosing and suitability are determined by a provider at consultation. Results vary and are not guaranteed.</li>
            <li>Purchased promotional services and packages are valid for 365 days from purchase. Complimentary products and gifts while supplies last, with no substitutions.</li>
            <li>Harmony Med Spa · 2184 Gulf Gate Dr., Unit B, Sarasota, FL 34231 · <a href="tel:+19419238990">{PHONE_DISPLAY}</a> · Mon–Fri 9–5{holidayHoursActive() ? ` · ${HOLIDAY_HOURS_LINE}` : null}</li>
          </ul>
        </div>
      </section>
      <SiteFooter />
    </main>
  );
}
