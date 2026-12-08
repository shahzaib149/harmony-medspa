import type { NextConfig } from "next";

// A production deployment must never silently ship without tracking IDs.
if (process.env.VERCEL_ENV === "production") {
  const required = [
    ["NEXT_PUBLIC_GA4_MEASUREMENT_ID", /^G-[A-Z0-9]+$/],
    ["NEXT_PUBLIC_GOOGLE_ADS_CONVERSION_ID", /^AW-\d+$/],
    ["NEXT_PUBLIC_GOOGLE_ADS_LEAD_SEND_TO", /^AW-\d+\/[A-Za-z0-9_-]+$/],
  ] as const;
  for (const [name, pattern] of required) {
    if (!pattern.test(process.env[name]?.trim() || "")) throw new Error(
      "Missing or invalid Production analytics environment variable: " + name,
    );
  }
}

const crmOrigin = "https://crm.harmonymedspafl.com";

const nextConfig: NextConfig = {
  turbopack: { root: process.cwd() },
  reactStrictMode: true,
  // Correct titles must arrive before initial/manual SPA page views.
  htmlLimitedBots: /.*/,
  images: {
    // Match the existing carousel's requested qualities; keep the optimizer allowlist explicit.
    qualities: [75, 85, 100],
    // Optimized copies of /public images rarely change; keep them cached for 31 days.
    minimumCacheTTL: 2678400,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "jwbngsdmdwaagpksyxxn.supabase.co",
        port: "",
        pathname: "/storage/v1/object/public/Blog%20Images/**",
        search: "",
      },
      // Harmony's approved Black Friday 2026 campaign assets and official logos (Hayden's handoff, Nov 20).
      {
        protocol: "https",
        hostname: "jwbngsdmdwaagpksyxxn.supabase.co",
        port: "",
        pathname: "/storage/v1/object/public/Black%20Friday%202026/**",
        search: "",
      },
      {
        protocol: "https",
        hostname: "jwbngsdmdwaagpksyxxn.supabase.co",
        port: "",
        pathname: "/storage/v1/object/public/Logos/**",
        search: "",
      },
      {
        protocol: "https",
        hostname: "fcpqllxxplkmrbxayeuo.supabase.co",
        port: "",
        pathname: "/**",
      },
    ],
  },
  async redirects() {
    return [
      // December 2026 cleanup: the Black Friday and November pages ended Nov 30. 301s keep old ads, emails
      // and indexed links alive (query strings such as gclid/utm pass through).
      { source: "/black-friday", destination: "/gift-cards", statusCode: 301 },
      { source: "/black-friday/:path*", destination: "/gift-cards", statusCode: 301 },
      { source: "/landing/black-friday", destination: "/gift-cards", statusCode: 301 },
      { source: "/landing/november-specials", destination: "/", statusCode: 301 },
      { source: "/landing/november-specials/:path*", destination: "/", statusCode: 301 },
      {
        source: "/:path*",
        has: [{ type: "host", value: "harmony-medspa.vercel.app" }],
        destination: "https://www.harmonymedspafl.com/:path*",
        permanent: true,
      },
      {
        // Keep CONFIG_REDIRECTED_BLOG_SLUGS in lib/blogs/redirects.ts in sync with blog redirects.
        source: "/blog/revivamask-recovery-mask-sarasota",
        destination: "/skincare",
        permanent: true,
      },
      {
        source: "/shop.html",
        destination: "/shop",
        statusCode: 301,
      },
      {
        source: "/blog/page-2",
        destination: "/blog?page=2",
        permanent: true,
      },
      {
        source: "/blog/page-3",
        destination: "/blog?page=3",
        permanent: true,
      },
      {
        source: "/landing/advanced-skin-and-wellness-treatments.html",
        destination: "/landing/advanced-skin-and-wellness-treatments",
        permanent: true,
      },
      {
        source: "/dashboard",
        destination: crmOrigin,
        permanent: false,
      },
      {
        source: "/dashboard/:path*",
        destination: `${crmOrigin}/:path*`,
        permanent: false,
      },
      {
        source: "/specials",
        destination: "https://mailchi.mp/harmonymedspafl/monthly-specials",
        permanent: false,
      },
      {
        source: "/learn-more",
        destination: "https://mailchi.mp/harmonymedspafl/newsletter-opt-in",
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
