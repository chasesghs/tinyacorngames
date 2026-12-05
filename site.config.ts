// One place to change when the custom domain goes live.
// Today the site is served from GitHub Pages under /hideandseeksanctuary.
// Once the domain points here: set SITE_URL to "https://<domain>" and BASE_PATH to "",
// and add public/CNAME containing the bare domain.
export const SITE_URL = (process.env.SITE_URL ?? "https://chasesghs.github.io/hideandseeksanctuary").replace(/\/$/, "");
export const BASE_PATH = process.env.BASE_PATH ?? "/hideandseeksanctuary";

// Store links: leave null until each store page is live, then paste the real URL.
export const APP_STORE_URL: string | null = null;
export const GOOGLE_PLAY_URL: string | null = null;

export const PRIVACY_URL = "https://chasesghs.github.io/claras-wildlife-privacy/";

/** Prefix a file in /public with the base path, for plain <img>/<video> tags. */
export const asset = (p: string) => `${BASE_PATH}${p}`;
/** Absolute URL for a path, for metadata and structured data. */
export const abs = (p: string) => `${SITE_URL}${p}`;
