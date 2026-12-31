/**
 * Google Analytics 4 (GA4) script component.
 * Only renders when NEXT_PUBLIC_GA_ID is set.
 */
export function GoogleAnalytics() {
  const gaId = process.env.NEXT_PUBLIC_GA_ID;
  if (!gaId || !/^G-[A-Z0-9]+$/.test(gaId)) return null;

  return (
    <>
      <script async src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`} />
      <script
        dangerouslySetInnerHTML={{
          __html: `
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', '${gaId}');
          `,
        }}
      />
    </>
  );
}

/**
 * Travelpayouts Drive script — auto-monetizes outbound travel links.
 * Only renders when NEXT_PUBLIC_TRAVELPAYOUTS_MARKER is set.
 */
export function TravelpayoutsDrive() {
  const marker = process.env.NEXT_PUBLIC_TRAVELPAYOUTS_MARKER;
  if (!marker || !/^\d+$/.test(marker)) return null;

  return (
    <script
      dangerouslySetInnerHTML={{
        __html: `
          (function () {
            var script = document.createElement("script");
            script.async = 1;
            script.setAttribute("data-cmp-ab","2");
            script.src = 'https://emrldtp.com/NjI4OTA2.js?t=${marker}';
            document.head.appendChild(script);
          })();
        `,
      }}
    />
  );
}
