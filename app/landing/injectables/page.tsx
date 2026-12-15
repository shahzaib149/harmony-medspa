import type { Metadata } from "next";
import MobileCallBar from "@/components/ui/MobileCallBar";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Clock3, HeartPulse, MapPin, Phone, ShieldCheck } from "lucide-react";
import { LeadForm } from "@/components/landing/november/blocks";
import PoweredByCodeSquad from "@/components/layout/PoweredByCodeSquad";
import { ADDRESS_LINE_1, ADDRESS_LINE_2, PHONE_DISPLAY, PHONE_TEL } from "@/lib/constants";
import styles from "../medical-weight-loss/page.module.css";

/*
 * Google Ads destination for wrinkle relaxers and fillers (Dec 2026).
 * Ads policy: no brand or drug names, prices, offers or result promises anywhere on this page,
 * including metadata, alt text and image file names. /daxxify stays the organic page.
 */

const pageUrl = "https://www.harmonymedspafl.com/landing/injectables";
const heroImage = "/images/office/october-2026/injectable-treatment-provider.jpg";
const socialImage = `https://www.harmonymedspafl.com${heroImage}`;
const title = "Wrinkle Relaxers & Fillers in Sarasota, FL";
const description =
  "Wrinkle relaxer injections and lip and dermal filler at Harmony Med Spa in Sarasota. Provider-led consultations; eligibility determined at consultation.";

export const metadata: Metadata = {
  title: title,
  description: description,
  alternates: { canonical: pageUrl },
  openGraph: { title: `${title} | Harmony Med Spa`, description, url: pageUrl, images: [socialImage] },
  twitter: { card: "summary_large_image", title: `${title} | Harmony Med Spa`, description, images: [socialImage] },
  robots: { index: false, follow: false },
};

const phoneHref = `tel:+1${PHONE_TEL}`;
// In-page CTAs use next/link: with no Link of its own, this route borrowed the /landing index
// page's client chunks (which bundle the site contact form and its treatment list).
const ELIGIBILITY_NOTE = "Provider approval required. Eligibility determined at consultation.";

const trustPoints = [
  { icon: ShieldCheck, title: "Provider-led care", detail: "Every plan begins with an assessment" },
  { icon: MapPin, title: "Gulf Gate, Sarasota", detail: ADDRESS_LINE_1 },
  { icon: Clock3, title: "Monday–Friday", detail: "9:00 a.m.–5:00 p.m." },
];

const pathway = [
  { number: "01", label: "Consult", title: "Tell us what you notice", body: "Share the lines, areas, or changes you have in mind, and how subtle you want any change to be." },
  { number: "02", label: "Assess", title: "A careful look at your face", body: "Your provider reviews facial movement, balance, skin quality, and your medical history before discussing options." },
  { number: "03", label: "Plan", title: "A plan that still looks like you", body: "If treatment is appropriate, you get clear recommendations, realistic expectations, and aftercare guidance before deciding." },
];

const treatmentOptions = [
  "Wrinkle relaxer injections for expression lines",
  "Anti-wrinkle treatment for forehead, frown, and crow's feet lines",
  "Lip and dermal filler for volume and balance",
  "Cheek, chin, and lower-face assessment",
  "Treatment timing and maintenance planning",
  "Clear preparation, aftercare, and follow-up",
];

const faqs = [
  { question: "What is the difference between wrinkle relaxers and fillers?", answer: "Wrinkle relaxer injections soften lines caused by muscle movement, such as frown lines. Lip and dermal filler adds volume or shape to areas like the lips, cheeks, or chin. Your provider explains which approach, if any, suits your goals." },
  { question: "Am I a candidate?", answer: "Provider approval required. Eligibility determined at consultation, based on your medical history, anatomy, and goals. Not every treatment is right for every patient." },
  { question: "Will I still look like myself?", answer: "Harmony's approach favors facial balance and a natural look. Your provider discusses your preferences and sets realistic expectations before any treatment. Individual results vary." },
  { question: "What happens after I send the form?", answer: "The Harmony team contacts you to answer questions and arrange a consultation. You can also call (941) 923-8990, Monday to Friday, 9 a.m. to 5 p.m." },
];

export default function InjectablesLandingPage() {
  return (
    <div className={styles.page}>
      <a className={styles.skipLink} href="#main-content">Skip to main content</a>

      <header className={styles.header}>
        <a className={styles.brand} href="#top" aria-label="Harmony Med Spa wrinkle relaxers and fillers in Sarasota">
          <Image src="/images/logo-transparent.png" alt="Harmony Med Spa" width={180} height={74} priority />
        </a>
        <div className={styles.headerActions}>
          <a className={styles.phoneLink} href={phoneHref}>
            <Phone size={15} aria-hidden="true" /><span>{PHONE_DISPLAY}</span>
          </a>
          <Link className={styles.headerCta} href="#consultation">
            Book a Consultation <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </header>

      <main id="main-content">
        <section className={styles.hero} id="top" aria-labelledby="hero-heading">
          <div className={styles.heroMedia}>
            <Image
              src={heroImage}
              alt="Jessica Simone, AGNP-C, providing an injectable treatment at Harmony Med Spa in Sarasota"
              fill
              sizes="(max-width: 900px) 100vw, 62vw"
              className={styles.heroImage}
              priority
            />
            <div className={styles.heroShade} />
            <div className={styles.heroCopy}>
              <p className={styles.eyebrow}>Injectables · Sarasota</p>
              <h1 id="hero-heading">Wrinkle Relaxers &amp; Fillers in Sarasota</h1>
              <p className={styles.heroLead}>
                Wrinkle relaxer injections and lip and dermal filler, planned around your face by a nurse practitioner in Gulf Gate.
              </p>
              <div className={styles.heroLinks}>
                <Link className={styles.primaryCta} href="#consultation">
                  Book a Consultation <ArrowRight size={17} aria-hidden="true" />
                </Link>
                <a className={styles.textLink} href={phoneHref}>Prefer to talk? {PHONE_DISPLAY}</a>
              </div>
            </div>
            <p className={styles.heroCaption}>{ELIGIBILITY_NOTE}</p>
          </div>

          <div className={styles.formColumn} id="consultation">
            <LeadForm
              source="Injectables Landing Page"
              treatmentInterest="Injectables"
              landingUrl="/landing/injectables"
              kicker="Private consultation request"
              heading="Let's talk about your goals."
              subheading="Tell us how to reach you. Our Sarasota team will follow up personally."
              submitLabel="Book a Consultation"
              options={["Wrinkle relaxer injections", "Lip and dermal filler", "Not sure — I'd like guidance"]}
            />
          </div>
        </section>

        <section className={styles.trustRail} aria-label="Harmony Med Spa highlights">
          <div className={styles.awardItem} aria-label="Harmony Med Spa awards and accreditation">
            <Image className={styles.bnsBadge} src="/images/footer/main.png" alt="2024 Best in Business award" width={84} height={84} />
            <Image className={styles.bbbBadge} src="/images/footer/bbb.png" alt="BBB Accredited Business" width={132} height={28} />
          </div>
          {trustPoints.map(({ icon: Icon, title: pointTitle, detail }) => (
            <div className={styles.trustItem} key={pointTitle}>
              <Icon size={20} strokeWidth={1.6} aria-hidden="true" />
              <div><strong>{pointTitle}</strong><span>{detail}</span></div>
            </div>
          ))}
        </section>

        <section className={styles.pathwaySection} aria-labelledby="pathway-heading">
          <div className={styles.pathwayHeading}>
            <p className={styles.eyebrowLight}>How a consultation works</p>
            <h2 id="pathway-heading">Listen closely.<br />Treat precisely.</h2>
          </div>
          <ol className={styles.pathwayList} role="list">
            {pathway.map((step) => (
              <li className={styles.pathwayStep} key={step.number}>
                <div className={styles.pathMarker}><span>{step.number}</span></div>
                <p className={styles.pathLabel}>{step.label}</p>
                <h3>{step.title}</h3>
                <p className={styles.pathBody}>{step.body}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className={styles.providerSection} aria-labelledby="provider-heading">
          <div className={styles.providerImageWrap}>
            <Image
              src="/images/providers/jessica-simone.jpg"
              alt="Jessica Simone, AGNP-C, Harmony Med Spa owner and medical provider"
              fill
              sizes="(max-width: 760px) 100vw, 44vw"
              className={styles.providerImage}
            />
            <div className={styles.providerStamp}>
              <HeartPulse size={20} aria-hidden="true" /><span>Anatomy-led<br />treatment planning</span>
            </div>
          </div>
          <div className={styles.providerCopy}>
            <p className={styles.sectionNumber}>MEET YOUR PROVIDER</p>
            <p className={styles.eyebrowDark}>Jessica Simone, AGNP-C</p>
            <h2 id="provider-heading">Clinical judgment. An eye for balance.</h2>
            <p>
              Jessica is the owner of Harmony Med Spa and an advanced practice nurse board-certified by the American Academy of Nurse Practitioners. Her approach combines careful assessment, clear education, and a light touch.
            </p>
            <Link className={styles.inlineCta} href="#consultation">
              Book a Consultation <ArrowUpRight size={17} aria-hidden="true" />
            </Link>
          </div>
        </section>

        <section className={styles.includesSection} aria-labelledby="includes-heading">
          <div className={styles.includesHeading}>
            <p className={styles.sectionNumber}>WHAT WE CAN DISCUSS</p>
            <h2 id="includes-heading">One consultation. A plan made for your face.</h2>
            <p>{ELIGIBILITY_NOTE} Not every service is appropriate for every patient.</p>
          </div>
          <ul className={styles.includesList}>
            {treatmentOptions.map((item, index) => (
              <li key={item}>
                <span className={styles.itemNumber}>{String(index + 1).padStart(2, "0")}</span>
                <span className={styles.itemText}>{item}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className={styles.faqSection} aria-labelledby="faq-heading">
          <div className={styles.faqIntro}>
            <p className={styles.sectionNumber}>BEFORE YOU BOOK</p>
            <h2 id="faq-heading">Common questions.</h2>
            <p>If your question is not here, call the Harmony team and ask directly.</p>
            <a href={phoneHref}>{PHONE_DISPLAY}</a>
          </div>
          <div className={styles.faqList}>
            {faqs.map((faq, index) => (
              <details className={styles.faqItem} key={faq.question}>
                <summary>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  {faq.question}
                  <i aria-hidden="true" />
                </summary>
                <p>{faq.answer}</p>
              </details>
            ))}
          </div>
        </section>

        <section className={styles.finalCta} aria-labelledby="final-heading">
          <div>
            <p className={styles.eyebrowLight}>{ELIGIBILITY_NOTE}</p>
            <h2 id="final-heading">Ready to talk it through?</h2>
          </div>
          <div>
            <p>Request a private consultation with Harmony&apos;s Sarasota team at {ADDRESS_LINE_1}.</p>
            <Link className={styles.primaryCta} href="#consultation">
              Book a Consultation <ArrowRight size={17} aria-hidden="true" />
            </Link>
          </div>
        </section>
      </main>

      <footer className={styles.footer}>
        <div className={styles.footerBrand}>
          <Image src="/images/logo-transparent.png" alt="Harmony Med Spa" width={150} height={62} />
          <p>Medical aesthetics and wellness care in Sarasota, Florida.</p>
        </div>
        <div>
          <p className={styles.footerLabel}>Visit</p>
          <address>{ADDRESS_LINE_1}<br />{ADDRESS_LINE_2}</address>
        </div>
        <div>
          <p className={styles.footerLabel}>Contact</p>
          <a href={phoneHref}>{PHONE_DISPLAY}</a>
          <span>Monday–Friday · 9:00 a.m.–5:00 p.m.</span>
        </div>
        <div className={styles.footerLegal}>
          <p>© {new Date().getFullYear()} Harmony Med Spa.</p>
          <p>{ELIGIBILITY_NOTE} Individual results vary. This page is general information, not medical advice.</p>
          <PoweredByCodeSquad className="mt-3" />
        </div>
      </footer>

      <MobileCallBar formId="consultation" />
    </div>
  );
}
