"use client";

import Image from "next/image";
import Link from "next/link";
import type { ComponentProps } from "react";
import { ArrowRight, Check } from "lucide-react";
import WeightLossForm from "@/components/landing/WeightLossForm";
import noir from "@/components/promotions/noir/Noir.module.css";
import { displayFont } from "@/lib/fonts";
import {
  JANUARY_DATES, JANUARY_ELIGIBILITY, JANUARY_MEMBER_NOTE, JANUARY_PATH, januaryExtras, januaryOffers,
  type JanuaryOfferId,
} from "@/lib/data/januaryOffers2027";
import { useJanuaryOffersActive } from "@/lib/promotions/useJanuaryOffersActive";
import styles from "./JanuaryOffers.module.css";

/**
 * One offer with its terms. `condition` replaces the general wording where medication may be named.
 * Not date-gated: callers decide whether the offers are running. The button also pre-selects this
 * treatment in a form that listens for "harmony:set-interest".
 */
export function JanuaryOfferCard({ id, condition, ctaHref, ctaLabel, headingLevel: Heading = "h3" }: {
  id: JanuaryOfferId; condition?: string; ctaHref: string; ctaLabel: string; headingLevel?: "h2" | "h3";
}) {
  const offer = januaryOffers[id];
  return (
    <article className={styles.card} data-january-offer={id}>
      <p className={styles.dates}>{JANUARY_DATES}</p>
      <Heading className={styles.name}>{offer.name}</Heading>
      <dl className={styles.prices}>
        <div>
          <dt>Nonmembers</dt>
          <dd>{offer.price}</dd>
        </div>
        <div>
          <dt>Members</dt>
          <dd>{offer.memberPrice}</dd>
        </div>
      </dl>
      <p className={styles.condition}>
        {offer.regularPrice ? <>Regular price {offer.regularPrice}. </> : null}
        {condition ?? offer.condition}
      </p>
      <p className={styles.signUp}>{offer.signUp}</p>
      <ul className={styles.extras}>
        {januaryExtras.map((extra) => <li key={extra}><Check size={17} aria-hidden="true" />{extra}</li>)}
      </ul>
      <p className={styles.terms}>{JANUARY_ELIGIBILITY} {JANUARY_MEMBER_NOTE}</p>
      <a className={styles.cta} href={ctaHref} onClick={() => window.dispatchEvent(new CustomEvent("harmony:set-interest", { detail: offer.interest }))}>{ctaLabel} <ArrowRight size={17} aria-hidden="true" /></a>
    </article>
  );
}

/** Offer section for a paid landing page. Renders nothing outside January 4–31 ET. */
export function JanuaryLandingOffer({ id, formId }: { id: JanuaryOfferId; formId: string }) {
  if (!useJanuaryOffersActive()) return null;
  return (
    <section className={`${styles.landing} ${displayFont.variable}`} aria-label="January special">
      <JanuaryOfferCard id={id} headingLevel="h2" ctaHref={`#${formId}`} ctaLabel="Request this offer" />
    </section>
  );
}

/** Short price line for a landing page hero. Falls back to `children` outside the window. */
export function JanuaryHeroPrice({ id, className, labelClassName, children = null }: {
  id: JanuaryOfferId; className?: string; labelClassName?: string; children?: React.ReactNode;
}) {
  if (!useJanuaryOffersActive()) return children;
  const offer = januaryOffers[id];
  return (
    <p className={className ?? styles.heroPrice}>
      <span className={labelClassName ?? styles.heroLabel}>{JANUARY_DATES}</span>
      <span>{offer.name}: <strong>{offer.price}</strong>, members <strong>{offer.memberPrice.toLowerCase()}</strong>. {offer.condition}</span>
    </p>
  );
}

/** The landing page lead form, tagged with the January offer code while the offer runs. */
export function JanuaryLeadForm({ id, ...form }: { id: JanuaryOfferId } & Omit<ComponentProps<typeof WeightLossForm>, "id" | "offerCode"> & { formId: string }) {
  const active = useJanuaryOffersActive();
  const { formId, ...rest } = form;
  return <WeightLossForm {...rest} id={formId} offerCode={active ? januaryOffers[id].offerCode : undefined} />;
}

/** One-offer note above the price list on a service page. */
export function JanuaryServiceNote({ id }: { id: JanuaryOfferId }) {
  if (!useJanuaryOffersActive()) return null;
  const offer = januaryOffers[id];
  return (
    <aside className={styles.note} aria-label="January special">
      <p className={styles.dates}>January special · {JANUARY_DATES}</p>
      <p className={styles.noteText}>
        <strong>{offer.name}: {offer.price}, or {offer.memberPrice.toLowerCase()} for members.</strong>{" "}
        {offer.condition} Includes four complimentary vitamin injections and 50% off your first IV therapy session when you sign up.
      </p>
      <Link className={styles.noteLink} href={JANUARY_PATH}>See details and request it <ArrowRight size={16} aria-hidden="true" /></Link>
    </aside>
  );
}

/** Homepage band. Renders nothing outside January 4–31 ET. */
export function JanuaryHomeBand() {
  if (!useJanuaryOffersActive()) return null;
  const { hormone, weightLoss } = januaryOffers;
  return (
    <section className={`${noir.noir} ${noir.grain} ${displayFont.variable} ${styles.band}`} data-no-reveal aria-labelledby="january-band-title">
      <div className={styles.bandInner}>
        <div className={styles.bandCopy}>
          <p className={noir.eyebrow}>{JANUARY_DATES}</p>
          <h2 id="january-band-title" className={`${noir.display} ${styles.bandTitle}`}>January <em className={noir.foil}>wellness specials</em></h2>
          <ul className={styles.bandOffers}>
            {[hormone, weightLoss].map((offer) => (
              <li key={offer.id}>
                <span>{offer.name}</span>
                <strong>{offer.price} <small>members {offer.memberPrice.toLowerCase()}</small></strong>
                <span className={styles.bandCondition}>{offer.condition}</span>
              </li>
            ))}
          </ul>
          <p className={styles.bandText}>Sign up for either and receive four complimentary vitamin injections, plus 50% off your first IV therapy session.</p>
          <Link href={JANUARY_PATH} className={`${noir.btnPrimary} ${styles.bandCta}`}>See January specials <ArrowRight size={17} aria-hidden="true" /></Link>
          <p className={styles.bandTerms}>{JANUARY_ELIGIBILITY}</p>
        </div>
        <div className={styles.bandPhoto}>
          <Image src="/images/office/october-2026/medical-weight-loss-consultation.jpg" alt="A wellness visit at Harmony Med Spa in Sarasota" fill sizes="(max-width: 860px) 100vw, 480px" />
        </div>
      </div>
    </section>
  );
}
