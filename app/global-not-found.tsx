import type { Metadata } from "next";
import Link from "next/link";
import { IBM_Plex_Sans } from "next/font/google";
import "./globals.css";

const plex = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-plex",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Pagina non trovata · Page not found | Donato Corbacio",
  robots: { index: false },
};

// Shown for any address that doesn't exist. The language is unknown here, so
// the page speaks Italian first and English second.
export default function GlobalNotFound() {
  return (
    <html lang="it" className={plex.variable}>
      <body>
        <main className="nf" data-glow>
          <div className="grid" aria-hidden="true" />
          <div className="wrap nf-in">
            <p className="nf-code">404</p>
            <h1>Questa pagina non esiste</h1>
            <p>L&apos;indirizzo potrebbe essere sbagliato o la pagina è stata spostata.</p>
            <p lang="en" className="nf-en">This page doesn&apos;t exist. The address may be wrong, or the page has moved.</p>
            <div className="actions">
              <Link className="btn b1" href="/it/">Torna alla home</Link>
              <Link className="btn b2" href="/en/" lang="en" hrefLang="en">Go to the English site</Link>
            </div>
          </div>
        </main>
      </body>
    </html>
  );
}
