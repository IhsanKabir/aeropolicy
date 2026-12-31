import type { Metadata } from "next";
import Link from "next/link";
import { POLICY_TYPES } from "@/lib/types";
import { policyRules } from "@/data/policies";
import { breadcrumbJsonLd, canonicalUrl } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Compare Airline Policies — Side by Side",
  description:
    "Compare airline policies side by side: ADM fees, name change rules, refund policies, cancellation terms, and more across 50+ airlines.",
  alternates: { canonical: canonicalUrl("/compare") },
};

export default function ComparePage() {
  const breadcrumbs = breadcrumbJsonLd([
    { name: "Home", href: "/" },
    { name: "Compare", href: "/compare" },
  ]);

  return (
    <div className="space-y-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbs) }}
      />
      <div>
        <h1 className="text-3xl font-bold">Compare Airline Policies</h1>
        <p className="mt-2 text-muted">
          Compare fees, rules, and conditions across airlines for each policy type.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        {POLICY_TYPES.map((pt) => {
          const count = policyRules.filter((p) => p.policyType === pt.slug).length;
          const airlineCount = new Set(
            policyRules
              .filter((p) => p.policyType === pt.slug)
              .map((p) => p.airlineSlug)
          ).size;

          return (
            <Link
              key={pt.slug}
              href={`/compare/${pt.slug}`}
              className="group rounded-xl border border-border bg-surface p-6 hover:border-accent/30 hover:shadow-sm transition-all"
            >
              <span className="text-3xl">{pt.icon}</span>
              <h2 className="mt-3 text-xl font-semibold group-hover:text-accent transition-colors">
                {pt.label}
              </h2>
              <p className="text-sm text-muted mt-2">{pt.description}</p>
              <div className="mt-4 flex gap-4 text-xs text-muted">
                <span>{airlineCount} airlines</span>
                <span>{count} rules</span>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
