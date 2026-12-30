"use client";

import { useEffect } from "react";

/**
 * Google AdSense head script — loads the AdSense JS globally.
 * Only renders when NEXT_PUBLIC_ADSENSE_ID is set.
 */
export function AdSenseScript() {
  const publisherId = process.env.NEXT_PUBLIC_ADSENSE_ID;
  if (!publisherId) return null;

  return (
    <script
      async
      src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${publisherId}`}
      crossOrigin="anonymous"
    />
  );
}

/**
 * Individual ad unit — place where you want an ad to appear.
 * Renders a placeholder in development (no ADSENSE_ID).
 */
export function AdUnit({
  slot,
  format = "auto",
  responsive = true,
  className = "",
}: {
  slot: string;
  format?: "auto" | "rectangle" | "horizontal" | "vertical";
  responsive?: boolean;
  className?: string;
}) {
  const publisherId = process.env.NEXT_PUBLIC_ADSENSE_ID;

  useEffect(() => {
    if (publisherId && typeof window !== "undefined") {
      try {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        ((window as any).adsbygoogle = (window as any).adsbygoogle || []).push({});
      } catch {
        // Ad blocker or loading failure — silent
      }
    }
  }, [publisherId]);

  if (!publisherId) {
    return (
      <div
        className={`rounded-lg border-2 border-dashed border-gray-200 bg-gray-50 p-4 text-center text-xs text-gray-400 ${className}`}
      >
        Ad Unit: {slot} ({format})
        <br />
        <span className="text-[10px]">Set NEXT_PUBLIC_ADSENSE_ID to enable</span>
      </div>
    );
  }

  return (
    <div className={className}>
      <ins
        className="adsbygoogle"
        style={{ display: "block" }}
        data-ad-client={publisherId}
        data-ad-slot={slot}
        data-ad-format={format}
        data-full-width-responsive={responsive ? "true" : "false"}
      />
    </div>
  );
}
