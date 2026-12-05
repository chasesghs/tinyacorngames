import type { Metadata, Viewport } from "next";
import "./globals.css";
import { SITE_URL, abs } from "../site.config";
import { BRAND, BRAND_DESCRIPTION, BRAND_TITLE } from "./content";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL + "/"),
  title: BRAND_TITLE,
  description: BRAND_DESCRIPTION,
  applicationName: BRAND,
  keywords: [
    "Tiny Acorn Games",
    "kids animal game",
    "preschool game",
    "toddler game no ads",
    "educational game for 3 year olds",
    "educational game for 4 year olds",
    "learning app for kindergarten",
    "wildlife game for children",
    "offline kids game",
  ],
  authors: [{ name: "JobRhino LLC" }],
  creator: "JobRhino LLC",
  publisher: "JobRhino LLC",
  alternates: { canonical: abs("/") },
  robots: { index: true, follow: true },
  openGraph: {
    type: "website",
    url: abs("/"),
    siteName: BRAND,
    title: BRAND_TITLE,
    description: BRAND_DESCRIPTION,
    locale: "en_US",
    images: [
      {
        url: abs("/img/01-find-the-baby.jpg"),
        width: 1280,
        height: 800,
        alt: "A baby lion hiding behind a bush on the savannah, with Leo the lion cub helping",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: BRAND_TITLE,
    description: BRAND_DESCRIPTION,
    images: [abs("/img/01-find-the-baby.jpg")],
  },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fdf8ef" },
    { media: "(prefers-color-scheme: dark)", color: "#221c15" },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
