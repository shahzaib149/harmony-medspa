import type { Metadata } from "next";
import SiteHeader from "@/components/layout/SiteHeader";
import SiteFooter from "@/components/layout/SiteFooter";
import { JsonLd } from "@/components/seo/JsonLd";
import GiftCardBonusBanner from "@/components/promotions/GiftCardBonusBanner";
import GiftCardRequest from "@/components/gift-cards/GiftCardRequest";
import { giftCardBonusActive, giftCardBonusFaq } from "@/lib/data/giftCardBonusDecember";
import { displayFont } from "@/lib/fonts";
import { buildFaqPageSchema } from "@/lib/schema";
import { openGraphFor } from "@/lib/seo/metadata";
import styles from "@/components/gift-cards/GiftCards.module.css";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: { absolute: "Gift Cards | Harmony Med Spa Sarasota" },
  description:
    "Request a Harmony Med Spa gift card in Sarasota for any amount. We contact only you, never the recipient, to finalize your gift and arrange secure payment. Purchased gift cards never expire.",
  alternates: { canonical: "/gift-cards" },
  openGraph: openGraphFor("/gift-cards", { title: "Gift Cards | Harmony Med Spa Sarasota" }),
};

const STEPS = [
  { title: "Submit your request", body: "Tell us who the gift is for, the amount, and how you'd like us to reach you." },
  { title: "We contact you to arrange secure payment", body: "A member of our team contacts you, never the recipient, to finalize your gift card." },
  { title: "Your gift card is prepared", body: "We prepare your Harmony Med Spa gift card, ready to give." },
];

type FaqItem = { question: string; answer: string };

const BASE_FAQ: FaqItem[] = [
  { question: "Is this an instant purchase?", answer: "No. This is a request. A member of our team will contact you to finalize your gift card and arrange secure payment." },
  { question: "Will the recipient be contacted?", answer: "No. We only ever contact the person who submits the request, never the gift card recipient, so your surprise stays a surprise." },
  { question: "Do gift cards expire?", answer: "Purchased gift cards do not expire." },
  { question: "Can I choose a specific service?", answer: "Gift cards are issued for a dollar amount. See our services and pricing to choose an amount that fits the treatment you have in mind." },
];

export default function GiftCardsPage() {
  // revalidate = 3600: the December bonus question drops out within an hour of Dec 31 23:59 ET.
  const giftCardFaq: FaqItem[] = giftCardBonusActive() ? [...BASE_FAQ.slice(0, 3), giftCardBonusFaq, BASE_FAQ[3]] : BASE_FAQ;
  const faqSchema = buildFaqPageSchema(giftCardFaq);
  return (
    <main className={`${displayFont.variable} ${styles.page}`}>
      {faqSchema ? <JsonLd data={faqSchema} /> : null}
      <SiteHeader className="site-header" />
      <div className={styles.headerSpace} />
      <GiftCardBonusBanner />
      <section className={styles.hero} aria-label="Request a gift card" data-no-reveal>
        <div className={styles.container}>
          <GiftCardRequest />
        </div>
      </section>

      <section className={styles.how} aria-labelledby="gc-how">
        <div className={styles.container}>
          <p className={styles.eyebrow}>How It Works</p>
          <h2 id="gc-how" className={styles.h2}>Simple, Personal <em>&amp; Private</em></h2>
          <ol className={styles.howList}>
            {STEPS.map((step, i) => (
              <li key={step.title}>
                <span className={styles.howNum}>{i + 1}</span>
                <h3>{step.title}</h3>
                <p>{step.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className={styles.faqSection} aria-labelledby="gc-faq">
        <div className={`${styles.container} ${styles.narrow}`}>
          <p className={styles.eyebrow}>Questions</p>
          <h2 id="gc-faq" className={styles.h2}>Gift Card <em>FAQ</em></h2>
          <div className={styles.faq}>
            {giftCardFaq.map((item) => (
              <details key={item.question} className={styles.faqItem}>
                <summary>{item.question}</summary>
                <p>{item.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
      <SiteFooter />
    </main>
  );
}
