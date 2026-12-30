import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getAirlineBySlug, getAllAirlineSlugs } from "@/data/airlines";
import { getPoliciesByType } from "@/data/policies";
import { POLICY_TYPES } from "@/lib/types";
import type { PolicyTypeName } from "@/lib/types";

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

  return {
    title: `${airline.name} ${pt.label} — Fees, Rules & Conditions`,
    description: `${airline.name} (${airline.iataCode}) ${pt.label.toLowerCase()}: fees, conditions, timeframes, and exceptions. Verified data from official airline publications.`,
  };
}

export default async function PolicyTypePage({ params }: Props) {
  const { slug, policyType } = await params;
  const airline = getAirlineBySlug(slug);
  const pt = POLICY_TYPES.find((p) => p.slug === policyType);
  if (!airline || !pt) notFound();

  const policies = getPoliciesByType(slug, policyType);

  // FAQ JSON-LD for rich snippets
  const faqItems = policies.map((p) => ({
    "@type": "Question",
    name: p.title,
    acceptedAnswer: {
      "@type": "Answer",
      text: p.description,
    },
  }));

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqItems,
  };

  return (
    <div className="space-y-8">
      {faqItems.length > 0 && (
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
            {airline.name} {pt.label}
          </h1>
        </div>
        <p className="text-muted">
          {airline.iataCode} &middot; {pt.description}
        </p>
        <p className="text-xs text-muted mt-1">
          Last verified: {airline.lastVerified}
        </p>
      </div>

      {/* Policy Rules */}
      {policies.length > 0 ? (
        <div className="space-y-4">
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
                {rule.sourceDocument && (
                  <div className="mt-4 pt-3 border-t border-border">
                    <p className="text-xs text-muted">
                      Source: {rule.sourceDocument}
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
