/**
 * December 2026 gift card bonus. Client-approved facts only:
 * 10% bonus on gift card purchases over $100, December 1–31, 2026; the bonus is for
 * regular-priced services and skincare; it can't be combined with other promotions;
 * purchased gift card funds never expire. Never state an expiry for the bonus credit.
 */

export const GIFT_CARD_BONUS_RATE = 0.1;
/** The bonus applies to purchases strictly over this amount. */
export const GIFT_CARD_BONUS_OVER = 100;

/** America/New_York. Start inclusive; end exclusive (= after Dec 31 2026 23:59 ET). */
export const GIFT_CARD_BONUS_WINDOW = {
  startsAt: "2026-12-01T00:00:00-05:00",
  endsAt: "2027-01-01T00:00:00-05:00",
} as const;

export function giftCardBonusActive(now: number = Date.now()): boolean {
  return now >= Date.parse(GIFT_CARD_BONUS_WINDOW.startsAt) && now < Date.parse(GIFT_CARD_BONUS_WINDOW.endsAt);
}

export function giftCardBonusFor(amount: number): number {
  return amount > GIFT_CARD_BONUS_OVER ? Math.round(amount * GIFT_CARD_BONUS_RATE * 100) / 100 : 0;
}

export const giftCardBonusCopy = {
  eyebrow: "December 1–31",
  title: "Give a gift card, get a 10% bonus",
  sub: "Gift card purchases over $100 receive a 10% bonus through December 31.",
  smallPrint:
    "Gift cards over $100 purchased December 1–31, 2026 receive complimentary bonus credit equal to 10% of the purchase amount. Purchased gift-card funds never expire. Bonus credit is promotional, subject to separately disclosed redemption terms, valid for regular-priced services and skincare only, and cannot be combined with other promotional discounts. Gift cards cannot be used to purchase gift cards.",
  minimumNote: "Gift card purchases over $100 receive a 10% bonus through December 31.",
} as const;

export const giftCardBonusFaq = {
  question: "Is there a December gift card bonus?",
  answer:
    "Yes. From December 1–31, 2026, gift card purchases over $100 receive a 10% bonus. The bonus is for regular-priced services and skincare and can't be combined with other promotions. Purchased gift card funds never expire.",
} as const;
