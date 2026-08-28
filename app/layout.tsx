import type { Metadata } from "next";
import { EB_Garamond, Jost } from "next/font/google";
import { site } from "@/content/site";
import "./globals.css";

const ebGaramond = EB_Garamond({
  variable: "--font-eb-garamond",
  subsets: ["latin"],
  display: "swap",
});

const jost = Jost({
  variable: "--font-jost",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name}, ${site.tagline}`,
    template: `%s | ${site.name}`,
  },
  description:
    "Taekyun Park is a South Korean composer writing for orchestra, chorus, chamber ensemble, and solo piano.",
  openGraph: {
    type: "website",
    siteName: site.name,
    title: `${site.name}, ${site.tagline}`,
    description:
      "Taekyun Park is a South Korean composer writing for orchestra, chorus, chamber ensemble, and solo piano.",
    images: [{ url: "/images/og.jpg", width: 1200, height: 630 }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${ebGaramond.variable} ${jost.variable}`}>
      <body>{children}</body>
    </html>
  );
}
