import { attributionFields, referrerSource } from "./analytics/attribution";
import { confirmLeadResponse } from "./analytics";
import { CONTACT_WEBHOOK_URL, GIFT_CARD_WEBHOOK_URL, LYRA_EVENT_WEBHOOK_URL, XMAS_SIGNUP_WEBHOOK_URL } from "@/lib/constants";

/**
 * Lyra event signups (Dec 2026) go to their own Make scenario, never Speed to Lead.
 * Attribution keys match the approved Lyra payload exactly (no raw utm_* keys).
 */
export async function submitLyraSignup(payload: Record<string, unknown>) {
  if (!LYRA_EVENT_WEBHOOK_URL) throw new Error("Lyra signup endpoint is not configured");
  const stored = attributionFields();
  // Approved preview fallback: a visit with no stored campaign is credited to the event page.
  const a = stored["UTM Source"] ? stored : {
    ...stored, "UTM Source": "lyra", "UTM Medium": stored["UTM Medium"] || "event_page", "UTM Campaign": stored["UTM Campaign"] || "lyra_2026_12_10",
  };
  const response = await fetch(LYRA_EVENT_WEBHOOK_URL, {
    method: "POST", headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      ...payload,
      "UTM Source": a["UTM Source"], "UTM Medium": a["UTM Medium"], "UTM Campaign": a["UTM Campaign"],
      "UTM Content": a["UTM Content"], "UTM Term": a["UTM Term"], "UTM Ad Group": a["UTM Ad Group"], GCLID: a.GCLID,
      "Page URL": window.location.href, "Landing URL": window.location.href,
      referrerSource: referrerSource(),
    }),
  });
  return confirmLeadResponse(response);
}

/**
 * 12 Days of Christmas list signups go to their own Make scenario (Christmas List 2026 table),
 * never Speed to Lead: a signup is not a lead.
 */
export async function submitXmasSignup(payload: Record<string, unknown>) {
  if (!XMAS_SIGNUP_WEBHOOK_URL) throw new Error("Christmas list signup endpoint is not configured");
  const a = attributionFields();
  const response = await fetch(XMAS_SIGNUP_WEBHOOK_URL, {
    method: "POST", headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      ...payload,
      "UTM Source": a["UTM Source"], "UTM Medium": a["UTM Medium"], "UTM Campaign": a["UTM Campaign"],
      "UTM Content": a["UTM Content"], "UTM Term": a["UTM Term"], GCLID: a.GCLID,
      "Page URL": window.location.href, referrerSource: referrerSource(),
    }),
  });
  return confirmLeadResponse(response);
}

export type LeadFields = {
  name: string;
  email: string;
  phone: string;
  message?: string;
  source: string;
  treatmentInterest?: string;
  /** Optional consent keys (additive). Only sent when set, so other forms' payloads are unchanged. */
  emailConsent?: boolean;
  smsConsent?: boolean;
  consentTextVersion?: string;
};

export const CONSENT_TEXT_VERSION = "site-2026-12-v1";

export function formatUsPhoneE164(value: string) {
  const digits = value.replace(/\D/g, "");
  const nationalNumber = digits.startsWith("1") && digits.length >= 11 ? digits.slice(1) : digits;

  if (!nationalNumber) {
    return "";
  }

  return `+1${nationalNumber.slice(-10)}`;
}

export async function submitLead(fields: LeadFields) {
  const response = await fetch(CONTACT_WEBHOOK_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      Name: fields.name.trim(),
      Email: fields.email.trim(),
      Phone: formatUsPhoneE164(fields.phone),
      Message: fields.message?.trim() ?? "",
      Source: fields.source,
      Status: "New",
      "Treatment Interest": fields.treatmentInterest ?? "",
      ...attributionFields(),
      referrerSource: referrerSource(),
      "Page URL": window.location.href,
      "Lead Created At": new Date().toISOString(),
      "Email Sent Status": "Pending",
      "SMS Sent Status": "Pending",
      ...(fields.emailConsent === undefined ? {} : { "Email Consent": fields.emailConsent }),
      ...(fields.smsConsent === undefined ? {} : { "SMS Consent": fields.smsConsent }),
      ...(fields.consentTextVersion ? { "Consent Text Version": fields.consentTextVersion } : {})
    })
  });

  return confirmLeadResponse(response);
}

export async function submitLeadPayload(payload: Record<string, unknown>) {
  const response = await fetch(CONTACT_WEBHOOK_URL, {
    method: "POST", headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ ...payload, ...attributionFields(), referrerSource: referrerSource() }),
  });
  return confirmLeadResponse(response);
}

/**
 * Gift card requests go to their own Make scenario, never Speed to Lead. The payload uses
 * Purchaser / Recipient keys only (no Name, Email or Phone), so nothing downstream can
 * mistake the gift recipient for a lead.
 */
export async function submitGiftCardRequest(payload: Record<string, unknown>) {
  const response = await fetch(GIFT_CARD_WEBHOOK_URL, {
    method: "POST", headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ ...payload, ...attributionFields(), referrerSource: referrerSource() }),
  });
  return confirmLeadResponse(response);
}
