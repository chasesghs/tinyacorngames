import type { MetadataRoute } from "next";
import { asset } from "../site.config";
import { BRAND, BRAND_DESCRIPTION } from "./content";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: BRAND,
    short_name: "Tiny Acorn",
    description: BRAND_DESCRIPTION,
    start_url: asset("/"),
    display: "browser",
    background_color: "#fdf8ef",
    theme_color: "#b5651d",
    icons: [
      { src: asset("/img/logo-192.png"), sizes: "192x192", type: "image/png" },
      { src: asset("/img/logo-512.png"), sizes: "512x512", type: "image/png" },
    ],
  };
}
