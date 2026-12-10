"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import { ArrowRight, Gift } from "lucide-react";
import { trackLead } from "@/lib/analytics";
import { captureAttribution } from "@/lib/analytics/attribution";
import { ONLINE_BOOKING_URL } from "@/lib/constants";
import { submitLyraSignup } from "@/lib/submitLead";
import styles from "./Lyra.module.css";

const SOURCE = "Lyra Event Landing Page";
const OFFER_CODE = "LYRA_2026_12_10";
const CONSENT_VERSION = "lyra-2026-12-v1";

const INTERESTS = [
  { value: "Hormone Optimization", label: "Hormone Optimization" },
  { value: "Medical Weight Loss", label: "Medical Weight Loss" },
  { value: "Injectables", label: "Injectables & Fillers" },
  { value: "Facials / Glo2Facial", label: "Facials & Glo2Facial" },
  { value: "Laser & Skin", label: "Laser & Skin" },
  { value: "Gift Cards", label: "Gift Cards" },
] as const;

/** US mobile to E.164, matching the approved preview: 10 digits, or 11 starting with 1. */
function toE164(raw: string) {
  const digits = raw.replace(/\D/g, "");
  if (digits.length === 10) return `+1${digits}`;
  if (digits.length === 11 && digits.startsWith("1")) return `+${digits}`;
  return "";
}
const validEmail = (value: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value);

/** Printed-flyer QR (`/lyra?qr=1`) with no campaign tags: credit it through the shared attribution store. */
function tagQrVisit() {
  const params = new URLSearchParams(window.location.search);
  if (params.get("qr") !== "1" || [...params.keys()].some((name) => /^utm_/i.test(name))) return;
  params.set("utm_source", "lyra");
  params.set("utm_medium", "qr");
  params.set("utm_campaign", "lyra_2026_12_10");
  window.history.replaceState(window.history.state, "", `${window.location.pathname}?${params.toString()}`);
  captureAttribution();
}

export default function LyraSignupForm() {
  const [firstName, setFirstName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [interests, setInterests] = useState<string[]>([]);
  const [emailConsent, setEmailConsent] = useState(false);
  const [smsConsent, setSmsConsent] = useState(false);
  const [honeypot, setHoneypot] = useState("");
  const [error, setError] = useState("");
  const [errField, setErrField] = useState<"" | "email" | "phone">("");
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);
  const successRef = useRef<HTMLDivElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const phoneRef = useRef<HTMLInputElement>(null);

  useEffect(() => { tagQrVisit(); }, []);
  useEffect(() => { if (done) successRef.current?.focus(); }, [done]);

  const toggleInterest = (value: string) =>
    setInterests((current) => (current.includes(value) ? current.filter((item) => item !== value) : [...current, value]));

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting) return;
    setError("");
    setErrField("");
    const trimmedEmail = email.trim();
    const phoneRaw = phone.trim();
    const e164 = toE164(phoneRaw);
    const emailOk = Boolean(trimmedEmail) && validEmail(trimmedEmail);

    if (!trimmedEmail && !phoneRaw) return setError("Please add an email or a mobile number.");
    if (trimmedEmail && !emailOk) { setError("Please check your email address."); setErrField("email"); emailRef.current?.focus(); return; }
    if (phoneRaw && !e164) { setError("Please enter a 10-digit US mobile number."); setErrField("phone"); phoneRef.current?.focus(); return; }
    if (!emailConsent && !smsConsent) return setError("Choose email, text, or both so we can send your reveals.");
    if (emailConsent && !emailOk) { setError("Add your email to get email reveals."); setErrField("email"); emailRef.current?.focus(); return; }
    if (smsConsent && !e164) { setError("Add your mobile number to get text reveals."); setErrField("phone"); phoneRef.current?.focus(); return; }

    setSubmitting(true);
    try {
      const response = await submitLyraSignup({
        Name: firstName.trim(),
        Email: trimmedEmail,
        Phone: e164,
        Message: "Lyra Holiday Glow & Shop signup (Dec 10)",
        Source: SOURCE,
        "Offer Code": OFFER_CODE,
        "Treatment Interest": interests.join(", "),
        "SMS Consent": smsConsent,
        "Email Consent": emailConsent,
        "Consent Text Version": CONSENT_VERSION,
        website: honeypot,
      });
      setDone(true);
      try { trackLead(response, { form: "lyra" }); } catch { /* The signup has already succeeded. */ }
    } catch {
      setError("Sorry, we couldn't save your signup. Please try again, or call (941) 923-8990.");
    } finally {
      setSubmitting(false);
    }
  }

  if (done) {
    return (
      <div className={styles.success} ref={successRef} tabIndex={-1} role="status">
        <div className={styles.gift} aria-hidden="true"><Gift size={30} strokeWidth={1.6} /></div>
        <h2 className={styles.serif}>You’re on Harmony’s Christmas list!</h2>
        <p>Your first holiday reveal opens <strong>Monday, December 14</strong>. We’ll send it the way you chose.</p>
        <p>We’re so glad we met you at Lyra.</p>
        <div className={styles.successActions}>
          <a className={styles.btn} href={ONLINE_BOOKING_URL} target="_blank" rel="noopener noreferrer">Book a Consultation</a>
          {/* /christmas opens Dec 12; point it back there then. */}
          <Link className={styles.calendarLink} href="/">Explore Harmony Med Spa <ArrowRight size={16} aria-hidden="true" /></Link>
        </div>
        <p className={styles.fine}>Questions? Call <a href="tel:+19419238990">(941) 923-8990</a>, Mon–Fri 9–5.</p>
      </div>
    );
  }

  return (
    <form className={styles.form} onSubmit={onSubmit} noValidate aria-label="Join Harmony's holiday list" aria-busy={submitting}>
      <h2 className={styles.serif}>Join the holiday list</h2>
      <p className={styles.hint}>Share an email or a mobile number so we can send you each day’s reveal.</p>

      <div className={styles.field}>
      <label className={styles.label} htmlFor="lyra-first-name">First name <span>(optional)</span></label>
      <input className={styles.input} id="lyra-first-name" name="firstName" type="text" autoComplete="given-name" maxLength={60} value={firstName} onChange={(e) => setFirstName(e.target.value)} />
      </div>

      <div className={styles.field}>
      <label className={styles.label} htmlFor="lyra-email">Email</label>
      <input ref={emailRef} className={styles.input} id="lyra-email" name="email" type="email" autoComplete="email" inputMode="email" maxLength={120} value={email} aria-invalid={errField === "email" || undefined} aria-describedby={errField === "email" ? "lyra-error" : undefined} onChange={(e) => setEmail(e.target.value)} />
      </div>

      <div className={styles.field}>
      <label className={styles.label} htmlFor="lyra-phone">Mobile phone</label>
      <input ref={phoneRef} className={styles.input} id="lyra-phone" name="phone" type="tel" autoComplete="tel" inputMode="tel" placeholder="(941) 555-0123" maxLength={20} value={phone} aria-invalid={errField === "phone" || undefined} aria-describedby={errField === "phone" ? "lyra-error" : undefined} onChange={(e) => setPhone(e.target.value)} />
      </div>

      <fieldset className={styles.fieldset}>
        <legend className={styles.legend}>What are you curious about? <span>(optional)</span></legend>
        <div className={styles.chips}>
          {INTERESTS.map((item) => (
            <label key={item.value} className={styles.chip}>
              <input type="checkbox" name="interest" value={item.value} checked={interests.includes(item.value)} onChange={() => toggleInterest(item.value)} />
              <span>{item.label}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <label className={styles.consent} htmlFor="lyra-email-consent">
        <input type="checkbox" id="lyra-email-consent" name="emailConsent" checked={emailConsent} onChange={(e) => setEmailConsent(e.target.checked)} />
        <span>Yes, email me Harmony Med Spa’s 12 Days of Christmas reveals and occasional specials. Unsubscribe anytime.</span>
      </label>
      <label className={styles.consent} htmlFor="lyra-sms-consent">
        <input type="checkbox" id="lyra-sms-consent" name="smsConsent" checked={smsConsent} onChange={(e) => setSmsConsent(e.target.checked)} />
        <span>Yes, text me Harmony Med Spa’s 12 Days of Christmas reveals at the number above (about 1 message per day, Dec 14–25, plus occasional updates). Msg &amp; data rates may apply. Reply STOP to opt out, HELP for help. Consent is not a condition of purchase.</span>
      </label>

      <div className={styles.hp} aria-hidden="true">
        <label htmlFor="lyra-website">Website</label>
        <input id="lyra-website" name="website" type="text" tabIndex={-1} autoComplete="off" value={honeypot} onChange={(e) => setHoneypot(e.target.value)} />
      </div>

      <div id="lyra-error" className={styles.err} role="alert" aria-live="polite">{error}</div>
      <button className={styles.btn} type="submit" disabled={submitting}>
        {submitting ? <><span className={styles.spinner} aria-hidden="true" /> Saving…</> : <>Unlock the Calendar <ArrowRight size={18} aria-hidden="true" /></>}
      </button>

      <p className={styles.fine}>We’ll only contact you in the ways you choose above. Your details are used only to follow up about your signup. Specials and pricing are confirmed by Harmony each day; treatments require provider approval, and eligibility is determined at consultation. See our <Link href="/privacy-policy">Privacy Policy</Link>.</p>
    </form>
  );
}
