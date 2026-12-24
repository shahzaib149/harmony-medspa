// Run: npm run test:xmas. Pure Node test: the date gate and price math, no browser, no network.
import { test } from "node:test";
import assert from "node:assert/strict";
import { xmasState } from "../../lib/xmas/calendar";
import { buildCalendarView, offerForDay } from "../../lib/xmas/offers.server";

const at = (iso: string) => Date.parse(iso);
const cases: [string, string, number | null][] = [
  ["Dec 13 23:59:59 ET", "2026-12-13T23:59:59-05:00", null],
  ["Dec 14 00:00:00 ET", "2026-12-14T00:00:00-05:00", 1],
  ["Dec 19 12:00 ET", "2026-12-19T12:00:00-05:00", 6],
  ["Dec 20 00:00 ET", "2026-12-20T00:00:00-05:00", 7],
  ["Dec 25 23:59 ET", "2026-12-25T23:59:00-05:00", 12],
  ["Dec 26 00:00 ET", "2026-12-26T00:00:00-05:00", null],
];

/** Every number in the payload except day/date counters. */
function numbersIn(value: unknown, out = new Set<number>()): Set<number> {
  if (typeof value === "number") out.add(value);
  else if (Array.isArray(value)) value.forEach((v) => numbersIn(v, out));
  else if (value && typeof value === "object") for (const [k, v] of Object.entries(value)) if (!["day", "date", "openDay"].includes(k)) numbersIn(v, out);
  return out;
}

/** Every price string that belongs to `day` (nonmember/member/regular of every option, area and bundle). */
function pricesOf(day: number): number[] {
  const o = offerForDay(day);
  const nums: number[] = [];
  o.options?.forEach((x) => nums.push(x.nonmember, x.member));
  o.areas?.forEach((a) => nums.push(a[2], a[3]));
  if (o.bundlePrice) nums.push(o.bundlePrice.nonmember, o.bundlePrice.member);
  o.vipTiers?.forEach((t) => nums.push(t.monthly));
  return nums;
}

for (const [label, iso, openDay] of cases) {
  test(`date gate: ${label}`, () => {
    const state = xmasState(at(iso));
    assert.equal(state.day, openDay);
    const view = buildCalendarView(state);
    const payload = JSON.stringify(view);
    assert.equal(view.offer?.day ?? null, openDay);
    for (let day = 1; day <= 12; day++) {
      const isFuture = state.phase === "teaser" || (state.phase === "open" && day > (openDay ?? 0));
      if (!isFuture) continue;
      assert.equal(view.doors[day - 1].title, undefined, `future day ${day} title leaked`);
      assert.ok(!payload.includes(offerForDay(day).title), `future day ${day} title in payload`);
      // A future day may share a number with today; only flag prices today does not use.
      const todays = openDay ? numbersIn(offerForDay(openDay)) : new Set<number>();
      const shown = numbersIn(view);
      for (const p of pricesOf(day)) if (!todays.has(p)) assert.ok(!shown.has(p), `future day ${day} price ${p} in payload`);
    }
    if (state.phase === "teaser") assert.equal(view.offer, null);
    if (state.phase === "ended") { assert.equal(view.offer, null); assert.equal(view.signupOpen, false); }
  });
}

test("Day 11 shows Christmas Eve hours and the next reply date", () => {
  const offer = offerForDay(11);
  assert.equal(offer.date, 24);
  assert.match(offer.closedNotice ?? "", /9 AM–12 PM/);
  assert.match(offer.closedNotice ?? "", /Monday, Dec 28/);
  assert.match(offer.successMessage, /Monday, Dec 28/);
});

test("Day 7 $150 absent before Dec 20 00:00 ET", () => {
  for (const iso of ["2026-12-10T12:00:00-05:00", "2026-12-19T23:59:59-05:00"]) {
    const view = buildCalendarView(xmasState(at(iso)));
    assert.ok(!numbersIn(view).has(150) && !JSON.stringify(view).includes("$150"), iso);
  }
  assert.ok(numbersIn(buildCalendarView(xmasState(at("2026-12-20T00:00:00-05:00")))).has(150));
});

const LHR: [string, number, number, number][] = [["Abdomen",1020,816,765],["Back",2550,2040,1912.50],["Bikini",892.50,714,669.38],["Breast",510,408,382.50],["Buttocks",1020,816,765],["Cheeks",1020,816,765],["Chest",2500,2000,1875],["Chin",510,408,382.50],["Entire Arm with Hand",2040,1632,1530],["Entire Leg with Feet",2550,2040,1912.50],["Feet",510,408,382.50],["Fingers/Toes",1020,816,765],["Forearms",1530,1224,1147.50],["Hands",510,408,382.50],["Lip",510,408,382.50],["Lower Leg",1500,1200,1125],["Thighs",1500,1200,1125],["Underarms",750,600,562.50],["Upper Arm",1530,1224,1147.50]];
const IPL: [string, number, number, number][] = [["Full Face",1326,1127.10,1060.80],["Forearms",816,693.60,652.80],["Full Arms",1377,1170.45,1101.60],["Full Back",1530,1300.50,1224],["Full Chest",1173,997.05,938.40],["Full Legs",2040,1734,1632],["Hands",612,520.20,489.60],["Individual Spot",408,346.80,326.40],["Neck",816,693.60,652.80],["Partial Face",1020,867,816]];
const money2 = (v: number) => "$" + (Math.round(v * 100) / 100).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

test("price math: LHR (Day 6) matches the approved table, savings to 2 decimals", () => {
  assert.deepEqual(offerForDay(6).areas, LHR);
  assert.equal(money2(892.50 - 714), "$178.50");
  assert.equal(money2(892.50 - 669.38), "$223.12");
  for (const [, reg, nm, mb] of LHR) {
    assert.ok(Math.abs(nm - reg * 0.8) < 0.01, `LHR nonmember 20% ${reg}`);
    assert.ok(Math.abs(mb - reg * 0.75) < 0.01, `LHR member 25% ${reg}`);
  }
});

test("price math: IPL (Day 8) matches the approved table, Full Face first", () => {
  assert.deepEqual(offerForDay(8).areas, IPL);
  assert.equal(offerForDay(8).areas![0][0], "Full Face");
  for (const [, reg, nm, mb] of IPL) {
    assert.ok(Math.abs(nm - reg * 0.85) < 0.01, `IPL nonmember 15% ${reg}`);
    assert.ok(Math.abs(mb - reg * 0.8) < 0.01, `IPL member 20% ${reg}`);
  }
  assert.equal(money2(1326 - 1127.10), "$198.90");
  assert.equal(money2(1326 - 1060.80), "$265.20");
});

test("fixed offers match the approved prices", () => {
  const expect: Record<number, [number, number, number]> = { 1: [714, 639, 614], 3: [2305.20, 1999, 1899], 4: [408, 329, 299], 5: [600, 525, 475], 9: [1632, 1532, 1432], 11: [290.70, 249, 229], 12: [1836, 1699, 1599] };
  for (const [day, [reg, nm, mb]] of Object.entries(expect)) {
    const o = offerForDay(Number(day)).options![0];
    assert.deepEqual([o.regular, o.nonmember, o.member], [reg, nm, mb], `day ${day}`);
  }
  assert.deepEqual(offerForDay(12).options!.slice(1).map((o) => [o.regular, o.nonmember, o.member]), [[2346, 2209, 2109], [3468, 3331, 3231], [3978, 3841, 3741]]);
  assert.deepEqual(offerForDay(3).options![1].nonmember, 2459);
  assert.equal(money2(1836 - 1699), "$137.00");
  assert.equal(money2(1836 - 1599), "$237.00");
  assert.match(offerForDay(1).finePrint, /valid for 365 days from purchase/);
  assert.ok(!JSON.stringify(Array.from({ length: 12 }, (_, i) => offerForDay(i + 1))).includes("March 31"));
});

test("Day 10 offers the six approved travel-size gifts, only on Day 10", () => {
  assert.deepEqual(offerForDay(10).gifts, [
    { brand: "Revision Skincare", items: ["CMT Post-Procedure Cream", "DermProtect Barrier Defense", "Brightening Facial Wash", "D.E.J. Daily Boosting Serum"] },
    { brand: "Skinbetter Science", items: ["Even Intensive Skin Tone Correcting Serum", "Alto Advanced Defense and Repair Serum"] },
  ]);
  assert.match(offerForDay(10).notes.join(" "), /Regular membership dues apply/);
  for (let day = 1; day <= 12; day++) if (day !== 10) assert.equal(offerForDay(day).gifts, undefined);
});
