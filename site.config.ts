// One place to change when the custom domain goes live.
// Served by GitHub Pages at the custom domain in public/CNAME.
// To serve from https://chasesghs.github.io/tinyacorngames instead: set SITE_URL to that and BASE_PATH to "/tinyacorngames", and remove public/CNAME.
export const SITE_URL = (process.env.SITE_URL ?? "https://tinyacorngames.com").replace(/\/$/, "");
export const BASE_PATH = process.env.BASE_PATH ?? "";

// Store links: leave null until each store page is live, then paste the real URL.
export const APP_STORE_URL: string | null = null;
export const GOOGLE_PLAY_URL: string | null = "https://play.google.com/store/apps/details?id=com.jobrhino.wildlifeadventure";

export const PRIVACY_URL = "https://chasesghs.github.io/claras-wildlife-privacy/";

/** Prefix a file in /public with the base path, for plain <img>/<video> tags. */
export const asset = (p: string) => `${BASE_PATH}${p}`;
/** Absolute URL for a path, for metadata and structured data. */
export const abs = (p: string) => `${SITE_URL}${p}`;
