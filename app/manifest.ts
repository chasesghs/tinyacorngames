import type { MetadataRoute } from "next";
import { asset } from "../site.config";
import { DESCRIPTION, NAME } from "./content";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: NAME,
    short_name: "Hide & Seek",
    description: DESCRIPTION,
    start_url: asset("/"),
    display: "browser",
    background_color: "#fdf8ef",
    theme_color: "#b5651d",
    icons: [{ src: asset("/img/icon.png"), sizes: "256x256", type: "image/png" }],
  };
}
