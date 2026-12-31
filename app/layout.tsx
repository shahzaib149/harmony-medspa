import { Suspense } from "react";
import AnalyticsNavigation from "@/components/AnalyticsNavigation";
import type { Metadata } from "next";
import GoogleAnalytics from "@/components/GoogleAnalytics";
import PromotionPopupLoader from "@/components/promotions/PromotionPopupLoader";
import { promotionPopupPhases } from "@/lib/promotions/popupConfig";
import PhoneClickTracker from "@/components/PhoneClickTracker";
import GiftCardBonusBar from "@/components/promotions/GiftCardBonusBar";
import EventBar from "@/components/events/EventBar";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildMedicalClinicSchema, buildWebSiteSchema } from "@/lib/schema";
import { SITE_NAME } from "@/lib/constants";
import { SITE_DESCRIPTION, sharedOpenGraph } from "@/lib/seo/metadata";
import { siteUrl } from "@/lib/site-url";
import "./globals.css";
import "./typography-polish.css";
import "./design-polish.css";

const canonicalSiteUrl = siteUrl();
const siteName = SITE_NAME;
const siteDescription = SITE_DESCRIPTION;

export const metadata: Metadata = {
  metadataBase: new URL(canonicalSiteUrl),
  title: {
    default: `Home | ${siteName}`,
    template: `%s | ${siteName}`,
  },
  description: siteDescription,
  applicationName: siteName,
  // No sitewide canonical: each indexable page declares its own. A canonical here
  // would be inherited by every page and point them all at the homepage.
  // No sitewide og:url, for the same reason as the canonical. Pages use openGraphFor().
  openGraph: sharedOpenGraph,
  // No sitewide twitter title/description: X falls back to each page's own OpenGraph.
  twitter: {
    card: "summary_large_image",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    // data-scroll-behavior lets Next jump straight to the top on page changes instead of
    // smooth-scrolling up from the old position (which also played the scroll animations).
    <html lang="en" data-scroll-behavior="smooth">
      <head><GoogleAnalytics /></head>
      <body>
        <JsonLd data={[buildMedicalClinicSchema(), buildWebSiteSchema()]} />
        <Suspense fallback={null}><AnalyticsNavigation /></Suspense>
        <PhoneClickTracker />
        {children}
        {/* Popup code (and its campaign data) ships only while a phase is scheduled. */}
        {promotionPopupPhases.length > 0 ? <PromotionPopupLoader /> : null}
        <GiftCardBonusBar />
        <EventBar />
        <ScrollReveal />
      </body>
    </html>
  );
}

