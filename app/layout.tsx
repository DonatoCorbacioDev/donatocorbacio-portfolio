import type { Metadata } from "next";
import { person } from "@/content/profile";
import "./globals.css";

export const metadata: Metadata = {
  title: `${person.name} | ${person.headline.en}`,
  description: person.availability.en,
};

// Fonts, colours and layout come later, from the approved Claude Design direction.
export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
