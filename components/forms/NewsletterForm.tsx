"use client";

import Link from "next/link";
import { FormEvent, useRef, useState } from "react";
import { trackLead } from "@/lib/analytics";
import { CONSENT_TEXT_VERSION, submitLead } from "@/lib/submitLead";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type Status = "idle" | "submitting" | "success" | "error";

export default function NewsletterForm() {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [smsOptIn, setSmsOptIn] = useState(false);
  const [emailError, setEmailError] = useState("");
  const [status, setStatus] = useState<Status>("idle");

  const submitting = useRef(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting.current) return;
    if (status === "submitting" || status === "success") return;

    if (!email.trim()) {
      setEmailError("Email is required.");
      return;
    }

    if (!EMAIL_PATTERN.test(email.trim())) {
      setEmailError("Enter a valid email address.");
      return;
    }

    if (smsOptIn && phone.replace(/\D/g, "").length < 10) {
      setEmailError("Enter your mobile number to get texts, or untick the text box.");
      return;
    }

    setEmailError("");
    submitting.current = true;
    setStatus("submitting");

    try {
      const response = await submitLead({
        name: `${firstName.trim()} ${lastName.trim()}`.trim(),
        email,
        phone: smsOptIn ? phone : "",
        message: "Newsletter opt-in",
        source: "Newsletter Signup Form",
        treatmentInterest: "Newsletter",
        emailConsent: true,
        smsConsent: smsOptIn,
        consentTextVersion: CONSENT_TEXT_VERSION
      });
      trackLead(response);

      setFirstName("");
      setLastName("");
      setEmail("");
      setPhone("");
      setSmsOptIn(false);
      setStatus("success");
    } catch {
      setStatus("error");
    } finally {
      submitting.current = false;
    }
  }

  if (status === "success") {
    return (
      <p className="learn-more-success w-[min(320px,100%)] mt-[23px] mb-0 mx-auto text-center text-[length:15px] leading-[1.45] font-normal">
        Thank you! You&apos;re on the list — check your inbox for your $50 offer.
      </p>
    );
  }

  return (
    <form
      className="learn-more-form grid gap-[21px] w-[min(320px,100%)] mt-[23px] mb-0 mx-auto [&_label]:grid [&_label]:gap-[8px] [&_label]:text-[length:14px] [&_label]:font-bold [&_input]:h-[33px] [&_input]:[border:1px_solid_#c9c9c9] [&_input]:bg-[#fff] [&_input]:text-[#333] [&_input]:[font:inherit] [&_input]:text-[length:14px]! [&_select]:h-[33px] [&_select]:[border:1px_solid_#c9c9c9] [&_select]:bg-[#fff] [&_select]:text-[#333] [&_select]:[font:inherit] [&_select]:text-[length:14px]! [&_input]:w-full [&_input]:py-0 [&_input]:px-[9px] [&_p]:mt-[-13px] [&_p]:mb-0 [&_p]:mx-0 [&_p]:text-[#566274] [&_p]:text-[length:10px] [&_p]:leading-[1.35] [&_p_a]:text-[#008ad8] [&_p_a]:underline [&_button]:min-h-[48px] [&_button]:mt-[1px] [&_button]:border-0 [&_button]:rounded-[14px] [&_button]:bg-[#242424] [&_button]:text-[#fff] [&_button]:[font:inherit] [&_button]:text-[length:16px]! [&_button]:font-normal! [&_button]:cursor-pointer"
      onSubmit={handleSubmit}
      noValidate
    >
      <label>
        <span>First Name</span>
        <input type="text" name="firstName" value={firstName} onChange={(event) => setFirstName(event.target.value)} />
      </label>
      <label>
        <span>Last Name</span>
        <input type="text" name="lastName" value={lastName} onChange={(event) => setLastName(event.target.value)} />
      </label>
      <label>
        <span>Email Address</span>
        <input type="email" name="email" value={email} onChange={(event) => setEmail(event.target.value)} />
      </label>
      <label>
        <span>Mobile Number (for texts)</span>
        <div className="learn-more-phone-input grid grid-cols-[55px_1fr] [&_select]:[border-right:0] [&_select]:pl-[8px]">
          <select name="country" aria-label="Country code" defaultValue="US">
            <option value="US">US</option>
          </select>
          <input
            type="tel"
            name="phone"
            placeholder="+1"
            aria-label="SMS phone number"
            value={phone}
            onChange={(event) => setPhone(event.target.value)}
          />
        </div>
      </label>
      <label className="flex! flex-row! items-start gap-[8px]! font-normal! [&_input]:h-[16px]! [&_input]:w-[16px]! [&_input]:mt-[2px] [&_input]:shrink-0 [&_input]:p-0!">
        <input type="checkbox" name="smsOptIn" checked={smsOptIn} onChange={(event) => setSmsOptIn(event.target.checked)} />
        <span className="font-normal!">Text me Harmony offers and updates (optional)</span>
      </label>
      {emailError ? <p className="learn-more-error text-[#c0392b]! text-[length:12px]!">{emailError}</p> : null}
      {status === "error" ? (
        <p className="learn-more-error text-[#c0392b]! text-[length:12px]!">Something went wrong. Please try again or call us at (941) 923-8990.</p>
      ) : null}
      <p>
        By checking the box, you agree to receive recurring marketing texts from Harmony Med Spa at the number above. Message frequency varies. Msg &amp; data rates may apply. Consent is not a condition of purchase. Reply HELP for help, STOP to opt out. We&apos;ll email you offers and updates; unsubscribe anytime. See our <Link href="/privacy-policy">Privacy Policy</Link>.
      </p>
      <button type="submit" disabled={status === "submitting"}>
        {status === "submitting" ? "Joining..." : "Join our Newsletter"}
      </button>
    </form>
  );
}
