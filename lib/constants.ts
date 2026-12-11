export const SITE_NAME = "Harmony Med Spa";

export const ADDRESS_STREET = "2184 Gulf Gate Dr.";
export const ADDRESS_CITY = "Sarasota";
export const ADDRESS_REGION = "FL";
export const ADDRESS_POSTAL_CODE = "34231";
export const ADDRESS_COUNTRY = "US";
export const ADDRESS_LINE_1 = ADDRESS_STREET;
export const ADDRESS_LINE_2 = `${ADDRESS_CITY}, ${ADDRESS_REGION} ${ADDRESS_POSTAL_CODE}`;

export const PHONE_DISPLAY = "(941) 923-8990";
export const PHONE_TEL = "9419238990";
export const FAX_DISPLAY = "(941) 923-9024";
export const FAX_TEL = "9419239024";

export const WEEKDAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];
// Weekday hours, 24-hour clock. Saturday and Sunday are closed. Awaiting client
// confirmation before these are used in structured data.
export const OPENING_TIME = "09:00";
export const CLOSING_TIME = "17:00";
export const WEEKDAY_HOURS_DISPLAY = "9:00am to 5:00pm";

// Pin of the Google Business Profile listing (from GOOGLE_MAPS_BUSINESS_URL, !3d/!4d).
// Awaiting client confirmation before use in structured data.
export const GEO_LATITUDE = 27.2585249;
export const GEO_LONGITUDE = -82.5174315;

export const AREA_SERVED = ["Sarasota County, FL", "Manatee County, FL", "Charlotte County, FL"];
export const LOGO_PATH = "/images/logo-transparent.png";

export const ONLINE_BOOKING_URL =
  "https://na02.patientnow.com/a/HARMONYMEDSPA/OnlineBooking.aspx?rwg_token=AFd1xnFT_kHlHeWFNIXMwAf3TLK1AxeHVlcMQ61FZdPxWhFYciZL0fRt3UMK2zrvrLi7F1GTDI4HCRPGl127Ac2dGDOiiEMlnA%3D%3D";

export const CONTACT_WEBHOOK_URL = "https://hook.us2.make.com/mj8bga3ohgj6l7l0fe35f1mqktlfob7a";
// Lyra Event Signup (Dec 2026), Make scenario 7355260. Set in Vercel/.env.local; never Speed to Lead.
export const LYRA_EVENT_WEBHOOK_URL = process.env.NEXT_PUBLIC_LYRA_EVENT_WEBHOOK_URL?.trim() || "";
// 12 Days of Christmas signup (Dec 2026), Make scenario 7386262 "12 Days Signup 2026". Set in Vercel; never Speed to Lead.
export const XMAS_SIGNUP_WEBHOOK_URL = process.env.NEXT_PUBLIC_XMAS_SIGNUP_WEBHOOK_URL?.trim() || "";
// Gift Card Request (2026), Make scenario 7108868. Separate from Speed to Lead on purpose.
export const GIFT_CARD_WEBHOOK_URL = "https://hook.us2.make.com/w8rmwb84i1vzhsyoddp4irogwkc26uoy";

export const RXPHOTO_GALLERY_URL =
  "https://harmonymedfl.wpenginepowered.com/before-and-after/?iframe=iframe";

export const GOOGLE_MAPS_LOCATION_URL =
  "https://www.google.com/maps/search/?api=1&query=Harmony%20Med%20Spa%2C%202184%20Gulf%20Gate%20Dr%2C%20Sarasota%2C%20FL%2034231";

export const FACEBOOK_URL = "https://www.facebook.com/harmonymedspaLLC";
export const GOOGLE_MAPS_BUSINESS_URL =
  "https://www.google.com/maps/place/Harmony+Med+Spa/@27.269775,-82.503067,16z/data=!4m6!3m5!1s0x88c341675072d051:0x57ec31e9ba2b5cac!8m2!3d27.2585249!4d-82.5174315!16s%2Fg%2F11rq0klc9m?hl=en-US&entry=ttu&g_ep=EgoyMDI2MDcyOS4wIKXMDSoASAFQAw%3D%3D";
export const INSTAGRAM_URL = "https://www.instagram.com/harmony_medspafl/";
export const TWITTER_X_URL = "https://x.com/i/flow/login?redirect_after_login=%2Fharmonymedspafl";
export const YELP_URL = "https://www.yelp.com/biz/harmony-med-spa-sarasota";
