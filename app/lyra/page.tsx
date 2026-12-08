import type { Metadata } from "next";
import Image from "next/image";
import { Cormorant_Garamond, Inter } from "next/font/google";
import LyraSignupForm from "@/components/promotions/LyraSignupForm";
import styles from "@/components/promotions/Lyra.module.css";

/*
 * Holiday Glow & Shop at Lyra (Thu Dec 10, 2026). Printed-flyer QR target: /lyra?qr=1.
 * Ported 1:1 from the approved preview. Not in the sitemap (INDEXABLE_ROUTES) and noindex.
 */
const serif = Cormorant_Garamond({ subsets: ["latin"], weight: ["500", "600"], style: ["normal", "italic"], display: "swap", variable: "--font-lyra-serif" });
const sans = Inter({ subsets: ["latin"], weight: ["400", "500", "600"], display: "swap", variable: "--font-lyra-sans" });

export const metadata: Metadata = {
  title: "Holiday Glow & Shop at Lyra",
  description: "Join Harmony Med Spa's holiday list at Lyra Sarasota and unlock the 12 Days of Christmas.",
  alternates: { canonical: "/lyra" },
  robots: { index: false, follow: false },
};

const LOGO = "https://jwbngsdmdwaagpksyxxn.supabase.co/storage/v1/object/public/Logos/Horizontal%20White%20Logo_No%20Bacckground.png";

export default function LyraEventPage() {
  return (
    <div className={`${styles.root} ${serif.variable} ${sans.variable}`}>
      <header className={styles.header}>
        <Image className={styles.logo} src={LOGO} alt="Harmony Med Spa" width={700} height={220} sizes="121px" priority />
      </header>

      <section className={styles.hero}>
        <span className={styles.eventPill}>Holiday Glow &amp; Shop at Lyra · Thu, Dec 10 · 5–8 PM</span>
        <h1 className={styles.serif}>Unlock Harmony’s <em>12 Days of Christmas</em></h1>
        <p className={styles.sub}>Join the holiday list and see one special revealed each day, December 14–25. Choose email, text, or both.</p>
      </section>

      <main className={styles.wrap} id="main">
        <div className={styles.card}>
          <LyraSignupForm />
        </div>

        <aside className={styles.side}>
          <div className={styles.card}>
            <h3 className={styles.serif}>How it works</h3>
            <ol className={styles.steps}>
              <li><span className={styles.num}>1</span><span>Join tonight with your email, mobile number, or both.</span></li>
              <li><span className={styles.num}>2</span><span>Starting <strong>December 14</strong>, one new Harmony special is revealed each day through Christmas Day.</span></li>
              <li><span className={styles.num}>3</span><span>Each special is available on its reveal day only, with member and nonmember pricing shown.</span></li>
            </ol>
          </div>
          <div className={styles.welcome}>
            <h3 className={styles.serif}>Thank you for discovering Harmony at Lyra</h3>
            <p>Tell us what you’re interested in and our team will help you choose the right appointment. Prefer to talk? Call <a href="tel:+19419238990">(941) 923-8990</a>.</p>
          </div>
        </aside>
      </main>

      <footer className={styles.footer}>
        <div className={styles.goldRule} />
        <div><strong>Harmony Med Spa</strong> · 2184 Gulf Gate Dr., Unit B, Sarasota, FL 34231</div>
        <div><a href="tel:+19419238990">(941) 923-8990</a> · <a href="https://www.harmonymedspafl.com/">harmonymedspafl.com</a> · Mon–Fri 9–5</div>
        <div className={styles.hostNote}>Holiday Glow &amp; Shop is hosted by Lyra Sarasota. Event attendance follows Lyra’s guest arrangements.</div>
      </footer>
    </div>
  );
}
