import { business, siteUrl } from "@/data/business";
import { images } from "@/data/images";
import { allTreatments } from "@/data/treatments";

/**
 * schema.org LocalBusiness data for search engines.
 * Uses only details supplied by the business — no ratings, reviews or coordinates.
 */
export function StructuredData() {
  const data = {
    "@context": "https://schema.org",
    "@type": "HealthAndBeautyBusiness",
    "@id": `${siteUrl}/#business`,
    name: business.fullName,
    alternateName: business.name,
    description:
      "Professional massage therapy by Bruna Nowasck in a private treatment space in Hanger Lane, West London. By appointment only.",
    url: siteUrl,
    telephone: business.phone.href.replace("tel:", ""),
    logo: `${siteUrl}${images.logo.src}`,
    image: [`${siteUrl}${images.hero.src}`, `${siteUrl}${images.treatmentRoom.src}`],
    address: {
      "@type": "PostalAddress",
      streetAddress: business.address.streetAddress,
      addressLocality: business.address.locality,
      postalCode: business.address.postcode,
      addressCountry: business.address.country,
    },
    hasMap: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(business.address.mapsQuery)}`,
    sameAs: [business.instagram.url],
    openingHoursSpecification: business.openingHours
      .filter((h) => h.opens && h.closes)
      .map((h) => ({
        "@type": "OpeningHoursSpecification",
        dayOfWeek: h.days.map((d) => `https://schema.org/${d}`),
        opens: h.opens,
        closes: h.closes,
      })),
    paymentAccepted: "Cash, Bank Transfer, Debit Card, Credit Card",
    currenciesAccepted: "GBP",
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Treatments",
      itemListElement: allTreatments.flatMap((t) =>
        t.options.map((o) => ({
          "@type": "Offer",
          name: `${t.name} – ${o.label}`,
          price: o.price.toFixed(2),
          priceCurrency: "GBP",
          itemOffered: { "@type": "Service", name: t.name, description: t.description },
        })),
      ),
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
