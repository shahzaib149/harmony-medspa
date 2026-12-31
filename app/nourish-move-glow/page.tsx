import Link from "next/link";
import Image, { type StaticImageData } from "next/image";
import type { Metadata } from "next";
import { CalendarDays, Check, MapPin, Phone } from "lucide-react";
import NourishRsvpForm from "@/components/events/NourishRsvpForm";
import LeafSpray from "@/components/events/LeafSpray";
import PoweredByCodeSquad from "@/components/layout/PoweredByCodeSquad";
import { TrackedCall } from "@/components/landing/november/client";
import { JsonLd } from "@/components/seo/JsonLd";
import { PHONE_DISPLAY, PHONE_TEL } from "@/lib/constants";
import { NMG_ENDS_AT, NMG_NAME, NMG_PACKAGES, NMG_PATH, NMG_STARTS_AT } from "@/lib/events/nourishMoveGlow";
import { displayFont } from "@/lib/fonts";
import { openGraphFor } from "@/lib/seo/metadata";
import ashley from "@/public/images/events/nourish-2027/ashley-mcintyre.jpg";
import elevatedPlateLogo from "@/public/images/events/nourish-2027/elevated-plate-logo.png";
import jessica from "@/public/images/events/nourish-2027/jessica-simone.jpg";
import storefront from "@/public/images/office/december-2026/harmony-storefront-arches.jpg";
import styles from "@/components/events/Nourish.module.css";

/*
 * RSVP page for Nourish, Move & Glow (Fri Jan 15, 2027). Colours follow the client's flyer: navy, green, white.
 * RSVPs post only to the event's own Make scenario. The popup and the gift card bar skip this path.
 */
export const metadata: Metadata = {
  title: "Nourish, Move & Glow | Free Event Jan 15",
  description:
    "Free evening at Harmony Med Spa in Sarasota with The Elevated Plate. Friday, January 15, 2027, 5–7 PM. Nutrition, hormone health and medical weight management. RSVP online.",
  alternates: { canonical: NMG_PATH },
  openGraph: openGraphFor(NMG_PATH, { title: "Nourish, Move & Glow at Harmony Med Spa, January 15" }),
};

const PHONE_HREF = `tel:+1${PHONE_TEL}`;
const MAP_URL = "https://www.google.com/maps/search/?api=1&query=Harmony+Med+Spa+2184+Gulf+Gate+Dr+Sarasota+FL+34231";

type Speaker = { name: string; credentials: string; practice: string; photo: StaticImageData; topic: string; text: string };
const SPEAKERS: Speaker[] = [
  {
    name: "Ashley McIntyre", credentials: "CNS, LDN", practice: "The Elevated Plate", photo: ashley,
    topic: "Eating for the body you have now",
    text: "How a nutrition plan is built around your health history, lab results and daily routine, including during perimenopause and after menopause.",
  },
  {
    name: "Jessica Simone", credentials: "MSN, AGNP-C", practice: "Harmony Med Spa", photo: jessica,
    topic: "When medical support makes sense",
    text: "Metabolic health, hormone optimization and individualized medical weight management, and when it helps to see a medical provider.",
  },
];

const eventSchema = {
  "@context": "https://schema.org",
  "@type": "Event",
  name: `${NMG_NAME} with Harmony Med Spa & The Elevated Plate`,
  startDate: NMG_STARTS_AT,
  endDate: NMG_ENDS_AT,
  eventStatus: "https://schema.org/EventScheduled",
  eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
  isAccessibleForFree: true,
  url: `https://www.harmonymedspafl.com${NMG_PATH}`,
  description: "A free evening on nutrition, hormone health and medical weight management.",
  location: {
    "@type": "Place", name: "Harmony Med Spa",
    address: { "@type": "PostalAddress", streetAddress: "2184 Gulf Gate Dr., Unit B", addressLocality: "Sarasota", addressRegion: "FL", postalCode: "34231", addressCountry: "US" },
  },
  organizer: { "@type": "Organization", name: "Harmony Med Spa", url: "https://www.harmonymedspafl.com" },
  performer: SPEAKERS.map((s) => ({ "@type": "Person", name: s.name })),
};

export default function NourishMoveGlowPage() {
  return (
    <div className={`${styles.root} ${displayFont.variable}`} data-landing-root>
      <JsonLd data={eventSchema} />
      <a className={styles.skip} href="#main">Skip to main content</a>
      <header className={styles.header}>
        <div className={styles.brands}>
          <Link href="/" className={styles.logo}><Image src="/images/logo-transparent.png" alt="Harmony Med Spa home" width={150} height={50} priority /></Link>
          <Image className={styles.partnerLogo} src={elevatedPlateLogo} alt="The Elevated Plate" sizes="72px" priority />
        </div>
        <TrackedCall href={PHONE_HREF} className={styles.headerCall} placement="header" ariaLabel={`Call ${PHONE_DISPLAY}`}><Phone size={16} aria-hidden="true" /> {PHONE_DISPLAY}</TrackedCall>
      </header>

      <main id="main">
        <section className={styles.hero} aria-labelledby="nmg-title">
          <LeafSpray className={styles.leafTop} />
          <LeafSpray className={styles.leafBottom} />
          <div className={styles.heroGrid}>
            <div className={styles.heroCopy}>
              <h1 id="nmg-title">Nourish, Move &amp; Glow</h1>
              <p className={styles.collab}>In collaboration with The Elevated Plate</p>
              <p className={styles.dateBand}><span>Friday, January 15, 2027</span><span>5–7 PM</span></p>
              <p className={styles.place}>Harmony Med Spa, Sarasota</p>
              <ul className={styles.hosts} aria-label="Your hosts">
                {SPEAKERS.map((s) => (
                  <li key={s.name}>
                    <Image src={s.photo} alt="" sizes="96px" priority />
                    <span><strong>{s.name}</strong>{s.practice}</span>
                  </li>
                ))}
              </ul>
              <p className={styles.lead}>Join Ashley McIntyre and Jessica Simone for a free evening on nutrition, hormone health, and when it helps to see a medical provider about your weight.</p>
              <a className={styles.jump} href="#rsvp">RSVP for January 15</a>
            </div>
            <div className={styles.formCard} id="rsvp"><NourishRsvpForm /></div>
          </div>
        </section>

        <section className={styles.speakers} aria-labelledby="speakers-title">
          <h2 id="speakers-title">Two specialists, one conversation about your health</h2>
          <div className={styles.speakerList}>
            {SPEAKERS.map((s) => (
              <article key={s.name} className={styles.speaker}>
                <div className={styles.portrait}>
                  <Image src={s.photo} alt={`${s.name}, ${s.credentials}`} fill placeholder="blur" sizes="(max-width: 620px) 128px, 230px" />
                </div>
                <div>
                  <h3>{s.topic}</h3>
                  <p>{s.text}</p>
                  <p className={styles.byline}><strong>{s.name}, {s.credentials}</strong><br />{s.practice}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className={styles.packages} aria-labelledby="packages-title">
          <div className={styles.packagesInner}>
            <h2 id="packages-title">Keep working with both providers after the event</h2>
            <p className={styles.packagesIntro}>Ashley and Jessica build your plan together, from the food on your plate to your medical care. You get personal guidance from both, and Thrive and Transform add bloodwork, so your plan for long-term wellness starts with your own health data.</p>
            <ul className={styles.packageList}>
              {NMG_PACKAGES.map((p) => (
                <li key={p.name}>
                  <div className={styles.packageHead}><h3>{p.name}</h3><p>{p.price}</p></div>
                  <ul>{p.details.map((d) => <li key={d}><Check size={18} aria-hidden="true" />{d}</li>)}</ul>
                </li>
              ))}
            </ul>
            <p className={styles.packagesNote}>The event itself is free, and you don’t need a package to attend. Questions about a package? Call <TrackedCall href={PHONE_HREF} placement="packages">{PHONE_DISPLAY}</TrackedCall>.</p>
          </div>
        </section>

        <section className={styles.visit} aria-labelledby="visit-title">
          <svg className={styles.wave} viewBox="0 0 1440 120" preserveAspectRatio="none" aria-hidden="true" focusable="false">
            <path d="M0 74C250 4 470 18 760 62s480 44 680-30V114H0Z" fill="#7fb547" />
            <path d="M0 88C250 18 470 30 760 74s480 40 680-26V114H0Z" fill="#3c7520" />
            <path d="M0 100C250 32 470 44 760 86s480 36 680-20v54H0Z" fill="#063a60" />
          </svg>
          <div className={styles.visitInner}>
            <div>
              <h2 id="visit-title">Where to find us</h2>
              <p className={styles.visitLine}><MapPin size={20} aria-hidden="true" /><span>2184 Gulf Gate Dr., Unit B<br />Sarasota, FL 34231<br /><a href={MAP_URL} target="_blank" rel="noopener noreferrer">Get directions</a></span></p>
              <p className={styles.visitLine}><CalendarDays size={20} aria-hidden="true" /><span>Friday, January 15, 5–7 PM</span></p>
              <p className={styles.visitLine}><Phone size={20} aria-hidden="true" /><span>Questions about the event?<br /><TrackedCall href={PHONE_HREF} placement="visit">{PHONE_DISPLAY}</TrackedCall></span></p>
              <a className={styles.visitCta} href="#rsvp">RSVP for January 15</a>
            </div>
            <figure><Image src={storefront} alt="Harmony Med Spa storefront in Gulf Gate, Sarasota" fill placeholder="blur" sizes="(max-width: 900px) 100vw, 560px" /></figure>
          </div>
        </section>
      </main>

      <footer className={styles.footer}>
        <p>This event is educational. Individual treatment decisions require a separate clinical evaluation. Treatments require provider approval, and eligibility is determined at consultation.</p>
        <p>© {new Date().getFullYear()} Harmony Med Spa. <Link href="/privacy-policy">Privacy Policy</Link></p>
        <PoweredByCodeSquad className="mt-3" />
      </footer>
    </div>
  );
}
