import { business } from "@/lib/brand";
import { site } from "@/site.config";

const base = business.url.replace(/\/$/, "");

/**
 * LocalBusiness JSON-LD. Strong signal for local "junk removal near me" search.
 * Used site-wide in the root layout; city pages pass their name as areaServed.
 */
export function localBusinessSchema(city?: string) {
  const r = site.seo.aggregateRating;
  const hasRating = Boolean(r.ratingValue && r.reviewCount);

  return {
    "@context": "https://schema.org",
    "@type": "HomeAndConstructionBusiness",
    name: business.name,
    image: `${base}${site.seo.ogImage}`,
    "@id": base,
    url: base,
    telephone: business.phoneHref,
    email: business.email,
    priceRange: "$$",
    description: business.description,
    address: {
      "@type": "PostalAddress",
      addressLocality: city ?? business.baseCity,
      addressRegion: business.region,
      addressCountry: "US",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: business.geo.lat,
      longitude: business.geo.lng,
    },
    areaServed: business.serviceArea.map((name) => ({
      "@type": "City",
      name: `${name}, ${business.region}`,
    })),
    openingHours: business.openingHoursSchema,
    // Catalog of services — helps Google understand what the business offers.
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: `${business.serviceNoun} Services`,
      itemListElement: site.home.services.items.map((s) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: s.title,
          description: s.blurb,
          url: `${base}/services/${s.slug}`,
        },
      })),
    },
    // Only emitted when REAL numbers are supplied in site.config.ts.
    ...(hasRating
      ? {
          aggregateRating: {
            "@type": "AggregateRating",
            ratingValue: r.ratingValue,
            reviewCount: r.reviewCount,
          },
        }
      : {}),
    ...(business.googleBusinessUrl ? { hasMap: business.googleBusinessUrl } : {}),
    sameAs: [business.facebookUrl, business.instagramUrl, business.googleBusinessUrl].filter(Boolean),
  };
}

/** Service JSON-LD for a single /services/<slug> landing page. */
export function serviceSchema(name: string, description: string, slug: string) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    description,
    serviceType: name,
    url: `${base}/services/${slug}`,
    provider: {
      "@type": "HomeAndConstructionBusiness",
      name: business.name,
      telephone: business.phoneHref,
      url: base,
    },
    areaServed: business.serviceArea.map((n) => ({ "@type": "City", name: `${n}, ${business.region}` })),
  };
}

/** BreadcrumbList JSON-LD. Pass [{name, path}] from home down to the page. */
export function breadcrumbSchema(trail: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: trail.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: `${base}${item.path}`,
    })),
  };
}

/** Renders a JSON-LD <script> tag. */
export function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
