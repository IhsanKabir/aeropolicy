import type { Metadata } from "next";
import Link from "next/link";
import { airlines } from "@/data/airlines";
import { canonicalUrl } from "@/lib/seo";

export const metadata: Metadata = {
  title: "All Airlines — Policies & Rules",
  description:
    "Browse airline policies for 50+ airlines worldwide. ADM rules, name change fees, refund policies, cancellation terms, and baggage allowances.",
  alternates: { canonical: canonicalUrl("/airlines") },
};

export default function AirlinesPage() {
  const regions = [...new Set(airlines.map((a) => a.region))].sort();

  return (
    <div className="space-y-10">
      <div>
        <h1 className="text-3xl font-bold">All Airlines</h1>
        <p className="mt-2 text-muted">
          Browse structured policy data for {airlines.length} airlines worldwide.
        </p>
      </div>

      {regions.map((region) => {
        const regionAirlines = airlines
          .filter((a) => a.region === region)
          .sort((a, b) => a.name.localeCompare(b.name));

        return (
          <section key={region}>
            <h2 className="text-lg font-semibold mb-3 text-muted">{region}</h2>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {regionAirlines.map((airline) => (
                <Link
                  key={airline.slug}
                  href={`/airlines/${airline.slug}`}
                  className="flex items-center gap-3 rounded-lg border border-border bg-surface p-4 hover:border-accent/30 hover:shadow-sm transition-all"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-accent-light text-accent font-bold text-sm shrink-0">
                    {airline.iataCode}
                  </div>
                  <div className="min-w-0">
                    <p className="font-medium truncate">{airline.name}</p>
                    <p className="text-xs text-muted">
                      {airline.iataCode} &middot; {airline.country} &middot; {airline.policyTypes.length} policies
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        );
      })}
    </div>
  );
}
