"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { displayFont } from "@/lib/fonts";
import noir from "@/components/promotions/noir/Noir.module.css";
import { giftCardBonusCopy } from "@/lib/data/giftCardBonusDecember";
import { useGiftCardBonusActive } from "@/lib/promotions/useGiftCardBonusActive";
import styles from "./GiftCardBonusBanner.module.css";

/** December 2026 gift card bonus band. Renders nothing outside Dec 1–31 2026 (ET). */
export default function GiftCardBonusBanner({ id, showChristmasLink }: { id?: string; showChristmasLink?: boolean }) {
  const active = useGiftCardBonusActive();
  if (!active) return null;
  return (
    <div className={styles.scope}>
      <section id={id} className={`${noir.noir} ${noir.grain} ${displayFont.variable} ${styles.band}`} data-no-reveal aria-label="December gift card bonus">
        <div className={styles.inner}>
          <div className={styles.copy}>
            <p className={noir.eyebrow}>{giftCardBonusCopy.eyebrow}</p>
            <h2 className={`${noir.display} ${styles.title}`}>
              Give a gift card, <em className={noir.foil}>get a 10% bonus</em>
            </h2>
            <p className={styles.sub}>{giftCardBonusCopy.sub}</p>
            <div className={styles.actions}>
              <Link href="/gift-cards#request" className={noir.btnPrimary}>Request a Gift Card <ArrowRight size={17} aria-hidden="true" /></Link>
              {showChristmasLink && (
                <Link href="/christmas" className={noir.btnSecondary}>12 Days of Christmas <ArrowRight size={17} aria-hidden="true" /></Link>
              )}
            </div>
          </div>
          <div className={styles.art}>
            <Image src="/images/black-friday/harmony-gift-card.webp" alt="Harmony Med Spa black and gold gift card" width={1319} height={774} sizes="(max-width: 760px) 80vw, 400px" className={styles.photo} quality={85} />
          </div>
        </div>
      </section>
    </div>
  );
}
