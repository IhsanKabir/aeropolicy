import type { Metadata } from "next";
import Link from "next/link";
import { airlines } from "@/data/airlines";
import { airports } from "@/data/airports";
import { routes } from "@/data/penalties";
import { breadcrumbJsonLd, canonicalUrl } from "@/lib/seo";

export const metadata: Metadata = {
  title: "About FareDecode — Our Data Sources & Methodology",
  description:
    "How FareDecode collects and verifies airline policy data. Learn about our sources, methodology, update frequency, and commitment to accuracy.",
  alternates: { canonical: canonicalUrl("/about") },
};

export default function AboutPage() {
  const breadcrumbs = breadcrumbJsonLd([
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
  ]);

  return (
    <div className="max-w-3xl mx-auto space-y-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbs) }}
      />

      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-sm text-muted">
        <Link href="/" className="hover:text-foreground">Home</Link>
        <span>/</span>
        <span className="text-foreground font-medium">About</span>
      </nav>

      <div>
        <h1 className="text-3xl font-bold">About FareDecode</h1>
        <p className="mt-3 text-muted leading-relaxed">
          FareDecode is a free reference platform for travel professionals and travelers
          who need accurate, structured airline policy data — without digging through
          scattered PDFs, outdated blog posts, or calling airline helpdesks.
        </p>
      </div>

      {/* What we cover */}
      <section>
        <h2 className="text-xl font-semibold mb-3">What We Cover</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="rounded-xl border border-border bg-surface p-4">
            <p className="text-2xl font-bold text-accent">{airlines.length}</p>
            <p className="text-sm text-muted mt-1">Airlines with policy data</p>
          </div>
          <div className="rounded-xl border border-border bg-surface p-4">
            <p className="text-2xl font-bold text-accent">{airports.length}</p>
            <p className="text-sm text-muted mt-1">Airport tax profiles</p>
          </div>
          <div className="rounded-xl border border-border bg-surface p-4">
            <p className="text-2xl font-bold text-accent">{routes.length}</p>
            <p className="text-sm text-muted mt-1">Fare penalty routes</p>
          </div>
        </div>
      </section>

      {/* Data sources */}
      <section>
        <h2 className="text-xl font-semibold mb-3">Data Sources</h2>
        <div className="space-y-3 text-sm leading-relaxed text-muted">
          <p>
            Every data point on FareDecode comes from verifiable industry sources.
            We do not scrape forums, copy blog content, or rely on user submissions.
          </p>
          <ul className="space-y-2 pl-4">
            <li className="flex items-start gap-2">
              <span className="text-accent mt-0.5 shrink-0">1.</span>
              <span>
                <strong className="text-foreground">Official airline publications</strong> —
                Partner agency policy PDFs, conditions of carriage, and trade circulars
                published by airlines directly.
              </span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-accent mt-0.5 shrink-0">2.</span>
              <span>
                <strong className="text-foreground">GDS terminal data</strong> —
                Airport tax codes and amounts extracted from Travelport Galileo FTAX
                and fare rule commands, the same systems travel agents use daily.
              </span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-accent mt-0.5 shrink-0">3.</span>
              <span>
                <strong className="text-foreground">Fare rule filings</strong> —
                Penalty and change fee structures from ATPCO fare filings accessed
                through GDS fare display commands.
              </span>
            </li>
          </ul>
        </div>
      </section>

      {/* Methodology */}
      <section>
        <h2 className="text-xl font-semibold mb-3">Our Methodology</h2>
        <div className="space-y-3 text-sm leading-relaxed text-muted">
          <p>
            Airline policies change frequently. Here is how we maintain accuracy:
          </p>
          <ol className="space-y-3 pl-4">
            <li className="flex items-start gap-2">
              <span className="text-accent mt-0.5 shrink-0">1.</span>
              <span>
                <strong className="text-foreground">Extract</strong> —
                Policy documents are processed using structured extraction pipelines
                that identify penalty amounts, conditions, timeframes, and exceptions.
              </span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-accent mt-0.5 shrink-0">2.</span>
              <span>
                <strong className="text-foreground">Verify</strong> —
                Extracted data is cross-referenced against GDS fare rules and, where
                possible, airline customer service confirmations. Each rule carries a
                confidence score.
              </span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-accent mt-0.5 shrink-0">3.</span>
              <span>
                <strong className="text-foreground">Date-stamp</strong> —
                Every airline profile shows a &ldquo;Last verified&rdquo; date. We
                prioritize re-verification for airlines with the oldest timestamps.
              </span>
            </li>
          </ol>
        </div>
      </section>

      {/* Disclaimer */}
      <section className="rounded-xl border border-border bg-surface p-5">
        <h2 className="text-lg font-semibold mb-2">Important Disclaimer</h2>
        <p className="text-sm text-muted leading-relaxed">
          FareDecode is a reference tool, not a legal authority. Airline policies
          change without notice. Always confirm penalty amounts and conditions with
          the airline or through your GDS before ticketing, issuing refunds, or
          advising passengers. FareDecode is not affiliated with any airline.
        </p>
      </section>

      {/* Who built this */}
      <section>
        <h2 className="text-xl font-semibold mb-3">Who Built This</h2>
        <p className="text-sm text-muted leading-relaxed">
          FareDecode is built by a GDS and BSP operations professional with
          hands-on experience in fare rules, ticketing, and airline policy
          management. The platform exists because this data should be
          accessible — not locked inside PDFs and GDS terminals.
        </p>
      </section>

      {/* CTA */}
      <div className="flex flex-wrap gap-3">
        <Link
          href="/airlines"
          className="rounded-lg bg-accent px-5 py-2.5 text-sm font-semibold text-white hover:bg-accent/90 transition-colors"
        >
          Browse Airlines
        </Link>
        <Link
          href="/airports"
          className="rounded-lg border border-border px-5 py-2.5 text-sm font-semibold hover:bg-surface-hover transition-colors"
        >
          Airport Tax Lookup
        </Link>
      </div>
    </div>
  );
}
