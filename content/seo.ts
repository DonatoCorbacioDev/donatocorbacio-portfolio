import type { Localized } from "@/content/profile";
import { links, person, site } from "@/content/profile";
import type { Locale } from "@/lib/i18n";

// Search engines (SEO) and AI assistants (GEO) read the same things: a clear
// description, structured data that says who the page is about, and links to
// the profiles that confirm it. Only verified facts go here.

export const siteUrl = "https://donatocorbacio.dev";

export const description: Localized = {
  en: "Donato Corbacio, software developer in Monopoli (Bari), Italy. Java and Spring Boot backends with security and tests, and applied AI in Python. Creator of BCM, a contract manager running online with a local AI.",
  it: "Donato Corbacio, sviluppatore software a Monopoli (Bari). Backend in Java e Spring Boot con sicurezza e test, e AI applicata in Python. Ha creato BCM, un gestionale dei contratti online con un'AI locale.",
};

export const ogImage: Record<Locale, string> = { en: "/og-en.jpg", it: "/og-it.jpg" };

// schema.org data for the homepage: the person, the site and BCM.
export function jsonLd(lang: Locale) {
  const personId = `${siteUrl}/#person`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": personId,
        name: person.name,
        url: `${siteUrl}/${lang}/`,
        jobTitle: "Software Developer",
        description: description[lang],
        address: { "@type": "PostalAddress", addressLocality: "Monopoli", addressRegion: "BA", addressCountry: "IT" },
        alumniOf: { "@type": "CollegeOrUniversity", name: "Università degli Studi di Bari Aldo Moro" },
        knowsAbout: ["Java", "Spring Boot", "Spring Security", "REST APIs", "MySQL", "Redis", "Docker", "Python", "Machine Learning", "Local language models", "Ollama", "FastAPI", "MLflow", "React", "Next.js", "TypeScript"],
        sameAs: [site.linkedin, site.github],
      },
      {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        url: siteUrl,
        name: person.name,
        inLanguage: ["en", "it"],
        author: { "@id": personId },
      },
      {
        "@type": "SoftwareApplication",
        name: "BCM",
        url: site.liveDemo,
        applicationCategory: "BusinessApplication",
        operatingSystem: "Web",
        description:
          lang === "it"
            ? "Gestionale web per contratti, scadenze e fatture dei fornitori delle piccole aziende, con lettura dei contratti tramite un modello linguistico locale e conferma umana."
            : "Web app for small companies' contracts, deadlines and supplier invoices, with contract reading by a local language model and human confirmation.",
        author: { "@id": personId },
        sameAs: links.filter((l) => l.href.includes("github")).map((l) => l.href),
      },
    ],
  };
}
