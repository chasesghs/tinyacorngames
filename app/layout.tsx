import type { Metadata, Viewport } from "next";
import "./globals.css";
import { SITE_URL, abs } from "../site.config";
import { DESCRIPTION, NAME, TITLE } from "./content";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL + "/"),
  title: TITLE,
  description: DESCRIPTION,
  applicationName: NAME,
  keywords: [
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
    siteName: NAME,
    title: TITLE,
    description: DESCRIPTION,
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
    title: TITLE,
    description: DESCRIPTION,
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
