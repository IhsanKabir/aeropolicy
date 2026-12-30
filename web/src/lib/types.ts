/** Core domain types for AeroPolicy */

export interface Airline {
  slug: string;
  name: string;
  iataCode: string;
  country: string;
  region: string;
  logoUrl?: string;
  policyTypes: PolicyTypeName[];
  lastVerified: string; // ISO date
}

export type PolicyTypeName =
  | "adm"
  | "booking"
  | "name-change"
  | "refund"
  | "cancellation"
  | "baggage"
  | "no-show"
  | "reissue";

export interface PolicyType {
  slug: PolicyTypeName;
  label: string;
  description: string;
  icon: string;
}

export interface PolicyRule {
  id: string;
  airlineSlug: string;
  policyType: PolicyTypeName;
  title: string;
  description: string;
  conditions: string[];
  penaltyAmount?: number;
  penaltyCurrency?: string;
  penaltyPercent?: number;
  penaltyType?: "fixed" | "percentage" | "forfeiture" | "free" | "fare_difference";
  timeWindow?: string;
  beforeAfterDeparture?: "before" | "after" | "both";
  cabin?: "economy" | "business" | "first" | "all";
  fareFamily?: string;
  exceptions?: string[];
  sourceUrl?: string;
  sourceDocument?: string;
  effectiveFrom?: string;
  effectiveTo?: string;
  lastVerified: string;
  confidence: number;
}

export interface AirportTax {
  airportCode: string;
  airportName: string;
  country: string;
  taxCode: string;
  taxName: string;
  amount: number;
  currency: string;
  category?: string;
  subcategory?: string;
  status: "current" | "future" | "expired";
  effectiveFrom?: string;
  effectiveTo?: string;
  condition?: string;
}

export interface Airport {
  code: string;
  name: string;
  city: string;
  country: string;
  taxCount: number;
}

export interface RoutePenalty {
  id: string;
  route: string;        // e.g. "DAC-DXB"
  routeDisplay: string; // e.g. "DAC-DXB (USD)"
  origin: string;       // IATA code
  destination: string;  // IATA code
  currency: string;
  carrier: string;      // IATA code
  rbds: string;
  reissue_b24: string;
  reissue_w24: string;
  reissue_ns: string;
  refund_b24: string;
  refund_w24: string;
  refund_ns: string;
}

export interface Route {
  slug: string;         // e.g. "dac-dxb"
  origin: string;
  destination: string;
  display: string;      // e.g. "DAC → DXB"
  carrierCount: number;
  penaltyCount: number;
}

export const POLICY_TYPES: PolicyType[] = [
  { slug: "adm", label: "ADM Policy", description: "Agency Debit Memo rules, thresholds, and admin fees", icon: "📋" },
  { slug: "booking", label: "Booking Policy", description: "GDS booking rules, ticketing deadlines, and segment requirements", icon: "🎫" },
  { slug: "name-change", label: "Name Change", description: "Passenger name correction and change policies", icon: "✏️" },
  { slug: "refund", label: "Refund Policy", description: "Ticket refund rules, timelines, and processing fees", icon: "💰" },
  { slug: "cancellation", label: "Cancellation", description: "Flight cancellation terms and penalty structures", icon: "❌" },
  { slug: "baggage", label: "Baggage", description: "Checked and carry-on baggage allowances and fees", icon: "🧳" },
  { slug: "no-show", label: "No-Show", description: "No-show penalties and rebooking policies", icon: "🚫" },
  { slug: "reissue", label: "Reissue/Change", description: "Ticket reissue and date/route change rules", icon: "🔄" },
];
