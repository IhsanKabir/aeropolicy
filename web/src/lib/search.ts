import { airlines } from "@/data/airlines";
import { airports } from "@/data/airports";
import { POLICY_TYPES } from "@/lib/types";

export type SearchResultType = "airline" | "airport" | "policy";

export interface SearchEntry {
  type: SearchResultType;
  label: string;
  description: string;
  href: string;
  /** Space-joined tokens used for matching */
  searchText: string;
}

function buildAirlineEntries(): SearchEntry[] {
  return airlines.map((airline) => ({
    type: "airline" as const,
    label: `${airline.name} (${airline.iataCode})`,
    description: `${airline.country} · ${airline.region}`,
    href: `/airlines/${airline.slug}`,
    searchText: `${airline.name} ${airline.iataCode} ${airline.slug} ${airline.country}`.toLowerCase(),
  }));
}

function buildAirportEntries(): SearchEntry[] {
  return airports.map((airport) => ({
    type: "airport" as const,
    label: `${airport.code} — ${airport.city}`,
    description: `${airport.name} · ${airport.country}`,
    href: `/gds/taxes/${airport.code}`,
    searchText: `${airport.code} ${airport.city} ${airport.name} ${airport.country}`.toLowerCase(),
  }));
}

function buildPolicyEntries(): SearchEntry[] {
  return POLICY_TYPES.map((policy) => ({
    type: "policy" as const,
    label: policy.label,
    description: policy.description,
    href: `/compare/${policy.slug}`,
    searchText: `${policy.label} ${policy.slug} ${policy.description}`.toLowerCase(),
  }));
}

export const searchIndex: SearchEntry[] = [
  ...buildAirlineEntries(),
  ...buildAirportEntries(),
  ...buildPolicyEntries(),
];

export function searchEntries(query: string): SearchEntry[] {
  const q = query.trim().toLowerCase();
  if (q.length < 1) return [];

  return searchIndex.filter((entry) => entry.searchText.includes(q));
}

export function groupResultsByType(
  results: SearchEntry[]
): Record<SearchResultType, SearchEntry[]> {
  const grouped: Record<SearchResultType, SearchEntry[]> = {
    airline: [],
    airport: [],
    policy: [],
  };
  for (const entry of results) {
    grouped[entry.type].push(entry);
  }
  return grouped;
}

export const CATEGORY_LABELS: Record<SearchResultType, string> = {
  airline: "Airlines",
  airport: "Airports",
  policy: "Policy Types",
};
