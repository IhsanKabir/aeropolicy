import type { MetadataRoute } from "next";
import { airlines } from "@/data/airlines";
import { airports } from "@/data/airports";
import { routes } from "@/data/penalties";
import { POLICY_TYPES } from "@/lib/types";

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://faredecode.com";
const LAST_UPDATE = "2026-12-30";

export default function sitemap(): MetadataRoute.Sitemap {
  const entries: MetadataRoute.Sitemap = [];

  // Static pages
  entries.push(
    { url: BASE_URL, lastModified: LAST_UPDATE, changeFrequency: "weekly", priority: 1.0 },
    { url: `${BASE_URL}/airlines`, lastModified: LAST_UPDATE, changeFrequency: "weekly", priority: 0.9 },
    { url: `${BASE_URL}/airports`, lastModified: LAST_UPDATE, changeFrequency: "weekly", priority: 0.9 },
    { url: `${BASE_URL}/compare`, lastModified: LAST_UPDATE, changeFrequency: "weekly", priority: 0.8 },
    { url: `${BASE_URL}/penalties`, lastModified: LAST_UPDATE, changeFrequency: "weekly", priority: 0.9 },
    { url: `${BASE_URL}/about`, lastModified: LAST_UPDATE, changeFrequency: "monthly", priority: 0.6 },
    { url: `${BASE_URL}/privacy`, lastModified: LAST_UPDATE, changeFrequency: "yearly", priority: 0.3 },
  );

  // Airline pages
  for (const airline of airlines) {
    entries.push({
      url: `${BASE_URL}/airlines/${airline.slug}`,
      lastModified: airline.lastVerified,
      changeFrequency: "monthly",
      priority: 0.8,
    });

    // Per-policy-type pages
    for (const pt of airline.policyTypes) {
      entries.push({
        url: `${BASE_URL}/airlines/${airline.slug}/${pt}`,
        lastModified: airline.lastVerified,
        changeFrequency: "monthly",
        priority: 0.7,
      });
    }
  }

  // Airport pages
  for (const airport of airports) {
    entries.push({
      url: `${BASE_URL}/airports/${airport.code}`,
      lastModified: LAST_UPDATE,
      changeFrequency: "monthly",
      priority: 0.7,
    });
  }

  // Penalty route pages
  for (const route of routes) {
    entries.push({
      url: `${BASE_URL}/penalties/${route.slug}`,
      lastModified: LAST_UPDATE,
      changeFrequency: "monthly",
      priority: 0.7,
    });
  }

  // Comparison pages
  for (const pt of POLICY_TYPES) {
    entries.push({
      url: `${BASE_URL}/compare/${pt.slug}`,
      lastModified: LAST_UPDATE,
      changeFrequency: "weekly",
      priority: 0.7,
    });
  }

  return entries;
}
