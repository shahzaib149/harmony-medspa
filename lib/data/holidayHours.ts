export const HOLIDAY_HOURS = [
  { date: "Thu, Dec 24", hours: "9 AM–12 PM" },
  { date: "Fri, Dec 25", hours: "Closed" },
  { date: "Thu, Dec 31", hours: "Closed" },
] as const;

export const HOLIDAY_HOURS_TEXT = HOLIDAY_HOURS.map(({ date, hours }) => `${date} ${hours}`).join(" · ");
export const HOLIDAY_HOURS_LINE = "Holiday hours: " + HOLIDAY_HOURS_TEXT;
export const HOLIDAY_REPLY_NOTE = "Requests sent while we're closed are answered the next business day.";
export const HOLIDAY_HOURS_ENDS_AT = "2027-01-01T00:00:00-05:00";

export function holidayHoursActive(now = Date.now()) {
  return now < Date.parse(HOLIDAY_HOURS_ENDS_AT);
}
