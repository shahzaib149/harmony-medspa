"use client";

import dynamic from "next/dynamic";

/**
 * Loads the promotion popup as its own async chunk. The root layout renders this only while a
 * popup phase is scheduled, so between promotions no page (paid landing pages included) ships
 * the popup code or the campaign data it imports.
 */
const PromotionPopup = dynamic(() => import("./PromotionPopup"), { ssr: false });

export default function PromotionPopupLoader() {
  return <PromotionPopup />;
}
