const configured = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;

/** GA4 web stream. Override with NEXT_PUBLIC_GA_MEASUREMENT_ID. */
export const GA_MEASUREMENT_ID =
  configured && /^G-[A-Z0-9]+$/.test(configured) ? configured : "G-H04LTBMWKY";

/** Standard gtag.js setup. The config call reports the first page view. The id is validated above. */
export const gaInitScript = `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;gtag('js',new Date());gtag('config','${GA_MEASUREMENT_ID}');`;
