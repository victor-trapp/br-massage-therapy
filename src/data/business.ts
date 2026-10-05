/**
 * Business details for BR Massage Therapy.
 *
 * Edit this file to update contact details, address, opening hours or
 * payment methods. Everything on the site (including structured data for
 * search engines) reads from here.
 */

/**
 * The public URL of the site, used for canonical links, social sharing
 * images, the sitemap and structured data.
 *
 * On Vercel (production and previews) this is always the real domain, so the
 * *.vercel.app address is never used as the canonical URL. NEXT_PUBLIC_SITE_URL
 * can override it if the domain ever changes. Locally it falls back to
 * localhost.
 */
const productionUrl = "https://brmassagetherapy.co.uk";

export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL ? productionUrl : "http://localhost:3000")
).replace(/\/$/, "");

export const business = {
  name: "BR Massage Therapy",
  fullName: "BR Massage Therapy by Bruna Nowasck",
  therapist: "Bruna Nowasck",
  area: "Hanger Lane, West London",

  phone: {
    display: "+44 7493 435599",
    href: "tel:+447493435599",
  },

  /** Digits only, international format without the leading "+". */
  whatsappNumber: "447493435599",

  instagram: {
    handle: "@brmassagetherapy_",
    url: "https://www.instagram.com/brmassagetherapy_/",
  },

  address: {
    lines: [
      "BR Massage Therapy",
      "100 Hanger Lane",
      "K T Summit House",
      "First Floor, Room 7",
      "London W5 1EZ",
    ],
    /** Used for the Google Maps directions link. */
    mapsQuery: "K T Summit House, 100 Hanger Lane, London W5 1EZ",
    streetAddress: "First Floor, Room 7, K T Summit House, 100 Hanger Lane",
    locality: "London",
    postcode: "W5 1EZ",
    country: "GB",
  },

  travel: [
    "Approximately two minutes’ walk from Hanger Lane Underground Station.",
    "Free parking behind the building, accessed via Brunswick Road.",
  ],

  /** Shown on the site. `opens`/`closes` are 24-hour times for search engines. */
  openingHours: [
    {
      label: "Monday–Friday",
      hours: "12 noon–8pm",
      days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "12:00",
      closes: "20:00",
    },
    {
      label: "Saturday",
      hours: "10am–6pm",
      days: ["Saturday"],
      opens: "10:00",
      closes: "18:00",
    },
    { label: "Sunday", hours: "Closed", days: ["Sunday"] },
  ] as OpeningHours[],
  openingHoursNote: "By appointment only.",

  paymentMethods: ["Cash", "Bank transfer", "Debit and credit cards"],
} as const;

export type OpeningHours = {
  label: string;
  hours: string;
  days: string[];
  opens?: string;
  closes?: string;
};

export const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
  business.address.mapsQuery,
)}`;

/** Builds a WhatsApp link with a pre-filled (URL-encoded) draft message. */
export function whatsappLink(treatment?: string): string {
  const message = treatment
    ? `Hello Bruna, I’d like to enquire about ${treatment}. Could you let me know your availability?`
    : "Hello Bruna, I’d like to enquire about booking a treatment. Could you let me know your availability?";
  return `https://wa.me/${business.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const navigation = [
  { label: "Treatments", href: "#treatments" },
  { label: "About me", href: "#about" },
  { label: "Reviews", href: "#reviews" },
  { label: "Find Us", href: "#find-us" },
] as const;
