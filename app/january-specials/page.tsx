import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { connection } from "next/server";
import SiteHeader from "@/components/layout/SiteHeader";
import SiteFooter from "@/components/layout/SiteFooter";
import WeightLossForm from "@/components/landing/WeightLossForm";
import { JanuaryOfferCard } from "@/components/promotions/JanuaryOffers";
import { noir } from "@/components/promotions/noir/NoirParts";
import { ONLINE_BOOKING_URL, PHONE_DISPLAY, PHONE_TEL } from "@/lib/constants";
import { JANUARY_DATES, JANUARY_PATH, januaryOffers, januaryOffersActive } from "@/lib/data/januaryOffers2027";
import { displayFont } from "@/lib/fonts";
import { openGraphFor } from "@/lib/seo/metadata";
import styles from "./page.module.css";

/** Full medication terms. Ads never link here; the homepage, popup and ad pages use the general wording. */
const WEIGHT_LOSS_CONDITION = "With enrollment in at least one month of GLP-1 treatment at regular pricing.";

/*
 * January Wellness Specials, January 4–31, 2027. The window is checked on the server on every
 * request, so no price is sent before January 4 or after January 31 (Eastern time).
 */
export async function generateMetadata(): Promise<Metadata> {
  await connection();
  const active = januaryOffersActive();
  return {
    title: "January Wellness Specials in Sarasota",
    description: active
      ? "January 4–31 at Harmony Med Spa in Sarasota: special pricing on initial hormone and medical weight loss exams, with four complimentary vitamin injections."
      : "Wellness care at Harmony Med Spa in Sarasota, Florida.",
    alternates: { canonical: JANUARY_PATH },
    openGraph: openGraphFor(JANUARY_PATH),
    robots: { index: active, follow: true },
  };
}

const { hormone, weightLoss } = januaryOffers;

const faqs = [
  { q: "Who can use these specials?", a: "New and established Harmony patients who are not currently enrolled in the program they are asking about. Your provider confirms eligibility at your exam." },
  { q: "When do I get the injections and the IV coupon?", a: "When you sign up. That means paying your exam fee, and for weight loss, starting at least one month of GLP-1 treatment. The injections are given one per week for four weeks." },
  { q: "Is GLP-1 medication discounted?", a: "No. GLP-1 treatment is at regular pricing for members and nonmembers. The special applies to the exam fee." },
  { q: "What is not included in the hormone exam price?", a: "Labs and treatment are separate. The team will go over those costs with you before you decide." },
];

export default async function JanuarySpecialsPage() {
  await connection();
  const active = januaryOffersActive();
  return (
    <main className={`${styles.page} ${displayFont.variable}`}>
      <SiteHeader className="site-header" />
      <header className={`${noir.noir} ${noir.grain} ${styles.hero}`} data-no-reveal>
        <div className={styles.heroInner}>
          <div className={styles.heroCopy}>
            <h1 className={`${noir.display} ${styles.title}`}>January <em className={noir.foil}>wellness specials</em></h1>
            <p className={noir.lead}>
              {active
                ? `Start the year with a provider visit. ${JANUARY_DATES}, our initial hormone and medical weight loss exams are at special pricing, and both come with four vitamin injections and 50% off your first IV therapy session.`
                : "These specials run January 4–31, 2027 and are not available today. Our team is happy to talk through your options."}
            </p>
            <div className={styles.actions}>
              {active
                ? <a className={noir.btnPrimary} href="#request">Request an offer</a>
                : <a className={noir.btnPrimary} href={ONLINE_BOOKING_URL} target="_blank" rel="noopener noreferrer">Book online</a>}
              <a className={noir.btnSecondary} href={`tel:+1${PHONE_TEL}`}>Call {PHONE_DISPLAY}</a>
            </div>
          </div>
          <div className={styles.heroPhoto}>
            <Image src="/images/office/october-2026/iv-lounge-recliners.jpg" alt="The IV lounge at Harmony Med Spa in Sarasota" fill priority sizes="(max-width: 900px) 100vw, 520px" />
          </div>
        </div>
      </header>

      {active ? (
        <>
          <section className={styles.offers} aria-label="January offers" data-no-reveal>
            <JanuaryOfferCard id="hormone" headingLevel="h2" ctaHref="#request" ctaLabel="Request the hormone exam" />
            <JanuaryOfferCard id="weightLoss" condition={WEIGHT_LOSS_CONDITION} headingLevel="h2" ctaHref="#request" ctaLabel="Request the weight loss exam" />
          </section>

          <section className={styles.lower}>
            <div className={styles.faq}>
              <h2>Good to know</h2>
              {faqs.map((item) => (
                <div key={item.q}>
                  <h3>{item.q}</h3>
                  <p>{item.a}</p>
                </div>
              ))}
              <p className={styles.links}>
                Read more about <Link href="/hormone-replacement-therapy">hormone therapy</Link>, <Link href="/medical-weight-loss">medical weight loss</Link> or <Link href="/membership">memberships</Link>.
              </p>
            </div>
            <div id="request" className={styles.form}>
              <WeightLossForm
                id="january-form"
                variant="soft"
                source="Specials Interest Form"
                treatmentInterest={hormone.interest}
                landingUrl={JANUARY_PATH}
                offerCodeByTreatment={{ [hormone.interest]: hormone.offerCode, [weightLoss.interest]: weightLoss.offerCode }}
                offerCode="JAN27"
                acceptInterestEvents
                ariaLabel="January specials request"
                kicker={`January specials, ${JANUARY_DATES}`}
                heading="Request your exam."
                subheading="Choose the exam you want and how to reach you. Our Sarasota team will call to schedule your visit."
                submitLabel="Send my request"
                treatmentOptions={[hormone.interest, weightLoss.interest, "Not sure — I’d like guidance"]}
              />
            </div>
          </section>
        </>
      ) : null}
      <SiteFooter />
    </main>
  );
}
