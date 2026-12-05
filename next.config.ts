import type { NextConfig } from "next";
import { BASE_PATH } from "./site.config";

const config: NextConfig = {
  output: "export",
  basePath: BASE_PATH || undefined,
  trailingSlash: true,
  images: { unoptimized: true },
  poweredByHeader: false,
};

export default config;
