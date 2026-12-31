import type { RoutePenalty, Route } from "@/lib/types";
import rawPenalties from "./penalties_raw.json";

/** Carrier code → airline slug mapping */
const CARRIER_SLUG_MAP: Record<string, string> = {
  BS: "us-bangla-airlines",
  BG: "biman-bangladesh",
  "6E": "indigo",
  TG: "thai-airways",
  SQ: "singapore-airlines",
  MH: "malaysia-airlines",
  QR: "qatar-airways",
  EK: "emirates",
  SV: "saudi-arabian-airlines",
  FZ: "flydubai",
  CZ: "china-southern",
  WY: "oman-air",
  UL: "srilankan-airlines",
  G9: "air-arabia",
  "3L": "air-arabia-abu-dhabi",
  OD: "batik-air-malaysia",
  RX: "flynas",
  H9: "himalaya-airlines",
  "8D": "fitsair",
};

/** Carrier code → display name */
const CARRIER_NAME_MAP: Record<string, string> = {
  BS: "US-Bangla Airlines",
  BG: "Biman Bangladesh",
  "6E": "IndiGo",
  TG: "Thai Airways",
  SQ: "Singapore Airlines",
  MH: "Malaysia Airlines",
  QR: "Qatar Airways",
  EK: "Emirates",
  SV: "Saudia",
  FZ: "flydubai",
  CZ: "China Southern",
  WY: "Oman Air",
  UL: "SriLankan Airlines",
  G9: "Air Arabia",
  "3L": "Air Arabia Abu Dhabi",
  OD: "Batik Air Malaysia",
  RX: "flynas",
  H9: "Himalaya Airlines",
  "8D": "FitsAir",
};

function parseRouteString(routeStr: string): { route: string; origin: string; destination: string; currency: string } {
  const match = routeStr.match(/^([A-Z]{3})-([A-Z]{3})\s*\((\w+)\)$/);
  if (!match) {
    return { route: routeStr, origin: "", destination: "", currency: "USD" };
  }
  return {
    route: `${match[1]}-${match[2]}`,
    origin: match[1],
    destination: match[2],
    currency: match[3],
  };
}

/** All penalties parsed from raw JSON */
export const penalties: RoutePenalty[] = (rawPenalties as Array<Record<string, string>>).map((raw, idx) => {
  const parsed = parseRouteString(raw.route);
  return {
    id: `pen-${idx + 1}`,
    route: parsed.route,
    routeDisplay: raw.route,
    origin: parsed.origin,
    destination: parsed.destination,
    currency: parsed.currency,
    carrier: raw.carrier,
    rbds: raw.rbds,
    reissue_b24: raw.reissue_b24 || "—",
    reissue_w24: raw.reissue_w24 || "—",
    reissue_ns: raw.reissue_ns || "—",
    refund_b24: raw.refund_b24 || "—",
    refund_w24: raw.refund_w24 || "—",
    refund_ns: raw.refund_ns || "—",
  };
});

/** Unique routes (bidirectional merged into one slug) */
function buildRoutes(): Route[] {
  const routeMap = new Map<string, { origins: Set<string>; destinations: Set<string>; carriers: Set<string>; count: number }>();

  for (const p of penalties) {
    if (!p.origin || !p.destination) continue;
    // Normalize: always use alphabetically first airport as slug base
    const sorted = [p.origin, p.destination].sort();
    const slug = `${sorted[0].toLowerCase()}-${sorted[1].toLowerCase()}`;

    const existing = routeMap.get(slug);
    if (existing) {
      existing.origins.add(p.origin);
      existing.destinations.add(p.destination);
      existing.carriers.add(p.carrier);
      existing.count++;
    } else {
      routeMap.set(slug, {
        origins: new Set([p.origin]),
        destinations: new Set([p.destination]),
        carriers: new Set([p.carrier]),
        count: 1,
      });
    }
  }

  return Array.from(routeMap.entries()).map(([slug, data]) => {
    const airports = slug.split("-").map((c) => c.toUpperCase());
    return {
      slug,
      origin: airports[0],
      destination: airports[1],
      display: `${airports[0]} ↔ ${airports[1]}`,
      carrierCount: data.carriers.size,
      penaltyCount: data.count,
    };
  });
}

export const routes: Route[] = buildRoutes();

/** Get penalties for a specific route slug (both directions) */
export function getPenaltiesForRoute(routeSlug: string): RoutePenalty[] {
  const parts = routeSlug.split("-").map((c) => c.toUpperCase());
  if (parts.length !== 2) return [];
  const [a, b] = parts;
  return penalties.filter(
    (p) => (p.origin === a && p.destination === b) || (p.origin === b && p.destination === a)
  );
}

/** Get all unique route slugs */
export function getAllRouteSlugs(): string[] {
  return routes.map((r) => r.slug);
}

/** Get route by slug */
export function getRouteBySlug(slug: string): Route | undefined {
  return routes.find((r) => r.slug === slug);
}

/** Get all unique carriers from penalties */
export function getAllPenaltyCarriers(): string[] {
  const carriers = new Set(penalties.map((p) => p.carrier));
  return Array.from(carriers).sort();
}

/** Get carrier display name */
export function getCarrierName(code: string): string {
  return CARRIER_NAME_MAP[code] ?? code;
}

/** Get carrier slug */
export function getCarrierSlug(code: string): string | undefined {
  return CARRIER_SLUG_MAP[code];
}

/** Get airlines serving a specific airport (from penalty data) */
export function getAirlinesForAirport(airportCode: string): Array<{ code: string; name: string; slug?: string }> {
  const carriers = new Set<string>();
  for (const p of penalties) {
    if (p.origin === airportCode || p.destination === airportCode) {
      carriers.add(p.carrier);
    }
  }
  return Array.from(carriers)
    .sort()
    .map((code) => ({
      code,
      name: CARRIER_NAME_MAP[code] ?? code,
      slug: CARRIER_SLUG_MAP[code],
    }));
}

/** Get penalty routes involving a specific airport */
export function getRoutesForAirport(airportCode: string): Route[] {
  return routes.filter(
    (r) => r.origin === airportCode || r.destination === airportCode
  );
}
