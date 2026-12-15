import Link from "next/link";
import type { Metadata } from "next";
import Image from "next/image";
import { Clock3, Gift, HeartHandshake, MapPin, Phone, Sparkles, Star, Stethoscope } from "lucide-react";
import LyraSignupForm from "@/components/promotions/LyraSignupForm";
import PoweredByCodeSquad from "@/components/layout/PoweredByCodeSquad";
import { RevealObserver, TrackedCall } from "@/components/landing/november/client";
import { PHONE_HREF } from "@/components/landing/november/blocks";
import { PHONE_DISPLAY } from "@/lib/constants";
import { displayFont } from "@/lib/fonts";
import storefront from "@/public/images/office/december-2026/harmony-storefront-arches.jpg";
import n from "@/components/landing/november/November.module.css";
import l from "@/components/promotions/Lyra.module.css";

/*
 * Holiday Glow & Shop at Lyra (Thu Dec 10, 2026). Printed-flyer QR target: /lyra?qr=1.
 * Built for phones at the event: the signup form sits right under the headline, everything else
 * follows it. Uses the shared landing system (components/landing/november). Not in the sitemap and
 * noindex; the popup excludes this path. The signup posts only to Make "Lyra Event Signup".
 */
export const metadata: Metadata = {
  title: "Holiday Glow & Shop at Lyra",
  description: "Join Harmony Med Spa's holiday list at Lyra Sarasota and unlock the 12 Days of Christmas.",
  alternates: { canonical: "/lyra" },
  robots: { index: false, follow: false },
};

const JOIN_ID = "join";
const MAP_URL = "https://www.google.com/maps/search/?api=1&query=Harmony+Med+Spa+2184+Gulf+Gate+Dr+Sarasota+FL+34231";

/* Verbatim from the site's approved patient reviews (components/home/LandingTestimonials.tsx). */
const REVIEWS = [
  { quote: "I was so pleased with my visit to Harmony Med Spa. Jessica and Haydon could not be more welcoming and professional. I felt an immediate rapport with Jessica. She is very knowledgeable and able to ask probing questions that helped me focus on the results I want to achieve. I highly recommend Harmony Med Spa.", author: "Leigh W." },
  { quote: "I absolutely love Harmony Med Spa! The staff is friendly, kind, professional and attentive. The ambiance is welcoming and beautiful. Jessica is very knowledgeable and explains everything in detail and honestly. I highly recommend them.", author: "Wanda A." },
];

const SERVICES = ["Hormone Optimization", "Medical Weight Loss", "Injectables & Fillers", "Facials & Glo2Facial", "Laser & Skin"];

export default function LyraEventPage() {
  return (
    <div className={`${n.root} ${n.champagne} ${l.lyra} ${displayFont.variable}`} data-landing-root>
      <a className={n.skip} href="#main">Skip to main content</a>
      <header className={n.header}>
        <div className={n.headerInner}>
          <a href="#top" className={n.logo} aria-label="Harmony Med Spa, back to top">
            <Image src="/images/logo-transparent.png" alt="Harmony Med Spa" width={150} height={50} priority />
          </a>
          <TrackedCall href={PHONE_HREF} className={l.headerCall} placement="header" ariaLabel={`Call ${PHONE_DISPLAY}`}>
            <Phone size={15} aria-hidden="true" /> Call {PHONE_DISPLAY}
          </TrackedCall>
        </div>
      </header>

      <main id="main">
        {/* Hero: headline + the form. On phones the form comes straight after the headline. */}
        <section className={`${n.hero} ${l.hero}`} id="top" aria-labelledby="hero-title">
          <div className={n.heroMesh} aria-hidden="true" />
          <div className={l.heroLayout}>
            <div className={l.heroCopy}>
              <p className={`${l.eventBadge} ${n.rise}`} style={{ animationDelay: "40ms" }}>
                <span className={l.eventDot} aria-hidden="true"><Sparkles size={14} /></span>
                Holiday Glow &amp; Shop at Lyra · Thu, Dec 10 · 5–8 PM
              </p>
              <h1 id="hero-title" className={`${l.heroTitle} ${n.rise}`} style={{ animationDelay: "90ms" }}>
                Unlock Harmony’s <em className={l.titleAccent}>12 Days of Christmas</em>
              </h1>
              <p className={`${l.heroSub} ${n.rise}`} style={{ animationDelay: "160ms" }}>
                Join the holiday list and see one special revealed each day, December 14–25. Choose email, text, or both.
              </p>
            </div>

            <div className={`${l.formCard} ${n.rise}`} id={JOIN_ID} style={{ animationDelay: "220ms" }}>
              <LyraSignupForm />
            </div>

            <div className={l.heroAside}>
              <div className={l.howCard}>
                <p className={`${n.eyebrow} ${l.eyebrowDark}`}><Gift size={14} aria-hidden="true" className={l.inlineIcon} />12 Days of Christmas</p>
                <h2 className={l.howTitle}>How it works</h2>
                <ol className={l.steps}>
                  <li><span className={l.num}>1</span><span>Join tonight with your email, mobile number, or both.</span></li>
                  <li><span className={l.num}>2</span><span>Starting <strong>December 14</strong>, one new Harmony special is revealed each day through Christmas Day.</span></li>
                  <li><span className={l.num}>3</span><span>Each special is available on its reveal day only, with member and nonmember pricing shown.</span></li>
                </ol>
              </div>
            </div>
          </div>
        </section>

        <section className={`${l.section} ${l.welcome}`} aria-labelledby="welcome-title" data-reveal>
          <p className={`${n.eyebrow} ${l.eyebrowDark} ${l.welcomeOrnament}`}>Welcome, Lyra guests</p>
          <h2 id="welcome-title">Thank you for discovering Harmony at Lyra</h2>
          <p>Tell us what you’re interested in and our team will help you choose the right appointment. Prefer to talk? Call <TrackedCall href={PHONE_HREF} placement="welcome">{PHONE_DISPLAY}</TrackedCall>.</p>
        </section>

        <div className={n.band}>
          <section className={l.section} aria-labelledby="why-title">
            <header className={l.sectionHead} data-reveal>
              <p className={`${n.eyebrow} ${l.eyebrowDark}`}>Why Harmony</p>
              <h2 id="why-title">Your neighborhood med spa in Sarasota</h2>
            </header>
            <ul className={l.whyGrid}>
              <li data-reveal>
                <article className={l.whyCard}>
                  <span className={l.whyIcon} aria-hidden="true"><Stethoscope size={18} /></span>
                  <div>
                    <h3>MD &amp; NP-led care</h3>
                    <p>Dr. Victoria Andarcia, MD, and Jessica Simone, AGNP-C, lead your care.</p>
                    <div className={l.avatars}>
                      <span className={l.avatar}><Image src="/images/providers/Dr._Andarcia_square.jpg" alt="Portrait of Dr. Victoria Andarcia, MD" fill sizes="44px" /></span>
                      <span className={l.avatar}><Image src="/images/providers/jessica-simone.jpg" alt="Portrait of Jessica Simone, AGNP-C" fill sizes="44px" /></span>
                    </div>
                  </div>
                </article>
              </li>
              <li data-reveal style={{ transitionDelay: "60ms" }}>
                <article className={l.whyCard}>
                  <span className={l.whyIcon} aria-hidden="true"><Sparkles size={18} /></span>
                  <div>
                    <h3>Services under one roof</h3>
                    <ul className={l.serviceList}>{SERVICES.map((service) => <li key={service}>{service}</li>)}</ul>
                  </div>
                </article>
              </li>
              <li data-reveal style={{ transitionDelay: "120ms" }}>
                <article className={l.whyCard}>
                  <span className={l.whyIcon} aria-hidden="true"><HeartHandshake size={18} /></span>
                  <div>
                    <h3>Starts with a consultation</h3>
                    <p>Treatments require provider approval, and eligibility is determined at consultation.</p>
                  </div>
                </article>
              </li>
              <li data-reveal style={{ transitionDelay: "180ms" }}>
                <article className={l.whyCard}>
                  <span className={l.whyIcon} aria-hidden="true"><MapPin size={18} /></span>
                  <div>
                    <h3>Gulf Gate, Sarasota</h3>
                    <p>2184 Gulf Gate Dr., Unit B. Open Monday–Friday, 9–5.</p>
                  </div>
                </article>
              </li>
            </ul>
          </section>
        </div>

        <section className={l.section} aria-labelledby="reviews-title">
          <header className={l.sectionHead} data-reveal>
            <p className={`${n.eyebrow} ${l.eyebrowDark}`}>Patient reviews</p>
            <h2 id="reviews-title">What our patients say</h2>
          </header>
          <div className={l.reviews}>
            {REVIEWS.map((review, index) => (
              <figure key={review.author} className={l.review} data-reveal style={{ transitionDelay: `${index * 90}ms` }}>
                <blockquote>{review.quote}</blockquote>
                <figcaption>
                  <span className={l.stars} aria-label="5 out of 5 stars">{[0, 1, 2, 3, 4].map((i) => <Star key={i} size={13} fill="currentColor" aria-hidden="true" />)}</span>
                  {review.author}
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        <div className={n.tinted}>
          <section className={l.section} aria-labelledby="visit-title">
            <div className={l.visit}>
              <div data-reveal>
                <p className={`${n.eyebrow} ${l.eyebrowDark}`}>Visit us</p>
                <h2 id="visit-title">Harmony Med Spa</h2>
                <ul className={l.visitList}>
                  <li><span className={l.visitIcon} aria-hidden="true"><MapPin size={17} /></span><span><strong>2184 Gulf Gate Dr., Unit B</strong>Sarasota, FL 34231 · <a href={MAP_URL} target="_blank" rel="noopener noreferrer">Open in Google Maps</a></span></li>
                  <li><span className={l.visitIcon} aria-hidden="true"><Clock3 size={17} /></span><span><strong>Mon–Fri 9–5</strong>Call ahead to book your visit</span></li>
                </ul>
                <div className={l.visitActions}>
                  <TrackedCall href={PHONE_HREF} className={n.primaryBtn} placement="visit"><Phone size={16} aria-hidden="true" /> Call {PHONE_DISPLAY}</TrackedCall>
                  <a className={n.ghostBtn} href={MAP_URL} target="_blank" rel="noopener noreferrer"><MapPin size={16} aria-hidden="true" /> Get directions</a>
                </div>
              </div>
              <figure className={l.visitPhoto} data-reveal>
                <Image src={storefront} alt="Harmony Med Spa storefront in Gulf Gate, Sarasota" fill placeholder="blur" sizes="(max-width: 960px) 100vw, 520px" />
              </figure>
            </div>
          </section>
        </div>
      </main>

      <footer className={`${n.footer} ${l.footer}`}>
        <div className={n.footerGrid}>
          <div>
            <p className={`${n.footerLabel} ${l.footerGold}`}>Visit</p>
            <p>Harmony Med Spa<br />2184 Gulf Gate Dr., Unit B<br />Sarasota, FL 34231</p>
            <a href={MAP_URL} target="_blank" rel="noopener noreferrer">Open in Google Maps</a>
          </div>
          <div>
            <p className={`${n.footerLabel} ${l.footerGold}`}>Hours</p>
            <p>Mon–Fri 9–5</p>
          </div>
          <div>
            <p className={`${n.footerLabel} ${l.footerGold}`}>Call</p>
            <TrackedCall href={PHONE_HREF} placement="footer">{PHONE_DISPLAY}</TrackedCall>
            <p style={{ marginTop: ".4rem" }}><a href="https://www.harmonymedspafl.com/">harmonymedspafl.com</a></p>
          </div>
        </div>
        <div className={n.footerLegal}>
          <p>Holiday Glow &amp; Shop is hosted by Lyra Sarasota. Event attendance follows Lyra’s guest arrangements.</p>
          <p>© {new Date().getFullYear()} Harmony Med Spa. This page is general information, not medical advice. <Link href="/privacy-policy">Privacy Policy</Link></p>
          <PoweredByCodeSquad className="mt-3" />
        </div>
      </footer>
      <RevealObserver />
    </div>
  );
}
