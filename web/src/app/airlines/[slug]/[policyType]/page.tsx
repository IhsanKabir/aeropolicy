import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getAirlineBySlug, getAllAirlineSlugs } from "@/data/airlines";
import { getPoliciesByType } from "@/data/policies";
import { getBaggageByAirline } from "@/data/baggage";
import type { AirlineBaggage } from "@/data/baggage";
import { POLICY_TYPES } from "@/lib/types";
import type { PolicyTypeName } from "@/lib/types";
import { AdUnit } from "@/components/monetization/AdSense";
import { FlightSearchCTA, LuggageAffiliate, TravelInsuranceCTA, TravelAccessoriesCTA, BookingPartnerStrip } from "@/components/monetization/AffiliateLinks";
import { breadcrumbJsonLd, canonicalUrl } from "@/lib/seo";

interface Props {
  params: Promise<{ slug: string; policyType: string }>;
}

export async function generateStaticParams() {
  const params: { slug: string; policyType: string }[] = [];
  for (const slug of getAllAirlineSlugs()) {
    const airline = getAirlineBySlug(slug);
    if (!airline) continue;
    for (const pt of airline.policyTypes) {
      params.push({ slug, policyType: pt });
    }
  }
  return params;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug, policyType } = await params;
  const airline = getAirlineBySlug(slug);
  const pt = POLICY_TYPES.find((p) => p.slug === policyType);
  if (!airline || !pt) return { title: "Not Found" };

  const canonical = canonicalUrl(`/airlines/${slug}/${policyType}`);

  if (policyType === "baggage") {
    const baggage = getBaggageByAirline(slug);
    return {
      title: `${airline.name} Baggage Allowance ${airline.lastVerified.slice(0, 4)} — Carry-On & Checked Bag Fees`,
      description: `${airline.name} (${airline.iataCode}) baggage allowance by cabin class: carry-on size ${baggage?.carryOn.dimensionsCm ?? ""}, checked bag limits, overweight fees, and fare family differences. Updated ${airline.lastVerified}.`,
      alternates: { canonical },
    };
  }

  return {
    title: `${airline.name} ${pt.label} — Fees, Rules & Conditions`,
    description: `${airline.name} (${airline.iataCode}) ${pt.label.toLowerCase()}: fees, conditions, timeframes, and exceptions. Verified data from official airline publications.`,
    alternates: { canonical },
  };
}

export default async function PolicyTypePage({ params }: Props) {
  const { slug, policyType } = await params;
  const airline = getAirlineBySlug(slug);
  const pt = POLICY_TYPES.find((p) => p.slug === policyType);
  if (!airline || !pt) notFound();

  const policies = getPoliciesByType(slug, policyType);
  const baggage = policyType === "baggage" ? getBaggageByAirline(slug) : undefined;

  // FAQ JSON-LD for rich snippets
  const faqItems = policies.map((p) => ({
    "@type": "Question",
    name: p.title,
    acceptedAnswer: {
      "@type": "Answer",
      text: p.description,
    },
  }));

  const breadcrumbs = breadcrumbJsonLd([
    { name: "Home", href: "/" },
    { name: "Airlines", href: "/airlines" },
    { name: airline.name, href: `/airlines/${slug}` },
    { name: pt.label, href: `/airlines/${slug}/${policyType}` },
  ]);

  // Enhanced JSON-LD for baggage pages
  const pageUrl = canonicalUrl(`/airlines/${slug}/${policyType}`);

  const jsonLd = baggage
    ? {
        "@context": "https://schema.org",
        "@type": "Article",
        headline: `${airline.name} Baggage Allowance ${airline.lastVerified.slice(0, 4)}`,
        description: `Carry-on and checked baggage allowances for ${airline.name} by cabin class and fare type`,
        dateModified: airline.lastVerified,
        url: pageUrl,
        author: { "@type": "Organization", name: "FareDecode" },
        publisher: { "@type": "Organization", name: "FareDecode" },
      }
    : {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: faqItems,
      };

  return (
    <div className="space-y-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbs) }}
      />
      {(faqItems.length > 0 || baggage) && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      )}

      {/* Breadcrumb */}
      <nav className="flex flex-wrap items-center gap-2 text-sm text-muted">
        <Link href="/" className="hover:text-foreground">Home</Link>
        <span>/</span>
        <Link href="/airlines" className="hover:text-foreground">Airlines</Link>
        <span>/</span>
        <Link href={`/airlines/${slug}`} className="hover:text-foreground">{airline.name}</Link>
        <span>/</span>
        <span className="text-foreground font-medium">{pt.label}</span>
      </nav>

      {/* Header */}
      <div>
        <div className="flex items-center gap-3 mb-2">
          <span className="text-3xl">{pt.icon}</span>
          <h1 className="text-3xl font-bold">
            {airline.name} {baggage ? `Baggage Allowance ${airline.lastVerified.slice(0, 4)}` : pt.label}
          </h1>
        </div>
        <p className="text-muted">
          {airline.iataCode} &middot; {baggage ? `${baggage.baggageSystem === "piece" ? "Piece" : "Weight"} concept airline` : pt.description}
        </p>
        <p className="text-xs text-muted mt-1">
          Last verified: {airline.lastVerified}
        </p>
      </div>

      {/* Ad Unit — top */}
      <AdUnit slot="policy-top" format="horizontal" className="my-2" />

      {/* Structured Baggage Data */}
      {baggage && <BaggageSection baggage={baggage} airlineName={airline.name} />}

      {/* Luggage affiliate on baggage pages */}
      {baggage && (
        <LuggageAffiliate cabinSize={baggage.carryOn.dimensionsCm} />
      )}

      {/* Travel accessories on baggage pages */}
      {baggage && <TravelAccessoriesCTA />}

      {/* Travel insurance CTA on cancellation/refund pages */}
      {(policyType === "cancellation" || policyType === "refund") && (
        <TravelInsuranceCTA />
      )}

      {/* Policy Rules (shown below baggage tables if both exist, or as main content) */}
      {policies.length > 0 ? (
        <div className="space-y-4">
          {baggage && <h2 className="text-xl font-bold">Additional Baggage Policy Details</h2>}
          {policies.map((rule) => (
            <article
              key={rule.id}
              className="rounded-xl border border-border bg-surface overflow-hidden"
            >
              <div className="px-5 py-4">
                <h2 className="text-lg font-semibold">{rule.title}</h2>
                <p className="text-sm text-muted mt-2 leading-relaxed">{rule.description}</p>

                {/* Penalty Info */}
                {(rule.penaltyAmount != null || rule.penaltyType) && (
                  <div className="mt-4 rounded-lg bg-red-50 border border-red-100 px-4 py-3">
                    <p className="text-sm font-medium text-red-800">Penalty</p>
                    <div className="flex flex-wrap gap-3 mt-1">
                      {rule.penaltyAmount != null && (
                        <span className="text-sm text-red-700">
                          {rule.penaltyCurrency} {rule.penaltyAmount}
                        </span>
                      )}
                      {rule.penaltyType && (
                        <span className="text-sm text-red-600 capitalize">
                          {rule.penaltyType.replace("_", " ")}
                        </span>
                      )}
                    </div>
                  </div>
                )}

                {/* Conditions */}
                {rule.conditions.length > 0 && (
                  <div className="mt-4">
                    <p className="text-xs font-semibold uppercase tracking-wider text-muted mb-2">Conditions</p>
                    <ul className="space-y-1">
                      {rule.conditions.map((c, i) => (
                        <li key={i} className="flex items-start gap-2 text-sm">
                          <span className="text-accent mt-0.5">&#8226;</span>
                          {c}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Time Window */}
                {rule.timeWindow && (
                  <div className="mt-3 flex items-center gap-2 text-sm">
                    <span className="text-blue-600 font-medium">Timeframe:</span>
                    <span>{rule.timeWindow}</span>
                  </div>
                )}

                {/* Exceptions */}
                {(rule.exceptions?.length ?? 0) > 0 && (
                  <div className="mt-4">
                    <p className="text-xs font-semibold uppercase tracking-wider text-muted mb-2">Exceptions</p>
                    <ul className="space-y-1">
                      {rule.exceptions?.map((e, i) => (
                        <li key={i} className="flex items-start gap-2 text-sm text-orange-700">
                          <span className="mt-0.5">&#9888;</span>
                          {e}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Source */}
                {(rule.sourceDocument || rule.sourceUrl) && (
                  <div className="mt-4 pt-3 border-t border-border">
                    <p className="text-xs text-muted">
                      Source:{" "}
                      {rule.sourceUrl ? (
                        <a href={rule.sourceUrl} target="_blank" rel="noopener noreferrer" className="underline hover:text-foreground">
                          {rule.sourceDocument || rule.sourceUrl}
                        </a>
                      ) : (
                        rule.sourceDocument
                      )}
                      {rule.confidence && (
                        <span className="ml-2">
                          &middot; Confidence: {Math.round(rule.confidence * 100)}%
                        </span>
                      )}
                    </p>
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="rounded-xl border border-border bg-surface p-8 text-center">
          <p className="text-muted">
            Detailed {pt.label.toLowerCase()} data for {airline.name} is being processed.
          </p>
        </div>
      )}

      {/* Flight Search CTA */}
      <FlightSearchCTA airlineName={airline.name} iataCode={airline.iataCode} />

      {/* Multi-partner booking comparison */}
      <BookingPartnerStrip airlineName={airline.name} iataCode={airline.iataCode} />

      {/* Ad Unit — bottom */}
      <AdUnit slot="policy-bottom" format="rectangle" className="my-2" />

      {/* Other Policy Types for This Airline */}
      <section>
        <h2 className="text-lg font-semibold mb-3">Other {airline.name} Policies</h2>
        <div className="flex flex-wrap gap-2">
          {POLICY_TYPES.filter(
            (p) => airline.policyTypes.includes(p.slug) && p.slug !== (policyType as PolicyTypeName)
          ).map((p) => (
            <Link
              key={p.slug}
              href={`/airlines/${slug}/${p.slug}`}
              className="inline-flex items-center gap-1.5 rounded-lg border border-border px-3 py-1.5 text-sm hover:border-accent/30 transition-colors"
            >
              <span>{p.icon}</span>
              {p.label}
            </Link>
          ))}
        </div>
      </section>

      {/* Compare CTA */}
      <div className="rounded-xl border border-accent/20 bg-accent-light/50 p-5">
        <p className="font-medium">Compare {pt.label} across airlines</p>
        <p className="text-sm text-muted mt-1">
          See how {airline.name}&apos;s {pt.label.toLowerCase()} compares to other airlines.
        </p>
        <Link
          href={`/compare/${policyType}`}
          className="inline-block mt-3 rounded-lg bg-accent px-4 py-2 text-sm font-medium text-white hover:bg-accent/90 transition-colors"
        >
          View Comparison &rarr;
        </Link>
      </div>
    </div>
  );
}

/* ── Structured Baggage Section ─────────────────────────────── */

function BaggageSection({
  baggage,
  airlineName,
}: {
  baggage: AirlineBaggage;
  airlineName: string;
}) {
  const cabinLabels = { economy: "Economy", business: "Business", first: "First" } as const;
  const cabins = [...new Set(baggage.allowances.map((a) => a.cabin))] as Array<
    "economy" | "business" | "first"
  >;

  return (
    <div className="space-y-8">
      {/* Carry-On Quick Summary */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-border bg-surface p-4 text-center">
          <p className="text-xs text-muted uppercase tracking-wider mb-1">Carry-On Size</p>
          <p className="text-lg font-bold text-accent">{baggage.carryOn.dimensionsCm}</p>
          <p className="text-xs text-muted">{baggage.carryOn.dimensionsIn} in</p>
        </div>
        <div className="rounded-xl border border-border bg-surface p-4 text-center">
          <p className="text-xs text-muted uppercase tracking-wider mb-1">Carry-On Weight</p>
          <p className="text-lg font-bold text-accent">{baggage.carryOn.weightKg} kg</p>
          <p className="text-xs text-muted">{baggage.carryOn.weightLb} lb</p>
        </div>
        <div className="rounded-xl border border-border bg-surface p-4 text-center">
          <p className="text-xs text-muted uppercase tracking-wider mb-1">Personal Item</p>
          <p className="text-lg font-bold text-accent">{baggage.carryOn.personalItem ? "Yes" : "No"}</p>
          {baggage.carryOn.personalItemDimensions && (
            <p className="text-xs text-muted">{baggage.carryOn.personalItemDimensions}</p>
          )}
        </div>
      </div>

      {/* Checked Baggage Allowance Table */}
      <section>
        <h2 className="text-xl font-bold mb-1">Checked Baggage Allowance</h2>
        <p className="text-xs text-muted mb-4">
          {baggage.baggageSystem === "piece" ? "Piece concept" : "Weight concept"} &middot; Allowances vary by fare family and cabin class
        </p>
        <div className="overflow-x-auto rounded-xl border border-border">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-surface border-b border-border">
                <th className="px-4 py-2.5 text-left font-semibold">Cabin / Fare</th>
                <th className="px-3 py-2.5 text-center font-semibold">Free Bags</th>
                <th className="px-3 py-2.5 text-center font-semibold">Weight Limit</th>
                {baggage.baggageSystem === "weight" && (
                  <th className="px-3 py-2.5 text-center font-semibold">Total Allowance</th>
                )}
                <th className="px-3 py-2.5 text-center font-semibold">Extra Bag Fee</th>
              </tr>
            </thead>
            <tbody>
              {cabins.map((cabin) => {
                const cabinAllowances = baggage.allowances.filter((a) => a.cabin === cabin);
                return cabinAllowances.map((a, idx) => (
                  <tr
                    key={`${cabin}-${idx}`}
                    className="border-b border-border last:border-0 hover:bg-surface/80"
                  >
                    {idx === 0 ? (
                      <td className="px-4 py-2.5 font-medium align-top" rowSpan={cabinAllowances.length}>
                        <span className={`inline-block rounded px-2 py-0.5 text-xs font-semibold mr-2 ${
                          cabin === "first" ? "bg-amber-100 text-amber-800" :
                          cabin === "business" ? "bg-blue-100 text-blue-800" :
                          "bg-gray-100 text-gray-800"
                        }`}>
                          {cabinLabels[cabin]}
                        </span>
                        {a.fareFamily && <span className="text-muted text-xs">{a.fareFamily}</span>}
                      </td>
                    ) : (
                      <td className="px-4 py-2.5">
                        {a.fareFamily && <span className="text-muted text-xs ml-16">{a.fareFamily}</span>}
                      </td>
                    )}
                    <td className="px-3 py-2.5 text-center">
                      {a.checkedBags === 0 ? (
                        <span className="text-red-600 font-medium">None</span>
                      ) : (
                        <span className="font-semibold">{a.checkedBags} {a.checkedBags === 1 ? "bag" : "bags"}</span>
                      )}
                    </td>
                    <td className="px-3 py-2.5 text-center">
                      {a.checkedWeightKg > 0 ? (
                        <span>{a.checkedWeightKg} kg ({a.checkedWeightLb} lb) each</span>
                      ) : (
                        <span className="text-muted">—</span>
                      )}
                    </td>
                    {baggage.baggageSystem === "weight" && (
                      <td className="px-3 py-2.5 text-center">
                        {a.totalWeightKg ? (
                          <span className="font-semibold text-accent">{a.totalWeightKg} kg total</span>
                        ) : (
                          <span className="text-muted">—</span>
                        )}
                      </td>
                    )}
                    <td className="px-3 py-2.5 text-center">
                      {a.extraBagFee ? (
                        <span className="text-orange-700 text-xs">{a.extraBagFee}</span>
                      ) : (
                        <span className="text-muted text-xs">Per route</span>
                      )}
                    </td>
                  </tr>
                ));
              })}
            </tbody>
          </table>
        </div>
      </section>

      {/* Overweight & Oversize Fees */}
      {(baggage.overweightFees.length > 0 || baggage.oversizeFees.length > 0) && (
        <section className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {baggage.overweightFees.length > 0 && (
            <div className="rounded-xl border border-border bg-surface p-5">
              <h3 className="font-semibold mb-3">Overweight Fees</h3>
              <div className="space-y-2">
                {baggage.overweightFees.map((f, i) => (
                  <div key={i} className="flex justify-between items-center text-sm">
                    <span className="text-muted">{f.weightRangeKg}</span>
                    <span className="font-medium text-red-700">{f.currency} {f.fee}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
          {baggage.oversizeFees.length > 0 && (
            <div className="rounded-xl border border-border bg-surface p-5">
              <h3 className="font-semibold mb-3">Oversize Fees</h3>
              <div className="space-y-2">
                {baggage.oversizeFees.map((f, i) => (
                  <div key={i} className="flex justify-between items-center text-sm">
                    <span className="text-muted">{f.dimensionRange}</span>
                    <span className="font-medium text-red-700">{f.currency} {f.fee}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </section>
      )}

      {/* Additional Info */}
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="rounded-xl border border-border bg-surface p-5">
          <h3 className="font-semibold mb-2">Infant Baggage</h3>
          <p className="text-sm text-muted">{baggage.infantAllowance}</p>
        </div>
        <div className="rounded-xl border border-border bg-surface p-5">
          <h3 className="font-semibold mb-2">Sports Equipment</h3>
          <p className="text-sm text-muted">{baggage.sportEquipmentNote}</p>
        </div>
      </section>

      {/* SEO Content */}
      <section className="rounded-xl border border-border bg-surface p-6">
        <h2 className="text-lg font-bold mb-3">About {airlineName} Baggage Policy</h2>
        <div className="space-y-2 text-sm text-muted leading-relaxed">
          <p>
            {airlineName} uses a <strong className="text-foreground">{baggage.baggageSystem} concept</strong> for
            baggage allowances{baggage.baggageSystem === "piece"
              ? ", meaning each passenger receives a set number of bags with per-piece weight limits"
              : ", meaning the total weight of all bags combined determines the allowance"}.
            Allowances vary by cabin class and fare family.
          </p>
          <p>
            Carry-on baggage must not exceed <strong className="text-foreground">{baggage.carryOn.dimensionsCm} cm</strong> ({baggage.carryOn.dimensionsIn} in)
            and <strong className="text-foreground">{baggage.carryOn.weightKg} kg</strong> ({baggage.carryOn.weightLb} lb).
            {baggage.carryOn.personalItem
              ? ` A personal item (${baggage.carryOn.personalItemDimensions?.toLowerCase() ?? "small bag"}) is allowed in addition to the carry-on.`
              : " No separate personal item is included beyond the carry-on allowance."}
          </p>
        </div>
      </section>
    </div>
  );
}
