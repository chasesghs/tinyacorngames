import type { MetadataRoute } from "next";
import { abs } from "../site.config";
import { GAME_PATH, VIDEOS, VIDEO_DATE } from "./content";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: abs("/"), lastModified: new Date(), changeFrequency: "monthly", priority: 1 },
    {
      url: abs(GAME_PATH),
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.9,
      images: [
        "01-find-the-baby", "03-three-worlds", "04-polar", "05-sanctuary", "06-hut", "08-journal",
      ].map((f) => abs(`/img/${f}.jpg`)),
      videos: (Object.keys(VIDEOS) as (keyof typeof VIDEOS)[]).map((k) => ({
        title: VIDEOS[k].name,
        description: VIDEOS[k].description,
        thumbnail_loc: abs(`/video/${k}.jpg`),
        content_loc: abs(`/video/${k}.mp4`),
        publication_date: VIDEO_DATE,
      })),
    },
  ];
}
