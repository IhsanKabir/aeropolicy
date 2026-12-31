import type { Metadata } from "next";
import Link from "next/link";
import { routes, penalties, getCarrierName, getAllPenaltyCarriers } from "@/data/penalties";
import { canonicalUrl } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Fare Penalties by Route — Reissue & Refund Charges",
  description:
    "Compare reissue and refund penalties across airlines for popular international routes. Before-24h, within-24h, and no-show penalty amounts by carrier and fare class.",
  alternates: { canonical: canonicalUrl("/penalties") },
};

export default function PenaltiesPage() {
  const carriers = getAllPenaltyCarriers();

  // Group routes by region
  const meRoutes = routes.filter((r) =>
    ["DOH", "DXB", "SHJ", "AUH", "JED", "RUH", "DMM", "MCT", "KWI"].some(
      (c) => r.origin === c || r.destination === c
    )
  );
  const asiaRoutes = routes.filter((r) =>
    ["BKK", "SIN", "KUL", "CAN", "HKG", "MNL", "NRT"].some(
      (c) => r.origin === c || r.destination === c
    )
  );
  const saRoutes = routes.filter((r) =>
    ["CCU", "DEL", "BOM", "MAA", "KTM", "MLE"].some(
      (c) => r.origin === c || r.destination === c
    )
  );

  const categorizedSlugs = new Set(
    [...meRoutes, ...asiaRoutes, ...saRoutes].map((r) => r.slug)
  );
  const otherRoutes = routes.filter((r) => !categorizedSlugs.has(r.slug));

  const groups = [
    { label: "Middle East", routes: meRoutes },
    { label: "South & Southeast Asia", routes: asiaRoutes },
    { label: "South Asia & Indian Subcontinent", routes: saRoutes },
    { label: "Other Routes", routes: otherRoutes },
  ];

  return (
    <div className="space-y-10">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-sm text-muted">
        <Link href="/" className="hover:text-foreground">Home</Link>
        <span>/</span>
        <span className="text-foreground font-medium">Fare Penalties</span>
      </nav>

      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold">Fare Penalties by Route</h1>
        <p className="mt-2 text-muted max-w-2xl">
          Reissue and refund penalty amounts for {penalties.length} fare rules across{" "}
          {routes.length} routes and {carriers.length} airlines. Data sourced from BSP/OAL penalty schedules.
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        <div className="rounded-xl border border-border bg-surface p-4 text-center">
          <p className="text-2xl font-bold text-accent">{routes.length}</p>
          <p className="text-xs text-muted mt-1">Routes</p>
        </div>
        <div className="rounded-xl border border-border bg-surface p-4 text-center">
          <p className="text-2xl font-bold text-accent">{carriers.length}</p>
          <p className="text-xs text-muted mt-1">Airlines</p>
        </div>
        <div className="rounded-xl border border-border bg-surface p-4 text-center">
          <p className="text-2xl font-bold text-accent">{penalties.length}</p>
          <p className="text-xs text-muted mt-1">Fare Rules</p>
        </div>
        <div className="rounded-xl border border-border bg-surface p-4 text-center">
          <p className="text-2xl font-bold text-accent">Dec 2026</p>
          <p className="text-xs text-muted mt-1">Last Updated</p>
        </div>
      </div>

      {/* Carrier Legend */}
      <div className="rounded-xl border border-border bg-surface p-5">
        <p className="text-sm font-semibold mb-3">Airlines in Penalty Data</p>
        <div className="flex flex-wrap gap-2">
          {carriers.map((c) => (
            <span
              key={c}
              className="inline-flex items-center gap-1.5 rounded-lg border border-border px-2.5 py-1 text-xs font-medium"
            >
              <span className="font-mono font-bold text-accent">{c}</span>
              {getCarrierName(c)}
            </span>
          ))}
        </div>
      </div>

      {/* Route Groups */}
      {groups.map((group) =>
        group.routes.length > 0 ? (
          <section key={group.label}>
            <h2 className="text-xl font-bold mb-4">{group.label}</h2>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {group.routes.map((route) => (
                <Link
                  key={route.slug}
                  href={`/penalties/${route.slug}`}
                  className="group rounded-xl border border-border bg-surface p-4 hover:border-accent/30 hover:shadow-sm transition-all"
                >
                  <div className="flex items-center justify-between">
                    <p className="font-mono text-lg font-bold text-accent group-hover:text-accent/80">
                      {route.display}
                    </p>
                    <span className="text-xs text-muted">&rarr;</span>
                  </div>
                  <div className="mt-2 flex gap-4 text-xs text-muted">
                    <span>{route.carrierCount} airlines</span>
                    <span>{route.penaltyCount} fare rules</span>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        ) : null
      )}

      {/* SEO */}
      <section className="rounded-xl border border-border bg-surface p-6">
        <h2 className="text-lg font-bold mb-3">About Fare Penalties</h2>
        <div className="space-y-2 text-sm text-muted leading-relaxed">
          <p>
            <strong className="text-foreground">Fare penalties</strong> are charges applied by airlines when
            passengers change (reissue) or cancel (refund) their tickets. Penalties vary by airline,
            route, fare class (RBD), and timing relative to departure.
          </p>
          <p>
            <strong className="text-foreground">B24</strong> = Before 24 hours of departure,{" "}
            <strong className="text-foreground">W24</strong> = Within 24 hours,{" "}
            <strong className="text-foreground">NS</strong> = No-show. These three timeframes
            typically have progressively higher penalties.
          </p>
        </div>
      </section>
    </div>
  );
}
