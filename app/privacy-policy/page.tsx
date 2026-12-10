import type { Metadata } from "next";
import Link from "next/link";
import SiteHeader from "@/components/layout/SiteHeader";
import SiteFooter from "@/components/layout/SiteFooter";
import { openGraphFor } from "@/lib/seo/metadata";

// Client-approved text (Harmony draft of Dec 8, 2026 plus the additions approved Dec 10, 2026).
// Change the wording only with Harmony's written approval.
export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How Harmony Med Spa in Sarasota handles the information you submit through our website forms, event registration and marketing signups, including email and text opt-ins.",
  alternates: { canonical: "/privacy-policy" },
  openGraph: openGraphFor("/privacy-policy", { title: "Privacy Policy" }),
};

const sections: { heading: string; body: string[] }[] = [
  {
    heading: "Scope",
    body: [
      "This policy explains how Harmony Med Spa handles information you submit through forms on our website, including contact and consultation requests, event registration, and offer or newsletter signups, including forms reached through QR codes. It is not our Notice of Privacy Practices for medical records. Please do not enter medical information in these forms.",
    ],
  },
  {
    heading: "What we collect",
    body: [
      "We collect the contact details you submit, such as your name, email address and mobile number, along with event registration details and your email or text preferences. We also collect the treatments you're interested in and any message you send us, and technical details such as the page you used and the ad or link that brought you to our site. We may also record when and how you signed up so we can honor your choices.",
    ],
  },
  {
    heading: "How we use it",
    body: [
      "We use your information to manage your registration, send event information, and respond to questions. If you opt in to marketing, we use the contact details you provide to send Harmony news, offers or event invitations through the channel you selected. Marketing consent is not required to purchase anything.",
    ],
  },
  {
    heading: "Cookies and analytics",
    body: [
      "Our website uses Google Analytics and Google Ads tags, which use cookies and similar browser storage to measure visits and ad performance. We store ad and campaign information in your browser for up to 90 days so we can tell which ad or link led to your request. You can block or clear cookies in your browser settings.",
    ],
  },
  {
    heading: "Who can receive it",
    body: [
      "Service providers, including website hosting, form automation, our customer database, email and text-message delivery, and AI tools that help us sort and route inquiries, may process information for us to operate forms, manage signups, or deliver messages. We do not sell or rent information submitted through these forms. We do not share mobile numbers or SMS consent information with third parties or affiliates for their own marketing. We may disclose information if legally required.",
    ],
  },
  {
    heading: "Gift card requests",
    body: [
      "If you request a gift card, we use the recipient's details only to prepare the card, and we never contact the recipient.",
    ],
  },
  {
    heading: "Your choices",
    body: [
      "Use the unsubscribe link in marketing emails (or reply “unsubscribe”), or reply STOP to a marketing text to opt out. Reply HELP for text assistance or call us. Message frequency varies, and message and data rates may apply. You can contact us to ask about your signup information or update your preferences.",
    ],
  },
];

export default function PrivacyPolicyPage() {
  return (
    <main className="min-h-[100vh] bg-[#fff]">
      <SiteHeader className="contact-page-header" />

      <article
        className="w-[min(760px,calc(100%_-_48px))] mx-auto my-[76px] max-[720px]:w-[calc(100%_-_32px)] max-[720px]:my-[48px] text-[#3e3e3e]"
        aria-labelledby="privacy-title"
      >
        <p className="m-0 text-[length:13px] uppercase tracking-[0.22em] text-[var(--gold)]">Harmony Med Spa</p>
        <h1 id="privacy-title" className="mt-[10px] mb-[8px] text-[#111] text-[length:clamp(30px,3.4vw,40px)] leading-[1.15] font-thin">
          Privacy Policy
        </h1>
        <p className="mt-0 mb-[6px] text-[length:17px] leading-[1.6]">Website forms, event registration and marketing updates</p>
        <p className="mt-0 mb-[40px] text-[length:14px] text-[#6b6b6b]">Last updated December 10, 2026</p>

        {sections.map((section) => (
          <section key={section.heading} className="mb-[32px]">
            <h2 className="mt-0 mb-[10px] text-[#111] text-[length:22px] leading-[1.3] font-normal">{section.heading}</h2>
            {section.body.map((paragraph) => (
              <p key={paragraph.slice(0, 32)} className="m-0 text-[length:16px] leading-[1.75]">{paragraph}</p>
            ))}
          </section>
        ))}

        <section className="mb-[32px]">
          <h2 className="mt-0 mb-[10px] text-[#111] text-[length:22px] leading-[1.3] font-normal">Retention and contact</h2>
          <p className="m-0 text-[length:16px] leading-[1.75]">
            We keep signup information as needed to manage the program, comply with legal obligations, and honor consent and opt-out
            choices. For privacy questions, contact Harmony Med Spa at{" "}
            <a href="tel:+19419238990" className="underline decoration-[var(--gold)] underline-offset-4">(941) 923-8990</a> or 2184 Gulf
            Gate Drive, Unit B, Sarasota, FL 34231.
          </p>
        </section>

        <p className="mt-[40px] mb-0 text-[length:14px]">
          <Link href="/" className="underline decoration-[var(--gold)] underline-offset-4 hover:text-[var(--gold)]">Return to Harmony Med Spa</Link>
        </p>
      </article>

      <SiteFooter />
    </main>
  );
}
