import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { POLICY_TYPES } from "@/lib/types";
import { getAllPoliciesByType } from "@/data/policies";
import { airlines } from "@/data/airlines";
import { breadcrumbJsonLd, canonicalUrl } from "@/lib/seo";

interface Props {
  params: Promise<{ policyType: string }>;
}

export async function generateStaticParams() {
  return POLICY_TYPES.map((pt) => ({ policyType: pt.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { policyType } = await params;
  const pt = POLICY_TYPES.find((p) => p.slug === policyType);
  if (!pt) return { title: "Not Found" };

  return {
    title: `${pt.label} Comparison — All Airlines`,
    description: `Compare ${pt.label.toLowerCase()} across airlines: fees, conditions, timeframes, and penalties side by side.`,
    alternates: { canonical: canonicalUrl(`/compare/${policyType}`) },
  };
}

export default async function ComparisonPage({ params }: Props) {
  const { policyType } = await params;
  const pt = POLICY_TYPES.find((p) => p.slug === policyType);
  if (!pt) notFound();

  const policies = getAllPoliciesByType(policyType);

  // Group by airline
  const byAirline: Record<string, typeof policies> = {};
  for (const p of policies) {
    if (!byAirline[p.airlineSlug]) byAirline[p.airlineSlug] = [];
    byAirline[p.airlineSlug].push(p);
  }

  const breadcrumbs = breadcrumbJsonLd([
    { name: "Home", href: "/" },
    { name: "Compare", href: "/compare" },
    { name: pt.label, href: `/compare/${policyType}` },
  ]);

  return (
    <div className="space-y-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbs) }}
      />

      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-sm text-muted">
        <Link href="/" className="hover:text-foreground">Home</Link>
        <span>/</span>
        <Link href="/compare" className="hover:text-foreground">Compare</Link>
        <span>/</span>
        <span className="text-foreground font-medium">{pt.label}</span>
      </nav>

      <div>
        <div className="flex items-center gap-3 mb-2">
          <span className="text-3xl">{pt.icon}</span>
          <h1 className="text-3xl font-bold">{pt.label} — All Airlines</h1>
        </div>
        <p className="text-muted">
          Compare {pt.label.toLowerCase()} across {Object.keys(byAirline).length} airlines.
        </p>
      </div>

      {/* Comparison Table */}
      {Object.keys(byAirline).length > 0 ? (
        <div className="rounded-xl border border-border bg-surface overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border bg-gray-50 text-left">
                  <th className="px-5 py-3 font-medium text-muted">Airline</th>
                  <th className="px-5 py-3 font-medium text-muted">Rule</th>
                  <th className="px-5 py-3 font-medium text-muted text-right">Penalty</th>
                  <th className="px-5 py-3 font-medium text-muted">Type</th>
                  <th className="px-5 py-3 font-medium text-muted">Timeframe</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {Object.entries(byAirline).map(([airlineSlug, airlinePolicies]) => {
                  const airline = airlines.find((a) => a.slug === airlineSlug);
                  return airlinePolicies.map((rule, i) => (
                    <tr key={rule.id}>
                      {i === 0 && (
                        <td
                          className="px-5 py-3 align-top"
                          rowSpan={airlinePolicies.length}
                        >
                          <Link
                            href={`/airlines/${airlineSlug}`}
                            className="flex items-center gap-2 hover:text-accent transition-colors"
                          >
                            <span className="font-mono font-bold text-accent">
                              {airline?.iataCode}
                            </span>
                            <span className="font-medium">{airline?.name}</span>
                          </Link>
                        </td>
                      )}
                      <td className="px-5 py-3">
                        <Link
                          href={`/airlines/${airlineSlug}/${policyType}`}
                          className="hover:text-accent transition-colors"
                        >
                          {rule.title}
                        </Link>
                      </td>
                      <td className="px-5 py-3 text-right font-mono">
                        {rule.penaltyAmount != null
                          ? `${rule.penaltyCurrency ?? ""} ${rule.penaltyAmount}`
                          : "—"}
                      </td>
                      <td className="px-5 py-3 capitalize">
                        {rule.penaltyType?.replace("_", " ") ?? "—"}
                      </td>
                      <td className="px-5 py-3 text-muted">
                        {rule.timeWindow ?? "—"}
                      </td>
                    </tr>
                  ));
                })}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        <div className="rounded-xl border border-border bg-surface p-8 text-center">
          <p className="text-muted">No comparison data available yet for {pt.label}.</p>
        </div>
      )}

      {/* Other Policy Comparisons */}
      <section>
        <h2 className="text-lg font-semibold mb-3">Other Comparisons</h2>
        <div className="flex flex-wrap gap-2">
          {POLICY_TYPES.filter((p) => p.slug !== policyType).map((p) => (
            <Link
              key={p.slug}
              href={`/compare/${p.slug}`}
              className="inline-flex items-center gap-1.5 rounded-lg border border-border px-3 py-1.5 text-sm hover:border-accent/30 transition-colors"
            >
              <span>{p.icon}</span>
              {p.label}
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
