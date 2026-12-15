"use client";

import { useRef, useState, type FormEvent } from "react";
import { trackXmasSignup } from "@/lib/analytics";
import { PHONE_DISPLAY } from "@/lib/constants";
import { submitXmasSignup } from "@/lib/submitLead";
import styles from "./Xmas.module.css";

const CONSENT_VERSION = "xmas-2026-12-v1";
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function toE164(raw: string) {
  const digits = raw.replace(/\D/g, "");
  if (digits.length === 10) return `+1${digits}`;
  if (digits.length === 11 && digits.startsWith("1")) return `+${digits}`;
  return "";
}

/** "Join the Christmas list": posts only to Make "12 Days Signup 2026". No Ads conversion (not a lead). */
export default function XmasSignupForm({ preview, phase }: { preview: boolean; phase: "teaser" | "open" | "ended" }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [emailConsent, setEmailConsent] = useState(false);
  const [smsConsent, setSmsConsent] = useState(false);
  const [honeypot, setHoneypot] = useState("");
  const [error, setError] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "done">("idle");
  const busy = useRef(false);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy.current || status === "done") return;
    setError("");
    if (preview) return setError("Preview only: signups are switched off on review links.");
    const trimmedEmail = email.trim();
    const e164 = toE164(phone);
    if (!emailConsent && !smsConsent) return setError("Choose email, text, or both to get alerts.");
    if (emailConsent && !EMAIL.test(trimmedEmail)) return setError("Add a valid email to get email reveals.");
    if (smsConsent && !e164) return setError("Add a 10-digit US mobile number to get text reveals.");
    if (trimmedEmail && !EMAIL.test(trimmedEmail)) return setError("Please check your email address.");
    busy.current = true;
    setStatus("sending");
    try {
      const response = await submitXmasSignup({
        Name: name.trim(),
        Email: trimmedEmail,
        Phone: e164,
        "Email Consent": emailConsent,
        "SMS Consent": smsConsent,
        "Consent Text Version": CONSENT_VERSION,
        Source: "Website Calendar",
        "Offer Code": "XMAS26-SIGNUP",
        website: honeypot,
      });
      setStatus("done");
      try { trackXmasSignup(response, { method: emailConsent && smsConsent ? "both" : emailConsent ? "email" : "sms" }); } catch { /* Saved already. */ }
    } catch {
      setStatus("idle");
      setError(`Sorry, we couldn't save your signup. Please try again, or call ${PHONE_DISPLAY}.`);
    } finally {
      busy.current = false;
    }
  }

  if (status === "done") {
    return <div className={styles.ok} role="status"><strong>You’re on Harmony’s Christmas list{emailConsent && smsConsent ? " by email and text" : emailConsent ? " by email" : " by text"}!</strong> {phase === "teaser" ? "The first gift opens Monday, December 14." : "Today’s gift is open now, and a new one opens each day at 12:00 AM ET."}</div>;
  }

  return (
    <form className={styles.form} onSubmit={onSubmit} noValidate aria-label="Join the Christmas list">
      <div className={styles.hp} aria-hidden="true">
        <label htmlFor="xs-website">Leave this blank</label>
        <input id="xs-website" name="website" tabIndex={-1} autoComplete="off" value={honeypot} onChange={(e) => setHoneypot(e.target.value)} />
      </div>
      <div className={styles.field}><label className={styles.label} htmlFor="xs-name">First name</label>
        <input id="xs-name" className={styles.input} autoComplete="given-name" maxLength={60} value={name} onChange={(e) => setName(e.target.value)} /></div>
      <div className={styles.field}><label className={styles.label} htmlFor="xs-email">Email</label>
        <input id="xs-email" className={styles.input} type="email" autoComplete="email" inputMode="email" maxLength={120} value={email} onChange={(e) => setEmail(e.target.value)} /></div>
      <div className={styles.field}><label className={styles.label} htmlFor="xs-phone">Mobile phone</label>
        <input id="xs-phone" className={styles.input} type="tel" autoComplete="tel" inputMode="tel" maxLength={20} value={phone} onChange={(e) => setPhone(e.target.value)} /></div>
      <label className={styles.chk}><input type="checkbox" checked={emailConsent} onChange={(e) => setEmailConsent(e.target.checked)} /> <span>Yes, email me Harmony Med Spa’s 12 Days of Christmas reveals and occasional specials. Unsubscribe anytime.</span></label>
      <label className={styles.chk}><input type="checkbox" checked={smsConsent} onChange={(e) => setSmsConsent(e.target.checked)} /> <span>Yes, text me Harmony Med Spa’s 12 Days of Christmas reveals at the number above (about 1 message per day, Dec 14–25, plus occasional updates). Msg &amp; data rates may apply. Reply STOP to opt out, HELP for help. Consent is not a condition of purchase.</span></label>
      <div className={styles.err} role="alert" aria-live="polite">{error}</div>
      <button className={styles.btn} type="submit" disabled={status === "sending"}>{status === "sending" ? "Saving…" : "Join the Christmas list"}</button>
    </form>
  );
}
