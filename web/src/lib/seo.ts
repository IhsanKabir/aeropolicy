const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://faredecode.com";

/**
 * Generate BreadcrumbList JSON-LD structured data.
 * Google uses this for breadcrumb-style rich snippets in search results.
 */
export function breadcrumbJsonLd(
  items: Array<{ name: string; href: string }>
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: `${BASE_URL}${item.href}`,
    })),
  };
}

/**
 * Organization JSON-LD for the homepage.
 */
export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "FareDecode",
    url: BASE_URL,
    logo: `${BASE_URL}/icon.svg`,
    description:
      "Structured, verified airline policy data: ADM rules, name change fees, refund policies, cancellation terms, airport taxes, and fare penalties.",
    sameAs: [],
  };
}

/**
 * WebSite JSON-LD with SearchAction for sitelinks search box.
 */
export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "FareDecode",
    url: BASE_URL,
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: `${BASE_URL}/airlines?q={search_term_string}`,
      },
      "query-input": "required name=search_term_string",
    },
  };
}

/**
 * Generate canonical URL for a path.
 */
export function canonicalUrl(path: string) {
  return `${BASE_URL}${path}`;
}
