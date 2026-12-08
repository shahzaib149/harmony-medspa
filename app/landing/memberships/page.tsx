import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, BadgeCheck } from "lucide-react";
import {
  FAQ, FinalCta, FORM_ID, Hero, LandingShell, LeadForm, Providers, SectionHead, StepTimeline, TrustStrip,
} from "@/components/landing/november/blocks";
import styles from "@/components/landing/november/November.module.css";

const pageUrl = "/landing/memberships";
const socialImage = "https://www.harmonymedspafl.com/images/office/october-2026/injectable-treatment-provider.jpg";

export const metadata: Metadata = {
  title: "Harmony Memberships in Sarasota",
  description: "Facial Memberships from $149/month and VIP Beauty Bank from $159/month at Harmony Med Spa in Sarasota. Book a consultation to choose your membership.",
  alternates: { canonical: pageUrl },
  robots: { index: false, follow: true },
  openGraph: {
    title: "Harmony Memberships | Harmony Med Spa Sarasota",
    description: "Facial Memberships from $149/month and VIP Beauty Bank from $159/month.",
    url: pageUrl,
    images: [{ url: socialImage, width: 1920, height: 1440, alt: "A provider with a patient in a Harmony Med Spa treatment room" }],
  },
};

/** Client-approved December 2026 facts only: the two "from" prices below. No other prices. */
const tiers = [
  {
    name: "Facial Memberships",
    from: "$149",
    blurb: "A monthly facial with an enhancement each visit, plus member savings all year.",
    points: ["A facial every month", "An enhancement with every facial", "Member savings on skincare and treatments"],
  },
  {
    name: "VIP Beauty Bank",
    from: "$159",
    blurb: "Your monthly contribution builds up in your Beauty Bank and can be used toward any service or product.",
    points: ["Your balance builds every month", "Use it toward any service or product", "Member savings across the menu"],
  },
] as const;

const steps = [
  { title: "Book a consultation", body: "Tell us about your goals and how you like to care for your skin." },
  { title: "Choose your membership", body: "Our team walks you through each option and helps you pick the one that fits." },
  { title: "Enjoy member savings", body: "Start your monthly visits and member savings all year." },
];

const faqs = [
  { q: "Can I cancel?", a: "Ask our team. They will walk you through how cancellation works for the membership you choose before you join." },
  { q: "Can I upgrade?", a: "Ask our team. They can go over your options if you would like to move to a different membership." },
  { q: "Is there a contract?", a: "Ask our team about the terms for the membership you are considering. We will go over them at your consultation." },
];

export default function MembershipsLandingPage() {
  return (
    <LandingShell tint="champagne" bookLabel="Book a Consultation">
      <Hero
        eyebrow="Harmony Memberships"
        title="Member Savings, All Year Long"
        sub="Facial Memberships from $149/month. VIP Beauty Bank from $159/month."
        badge={<span className={styles.badge}>Facial Memberships · VIP Beauty Bank</span>}
        primaryLabel="Book a Consultation"
        image="/images/office/october-2026/injectable-treatment-provider.jpg"
        imageAlt="A Harmony Med Spa provider with a patient in a treatment room"
        form={(
          <LeadForm
            source="Memberships Landing Page"
            treatmentInterest="Memberships"
            landingUrl={pageUrl}
            kicker="Memberships · request your visit"
            heading="Book a Consultation."
            subheading="Share the best way to reach you. Our Sarasota team will call to help you choose a membership."
            submitLabel="Book a Consultation"
            options={["Memberships", "Not sure — I’d like guidance"]}
          />
        )}
      />

      <TrustStrip />

      <section className={styles.section} aria-labelledby="plans-title">
        <SectionHead
          eyebrow="Compare memberships"
          title="Find the membership that fits you"
          intro="Two ways to make Harmony part of your routine, with member savings all year."
          id="plans-title"
        />
        <ul className={`${styles.planGrid} ${styles.planGrid2}`}>
          {tiers.map((tier, index) => (
            <li key={tier.name} data-reveal style={{ transitionDelay: `${index * 110}ms` }}>
              <article className={styles.plan}>
                <h3 className={styles.cardKicker}>{tier.name}</h3>
                <p className={styles.planPrice}><span className={styles.planPer}>from</span> {tier.from}<span className={styles.planPer}>/ month</span></p>
                <p className={styles.planBlurb}>{tier.blurb}</p>
                <ul className={styles.checkList}>
                  {tier.points.map((point) => <li key={point}><BadgeCheck size={18} aria-hidden="true" />{point}</li>)}
                </ul>
                <a className={`${styles.ghostBtn} ${styles.planCta}`} href={`#${FORM_ID}`} aria-label={`Book a consultation about ${tier.name}`}>Book a Consultation <ArrowRight size={16} aria-hidden="true" /></a>
              </article>
            </li>
          ))}
        </ul>
        <div className={styles.plansFoot} data-reveal>
          <p className={styles.note}>Not sure which one fits? Our team will help you choose.</p>
          <Link className={styles.textLink} href="/membership">See full membership details <ArrowUpRight size={16} aria-hidden="true" /></Link>
        </div>
      </section>

      <div className={styles.tinted}>
        <section className={styles.section} aria-labelledby="steps-title">
          <SectionHead eyebrow="How it works" title="From consultation to member savings" id="steps-title" />
          <StepTimeline steps={steps} />
        </section>
      </div>

      <Providers intro="Your consultation and treatments are with our medical team, led by Dr. Victoria Andarcia and Jessica Simone, AGNP-C." />

      <div className={styles.band}>
        <FAQ items={faqs} title="Before you join" />
      </div>

      <FinalCta
        title="Make Harmony part of your routine"
        body="Facial Memberships from $149/month. VIP Beauty Bank from $159/month."
        primaryLabel="Book a Consultation"
        image="/images/office/october-2026/harmony-lounge-logo-wall.jpg"
        imageAlt="The Harmony Med Spa lounge in Gulf Gate, Sarasota"
      />
    </LandingShell>
  );
}
