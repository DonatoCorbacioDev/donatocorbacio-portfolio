import type { Metadata } from "next";
import { person } from "@/content/profile";
import { description as siteDescription, googleVerification, ogImage, siteUrl } from "@/content/seo";
import { alternates } from "@/lib/i18n";
import "../globals.css";

export const metadata: Metadata = {
  title: person.name,
  description: siteDescription.it,
  metadataBase: new URL(siteUrl),
  verification: { google: googleVerification },
  alternates: {
    languages: alternates(),
  },
  // Link previews (LinkedIn, WhatsApp…) read this page as it is and don't follow
  // the redirect to /it/ or /en/, so it needs its own card. Italian, like most
  // of the people who receive the link.
  openGraph: {
    type: "website",
    url: "/",
    siteName: person.name,
    locale: "it_IT",
    title: "Donato Corbacio | Software Developer | Java, Python & Applied AI",
    description: siteDescription.it,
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
