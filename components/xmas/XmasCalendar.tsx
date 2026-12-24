"use client";

import { useMemo, useRef, useState, type FormEvent } from "react";
import { trackLead } from "@/lib/analytics";
import { PHONE_DISPLAY } from "@/lib/constants";
import { HOLIDAY_HOURS_TEXT } from "@/lib/data/holidayHours";
import { formatUsPhoneE164, submitLeadPayload } from "@/lib/submitLead";
import type { CalendarView, DoorView, OfferView } from "@/lib/xmas/types";
import styles from "./Xmas.module.css";

const cents = (v: number) => Math.round(v * 100) / 100;
/** Whole dollars without decimals, otherwise two decimals. */
export const money = (v: number) => "$" + cents(v).toLocaleString("en-US", { minimumFractionDigits: cents(v) % 1 ? 2 : 0, maximumFractionDigits: 2 });
export const money2 = (v: number) => "$" + cents(v).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const reducedMotion = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function doorLabel(door: DoorView) {
  if (door.state === "today") return "Open today";
  if (door.state === "past") return "Ended";
  return `Opens Dec ${door.date}`;
}

export default function XmasCalendar({ view }: { view: CalendarView }) {
  const [selected, setSelected] = useState<number | null>(view.openDay);
  const panel = useRef<HTMLDivElement>(null);
  const door = selected ? view.doors[selected - 1] : null;

  const choose = (day: number) => {
    setSelected(day);
    window.requestAnimationFrame(() => panel.current?.scrollIntoView({ behavior: reducedMotion() ? "auto" : "smooth", block: "nearest" }));
  };

  return (
    <>
      <div className={styles.cab} role="group" aria-label="Advent calendar, December 14 to 25" id="xmas-calendar">
        {view.doors.map((d) => (
          <button key={d.day} type="button" className={`${styles.door} ${styles[d.state]}`} aria-expanded={selected === d.day} aria-controls="xmas-panel"
            aria-label={`Day ${d.day}, December ${d.date}, ${doorLabel(d)}`} onClick={() => choose(d.day)}>
            <span className={styles.tag}>
              <span className={styles.n}>{d.day}</span>
              <span className={styles.d}>Dec {d.date} · {d.weekday.slice(0, 3)}</span>
            </span>
            <span className={styles.s}>{doorLabel(d)}</span>
          </button>
        ))}
      </div>
      <div id="xmas-panel" ref={panel} className={styles.panel} aria-live="polite">
        {!door ? (
          <><h2 className={styles.h2}>The first gift opens December 14</h2><p>Tap a drawer to see when it opens. Join the list below to get a reminder each morning.</p></>
        ) : door.state === "locked" ? (
          <><h2 className={styles.h2}>Day {door.day} opens December {door.date}</h2><p>This gift is a surprise until 12:00 AM ET that day.</p></>
        ) : door.state === "past" ? (
          <><p className={styles.note}>Day {door.day} · {door.weekday}, December {door.date}</p><h2 className={styles.h2}>{door.title}</h2>
            <p><strong>This offer ended December {door.date} at 11:59 PM ET.</strong></p></>
        ) : view.offer ? (
          <OfferPanel key={view.offer.day} offer={view.offer} preview={view.preview} />
        ) : null}
      </div>
    </>
  );
}

function PriceCard({ label, price, regular }: { label: string; price: number; regular?: number }) {
  return (
    <div className={styles.price}>
      <div className={styles.r}>{label}</div>
      <div className={styles.v}>{money(price)}</div>
      {regular ? <><div className={styles.r}>Regular {money(regular)}</div><div className={styles.save}>You save {money2(regular - price)}</div></> : null}
    </div>
  );
}

function OfferPanel({ offer, preview }: { offer: OfferView; preview: boolean }) {
  const [area, setArea] = useState(0);
  const [option, setOption] = useState(0);
  const bundles = offer.bundles?.filter((b) => !b.soldOut) ?? [];
  const [bundle, setBundle] = useState(bundles[0]?.value ?? "");
  const areaRow = offer.areas?.[area];

  return (
    <>
      <p className={styles.note}>Day {offer.day} · {offer.weekday}, December {offer.date}</p>
      <h2 className={styles.h2}>{offer.title}</h2>
      <p>{offer.subtitle}</p>
      {offer.closedNotice ? <p className={styles.notice}>{offer.closedNotice}</p> : null}

      {offer.kind === "areas" && offer.areas && areaRow ? (
        <>
          {offer.featureFirstArea ? (
            <details className={styles.details}>
              <summary>Other treatment areas ({offer.areas.length - 1})</summary>
              <AreaSelect offer={offer} area={area} setArea={setArea} />
            </details>
          ) : <AreaSelect offer={offer} area={area} setArea={setArea} />}
          <div className={styles.prices}>
            <AreaCard label="Nonmember" row={areaRow} price={areaRow[2]} />
            <AreaCard label="Member" row={areaRow} price={areaRow[3]} />
          </div>
          {offer.areaNote ? <p className={styles.note}>{offer.areaNote}</p> : null}
        </>
      ) : null}

      {offer.kind === "fixed" && offer.options ? (
        <>
          <div className={styles.prices}>
            <PriceCard label="Nonmember" price={offer.options[0].nonmember} regular={offer.options[0].regular} />
            <PriceCard label="Member" price={offer.options[0].member} regular={offer.options[0].regular} />
          </div>
          {offer.options.length > 1 ? (
            <details className={styles.details} open={offer.day === 12}>
              <summary>{offer.optionsHeading}</summary>
              <div className={styles.tableWrap}>
                <table className={styles.table}>
                  <thead><tr><th>Package</th><th className={styles.num}>Regular</th><th className={styles.num}>Nonmember</th><th className={styles.num}>Member</th><th className={styles.num}>Savings</th></tr></thead>
                  <tbody>{offer.options.slice(1).map((o) => (
                    <tr key={o.value}><td>{o.label}</td><td className={styles.num}>{money(o.regular)}</td><td className={styles.num}>{money(o.nonmember)}</td><td className={styles.num}>{money(o.member)}</td>
                      <td className={styles.num}>{money2(o.regular - o.nonmember)} / {money2(o.regular - o.member)}</td></tr>
                  ))}</tbody>
                </table>
              </div>
            </details>
          ) : null}
        </>
      ) : null}

      {offer.kind === "bundles" && offer.bundles && offer.bundlePrice ? (
        <>
          <div className={styles.prices}>
            <PriceCard label="Nonmember" price={offer.bundlePrice.nonmember} />
            <PriceCard label="Member" price={offer.bundlePrice.member} />
          </div>
          <details className={styles.details} open>
            <summary>Choose your bundle</summary>
            <div className={styles.tableWrap}>
              <table className={styles.table}>
                <thead><tr><th>Bundle</th><th>Products</th><th className={styles.num}>Retail value</th><th className={styles.num}>Nonmember saves</th><th className={styles.num}>Member saves</th></tr></thead>
                <tbody>{offer.bundles.map((b) => (
                  <tr key={b.value}><td>{b.label}{b.soldOut ? <strong className={styles.soldOut}> Sold out</strong> : null}</td><td>{b.contents}</td>
                    <td className={styles.num}>{money2(b.retail)}</td><td className={styles.num}>{money2(b.retail - offer.bundlePrice!.nonmember)}</td><td className={styles.num}>{money2(b.retail - offer.bundlePrice!.member)}</td></tr>
                ))}</tbody>
              </table>
            </div>
          </details>
        </>
      ) : null}

      {offer.kind === "vip" && offer.vipTiers ? (
        <div className={styles.prices}>
          {offer.vipTiers.map((t) => (
            <div key={t.label} className={styles.price}><div className={styles.r}>{t.label}</div><div className={styles.v}>{money(t.monthly)}<small>/mo</small></div></div>
          ))}
        </div>
      ) : null}

      {offer.gifts ? (
        <div className={styles.gifts}>
          <h3 className={styles.h3}>Choose one travel-size gift</h3>
          <div className={styles.giftCols}>
            {offer.gifts.map((g) => (
              <div key={g.brand}><h4>{g.brand}</h4><ul>{g.items.map((item) => <li key={item}>{item}</li>)}</ul></div>
            ))}
          </div>
        </div>
      ) : null}

      <ul className={styles.terms}>
        {offer.notes.map((n) => <li key={n}>{n}</li>)}
        <li>{offer.finePrint}</li>
      </ul>

      <RequestForm offer={offer} preview={preview} area={area} option={option} setOption={setOption} bundle={bundle} setBundle={setBundle} bundles={bundles} />
    </>
  );
}

function AreaSelect({ offer, area, setArea }: { offer: OfferView; area: number; setArea: (n: number) => void }) {
  return (
    <div className={styles.field}>
      <label className={styles.label} htmlFor="xmas-area">Treatment area</label>
      <select id="xmas-area" className={styles.input} value={area} onChange={(e) => setArea(Number(e.target.value))}>
        {offer.areas!.map((r, i) => <option key={r[0]} value={i}>{r[0]} · regular {money(r[1])}</option>)}
      </select>
    </div>
  );
}

function AreaCard({ label, row, price }: { label: string; row: [string, number, number, number]; price: number }) {
  return (
    <div className={styles.price}>
      <div className={styles.r}>{label} · {row[0]}</div>
      <div className={styles.v}>{money2(price)}</div>
      <div className={styles.r}>Regular {money2(row[1])}</div>
      <div className={styles.save}>You save {money2(row[1] - price)}</div>
    </div>
  );
}

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

type FormProps = {
  offer: OfferView; preview: boolean; area: number; option: number; setOption: (n: number) => void;
  bundle: string; setBundle: (v: string) => void; bundles: NonNullable<OfferView["bundles"]>;
};

function RequestForm({ offer, preview, area, option, setOption, bundle, setBundle, bundles }: FormProps) {
  const [first, setFirst] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [member, setMember] = useState<"no" | "yes">("no");
  const [emailConsent, setEmailConsent] = useState(false);
  const [smsConsent, setSmsConsent] = useState(false);
  const [honeypot, setHoneypot] = useState("");
  const [gift, setGift] = useState("");
  const [error, setError] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "done">("idle");
  const busy = useRef(false);
  const isMember = member === "yes";

  const summary = useMemo(() => {
    if (offer.kind === "areas" && offer.areas) {
      const row = offer.areas[area];
      return { option: row[0], price: money2(isMember ? row[3] : row[2]) };
    }
    if (offer.kind === "bundles" && offer.bundlePrice) {
      const b = bundles.find((x) => x.value === bundle);
      return { option: b ? b.label : "none available", price: money(isMember ? offer.bundlePrice.member : offer.bundlePrice.nonmember) };
    }
    if (offer.kind === "vip") return { option: `new VIP Beauty Bank enrollment${gift ? `, gift: ${gift}` : ""}`, price: "from $159/mo" };
    const o = offer.options![option] ?? offer.options![0];
    return { option: o.label, price: money(isMember ? o.member : o.nonmember) };
  }, [offer, area, option, bundle, bundles, gift, isMember]);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy.current || honeypot || status === "done") return;
    setError("");
    if (preview) return setError("Preview only: requests are switched off on review links.");
    if (!first.trim()) return setError("Please enter your first name.");
    if (!EMAIL.test(email.trim())) return setError("Please enter a valid email address.");
    if (formatUsPhoneE164(phone).length !== 12) return setError("Please enter a 10-digit US mobile number.");
    if (offer.kind === "bundles" && !bundles.length) return setError("Every bundle is sold out. Please call us.");
    if (offer.gifts && !gift) return setError("Please choose your travel-size gift.");
    busy.current = true;
    setStatus("sending");
    try {
      const response = await submitLeadPayload({
        Name: first.trim(),
        Email: email.trim(),
        Phone: formatUsPhoneE164(phone),
        Source: "12 Days of Christmas",
        Status: "New",
        "Offer Code": `XMAS26-D${String(offer.day).padStart(2, "0")}`,
        "Treatment Interest": offer.treatmentInterest,
        Message: `Day ${offer.day} ${offer.title} · option: ${summary.option} · member: ${isMember ? "Y" : "N"} · price shown: ${summary.price}`,
        "SMS Consent": smsConsent,
        "Email Consent": emailConsent,
        "SMS Sent Status": smsConsent ? "Pending" : "Not Requested",
        "Email Sent Status": "Pending",
        "Page URL": window.location.href,
        "Landing URL": "/christmas",
        "Lead Created At": new Date().toISOString(),
      });
      setStatus("done");
      try { trackLead(response, { form: "xmas", day: String(offer.day) }); } catch { /* The request has already been saved. */ }
    } catch {
      setStatus("idle");
      setError(`Sorry, we couldn't send your request. Please try again, or call ${PHONE_DISPLAY}.`);
    } finally {
      busy.current = false;
    }
  }

  if (status === "done") return <div className={styles.ok} role="status"><strong>{offer.successMessage}</strong></div>;

  return (
    <form className={styles.form} onSubmit={onSubmit} noValidate aria-label={`Request Day ${offer.day}: ${offer.title}`}>
      <h3 className={styles.h3}>Request this offer</h3>
      <div className={styles.hp} aria-hidden="true">
        <label htmlFor="xmas-website">Leave this blank</label>
        <input id="xmas-website" name="website" tabIndex={-1} autoComplete="off" value={honeypot} onChange={(e) => setHoneypot(e.target.value)} />
      </div>
      <div className={styles.field}><label className={styles.label} htmlFor="xmas-first">First name</label>
        <input id="xmas-first" className={styles.input} autoComplete="given-name" maxLength={60} value={first} onChange={(e) => setFirst(e.target.value)} /></div>
      <div className={styles.field}><label className={styles.label} htmlFor="xmas-email">Email</label>
        <input id="xmas-email" className={styles.input} type="email" autoComplete="email" inputMode="email" maxLength={120} value={email} onChange={(e) => setEmail(e.target.value)} /></div>
      <div className={styles.field}><label className={styles.label} htmlFor="xmas-phone">Mobile phone</label>
        <input id="xmas-phone" className={styles.input} type="tel" autoComplete="tel" inputMode="tel" maxLength={20} value={phone} onChange={(e) => setPhone(e.target.value)} /></div>
      <div className={styles.field}><label className={styles.label} htmlFor="xmas-member">Membership</label>
        <select id="xmas-member" className={styles.input} value={member} onChange={(e) => setMember(e.target.value as "no" | "yes")}>
          <option value="no">I’m not a member yet</option><option value="yes">I’m a Harmony member</option>
        </select></div>
      {offer.kind === "bundles" ? (
        <div className={styles.field}><label className={styles.label} htmlFor="xmas-bundle">Bundle</label>
          <select id="xmas-bundle" className={styles.input} value={bundle} onChange={(e) => setBundle(e.target.value)}>
            {bundles.map((b) => <option key={b.value} value={b.value}>{b.label}</option>)}
          </select></div>
      ) : null}
      {offer.kind === "fixed" && offer.options && offer.options.length > 1 ? (
        <div className={styles.field}><label className={styles.label} htmlFor="xmas-option">Package</label>
          <select id="xmas-option" className={styles.input} value={option} onChange={(e) => setOption(Number(e.target.value))}>
            {offer.options.map((o, i) => <option key={o.value} value={i}>{o.label}</option>)}
          </select></div>
      ) : null}
      {offer.gifts ? (
        <div className={styles.field}><label className={styles.label} htmlFor="xmas-gift">Travel-size gift</label>
          <select id="xmas-gift" className={styles.input} value={gift} onChange={(e) => setGift(e.target.value)}>
            <option value="">Choose your gift</option>
            {offer.gifts.map((g) => (
              <optgroup key={g.brand} label={g.brand}>{g.items.map((item) => <option key={item} value={`${g.brand} ${item}`}>{item}</option>)}</optgroup>
            ))}
          </select></div>
      ) : null}
      {offer.kind === "areas" ? <p className={styles.note}>Area: <strong>{summary.option}</strong> (change it above)</p> : null}
      <p className={styles.note}>Price shown for you: <strong>{summary.price}</strong></p>
      <label className={styles.chk}><input type="checkbox" checked={emailConsent} onChange={(e) => setEmailConsent(e.target.checked)} /> <span>Email me Harmony promotions. Optional.</span></label>
      <label className={styles.chk}><input type="checkbox" checked={smsConsent} onChange={(e) => setSmsConsent(e.target.checked)} /> <span>Text me Harmony promotions. Optional. Msg &amp; data rates may apply. Reply STOP to opt out.</span></label>
      <div className={styles.err} role="alert" aria-live="polite">{error}</div>
      <button className={styles.btn} type="submit" disabled={status === "sending"}>{status === "sending" ? "Sending…" : "Send my request"}</button>
      <p className={styles.note}>This is a request, not a purchase. Our team will confirm price, availability and eligibility{offer.closedNotice ? `. ${offer.closedNotice}` : " during office hours."}</p>
      <p className={styles.note}><strong>Holiday hours:</strong> {HOLIDAY_HOURS_TEXT}. Regular hours Mon–Fri 9 AM–5 PM.</p>
    </form>
  );
}
