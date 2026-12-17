import type { Metadata } from "next";
import { person } from "@/content/profile";
import { ogImage, siteUrl } from "@/content/seo";
import "../globals.css";

export const metadata: Metadata = {
  title: person.name,
  description: "Donato Corbacio, software developer: Java backends and applied AI in Python.",
  metadataBase: new URL(siteUrl),
  alternates: {
    languages: { en: "/en/", it: "/it/", "x-default": "/" },
  },
  // Link previews (LinkedIn, WhatsApp…) read this page as it is and don't follow
  // the redirect to /it/ or /en/, so it needs its own card.
  openGraph: {
    type: "website",
    url: "/",
    siteName: person.name,
    title: "Donato Corbacio | Software Developer | Java, Python & Applied AI",
    description: "Donato Corbacio, software developer: Java backends and applied AI in Python. Portfolio and BCM case study.",
    images: [{ url: ogImage.it, width: 1200, height: 630, alt: "Donato Corbacio, Software Developer" }],
  },
  twitter: { card: "summary_large_image", images: [ogImage.it] },
};

// Separate root layout for "/" only: this page has no language of its own.
export default function RootEntryLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
