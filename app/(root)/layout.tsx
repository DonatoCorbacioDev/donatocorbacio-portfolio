import type { Metadata } from "next";
import { person } from "@/content/profile";
import "../globals.css";

export const metadata: Metadata = {
  title: person.name,
  alternates: {
    languages: { en: "/en/", it: "/it/", "x-default": "/" },
  },
};

// Separate root layout for "/" only: this page has no language of its own.
export default function RootEntryLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
