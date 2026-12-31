import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { airlines, getAirlineBySlug, getAllAirlineSlugs } from "@/data/airlines";
import { getPoliciesForAirline } from "@/data/policies";
import { POLICY_TYPES } from "@/lib/types";
import { AdUnit } from "@/components/monetization/AdSense";
import { FlightSearchCTA } from "@/components/monetization/AffiliateLinks";
import { breadcrumbJsonLd, canonicalUrl } from "@/lib/seo";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getAllAirlineSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const airline = getAirlineBySlug(slug);
  if (!airline) return { title: "Airline Not Found" };

  return {
    title: `${airline.name} Policies — ADM, Refund, Name Change, Cancellation`,
    description: `Complete ${airline.name} (${airline.iataCode}) policy guide: ADM rules, name change fees, refund policy, cancellation terms, baggage allowances, and booking rules. Verified data from official sources.`,
    alternates: { canonical: canonicalUrl(`/airlines/${slug}`) },
  };
}

export default async function AirlinePage({ params }: Props) {
  const { slug } = await params;
  const airline = getAirlineBySlug(slug);
  if (!airline) notFound();

  const policies = getPoliciesForAirline(slug);
  const availableTypes = POLICY_TYPES.filter((pt) =>
    airline.policyTypes.includes(pt.slug)
  );

  // JSON-LD structured data for SEO
  const pageUrl = canonicalUrl(`/airlines/${slug}`);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: `${airline.name} Airline Policies`,
    description: `Complete policy guide for ${airline.name} (${airline.iataCode})`,
    dateModified: airline.lastVerified,
    url: pageUrl,
    author: { "@type": "Organization", name: "FareDecode" },
    publisher: { "@type": "Organization", name: "FareDecode" },
  };

  const breadcrumbs = breadcrumbJsonLd([
    { name: "Home", href: "/" },
    { name: "Airlines", href: "/airlines" },
    { name: airline.name, href: `/airlines/${slug}` },
  ]);

  // Build FAQ from real policy data — targets featured snippets
  const faqEntries: Array<{ q: string; a: string }> = [];
  for (const pt of availableTypes) {
    const typePolicies = policies.filter((p) => p.policyType === pt.slug);
    if (typePolicies.length === 0) continue;

    const summary = typePolicies
      .slice(0, 3)
      .map((p) => {
        const fee =
          p.penaltyAmount != null
            ? ` (${p.penaltyCurrency ?? "USD"} ${p.penaltyAmount})`
            : "";
        return `${p.title}${fee}`;
      })
      .join("; ");

    faqEntries.push({
      q: `What is ${airline.name}'s ${pt.label.toLowerCase()} policy?`,
      a: `${airline.name} ${pt.label.toLowerCase()} rules include: ${summary}. See the full details on FareDecode.`,
    });
  }

  const faqJsonLd =
    faqEntries.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqEntries.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
        }
      : null;

  return (
    <div className="space-y-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbs) }}
      />
      {faqJsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
        />
      )}

      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-sm text-muted">
        <Link href="/" className="hover:text-foreground">Home</Link>
        <span>/</span>
        <Link href="/airlines" className="hover:text-foreground">Airlines</Link>
        <span>/</span>
        <span className="text-foreground font-medium">{airline.name}</span>
      </nav>

      {/* Header */}
      <div className="flex items-start gap-4">
        <div className="flex h-16 w-16 items-center justify-center rounded-xl bg-accent-light text-accent font-bold text-xl shrink-0">
          {airline.iataCode}
        </div>
        <div>
          <h1 className="text-3xl font-bold">{airline.name}</h1>
          <p className="text-muted mt-1">
            {airline.iataCode} &middot; {airline.country} &middot; {airline.region}
          </p>
          <p className="text-xs text-muted mt-1">
            Last verified: {airline.lastVerified}
          </p>
        </div>
      </div>

      {/* Policy Type Navigation */}
      <div className="flex flex-wrap gap-2">
        {availableTypes.map((pt) => {
          const count = policies.filter((p) => p.policyType === pt.slug).length;
          return (
            <Link
              key={pt.slug}
              href={`/airlines/${slug}/${pt.slug}`}
              className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-surface px-3 py-2 text-sm hover:border-accent/30 hover:shadow-sm transition-all"
            >
              <span>{pt.icon}</span>
              <span>{pt.label}</span>
              {count > 0 && (
                <span className="ml-1 rounded-full bg-accent-light text-accent px-1.5 py-0.5 text-xs font-medium">
                  {count}
                </span>
              )}
            </Link>
          );
        })}
      </div>

      {/* Flight Search Affiliate CTA */}
      <FlightSearchCTA airlineName={airline.name} iataCode={airline.iataCode} />

      {/* Ad Unit — top of content */}
      <AdUnit slot="airline-top" format="horizontal" className="my-4" />

      {/* All Policies Summary */}
      {policies.length > 0 ? (
        <div className="space-y-4">
          <h2 className="text-xl font-semibold">Policy Overview</h2>
          {availableTypes.map((pt) => {
            const typePolicies = policies.filter((p) => p.policyType === pt.slug);
            if (typePolicies.length === 0) return null;

            return (
              <div key={pt.slug} className="rounded-xl border border-border bg-surface">
                <div className="border-b border-border px-5 py-3">
                  <Link
                    href={`/airlines/${slug}/${pt.slug}`}
                    className="flex items-center gap-2 font-semibold hover:text-accent transition-colors"
                  >
                    <span>{pt.icon}</span>
                    {pt.label}
                    <span className="text-xs text-muted font-normal">
                      ({typePolicies.length} {typePolicies.length === 1 ? "rule" : "rules"})
                    </span>
                  </Link>
                </div>
                <div className="divide-y divide-border">
                  {typePolicies.map((rule) => (
                    <div key={rule.id} className="px-5 py-4">
                      <h3 className="font-medium">{rule.title}</h3>
                      <p className="text-sm text-muted mt-1">{rule.description}</p>
                      <div className="mt-2 flex flex-wrap gap-2">
                        {rule.penaltyAmount != null && (
                          <span className="inline-flex items-center rounded-md bg-red-50 px-2 py-1 text-xs font-medium text-red-700">
                            {rule.penaltyCurrency} {rule.penaltyAmount}
                          </span>
                        )}
                        {rule.penaltyType && (
                          <span className="inline-flex items-center rounded-md bg-gray-100 px-2 py-1 text-xs text-gray-600">
                            {rule.penaltyType.replace("_", " ")}
                          </span>
                        )}
                        {rule.timeWindow && (
                          <span className="inline-flex items-center rounded-md bg-blue-50 px-2 py-1 text-xs text-blue-700">
                            {rule.timeWindow}
                          </span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="rounded-xl border border-border bg-surface p-8 text-center">
          <p className="text-muted">
            Detailed policy rules for {airline.name} are being processed.
            Check back soon or{" "}
            <Link href="/airlines" className="text-accent hover:underline">
              browse other airlines
            </Link>.
          </p>
        </div>
      )}

      {/* FAQ — matches FAQPage schema, visible for E-E-A-T */}
      {faqEntries.length > 0 && (
        <section>
          <h2 className="text-xl font-semibold mb-4">Frequently Asked Questions</h2>
          <div className="space-y-4">
            {faqEntries.map((f, i) => (
              <details key={i} className="group rounded-xl border border-border bg-surface">
                <summary className="cursor-pointer px-5 py-4 font-medium hover:text-accent transition-colors">
                  {f.q}
                </summary>
                <div className="px-5 pb-4 text-sm text-muted leading-relaxed">
                  {f.a}
                </div>
              </details>
            ))}
          </div>
        </section>
      )}

      {/* Ad Unit — bottom of content */}
      <AdUnit slot="airline-bottom" format="rectangle" className="my-4" />

      {/* Related Airlines */}
      <section>
        <h2 className="text-lg font-semibold mb-3">Other {airline.region} Airlines</h2>
        <div className="flex flex-wrap gap-2">
          {airlines
            .filter((a) => a.region === airline.region && a.slug !== airline.slug)
            .map((a) => (
              <Link
                key={a.slug}
                href={`/airlines/${a.slug}`}
                className="inline-flex items-center gap-1.5 rounded-lg border border-border px-3 py-1.5 text-sm hover:border-accent/30 transition-colors"
              >
                <span className="font-mono text-accent font-semibold">{a.iataCode}</span>
                {a.name}
              </Link>
            ))}
        </div>
      </section>
    </div>
  );
}
