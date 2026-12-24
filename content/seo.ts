import type { Localized } from "@/content/profile";
import { links, person, site } from "@/content/profile";
import { locales, type Locale } from "@/lib/i18n";

// Search engines (SEO) and AI assistants (GEO) read the same things: a clear
// description, structured data that says who the page is about, and links to
// the profiles that confirm it. Only verified facts go here.

export const siteUrl = "https://donatocorbacio.dev";
export const googleVerification = "CWMVWGVZehFOdZuElgzJYsytqB3a0BCCOP3VFAPdCLY";

export const description: Localized = {
  en: "Donato Corbacio, software developer in Monopoli (Bari), Italy. Java and Spring Boot backends with security and tests, and applied AI in Python. Creator of BCM, a contract manager running online with a local AI.",
  it: "Donato Corbacio, sviluppatore software a Monopoli (Bari). Backend in Java e Spring Boot con sicurezza e test, e AI applicata in Python. Ha creato BCM, un gestionale dei contratti online con un'AI locale.",
  de: "Donato Corbacio, Softwareentwickler in Monopoli (Bari), Italien. Backends mit Java und Spring Boot, mit Sicherheit und Tests, und angewandte KI mit Python. Er hat BCM entwickelt, eine Vertragsverwaltung, die online mit einer lokalen KI läuft.",
  fr: "Donato Corbacio, développeur logiciel à Monopoli (Bari), Italie. Backends Java et Spring Boot avec sécurité et tests, et IA appliquée en Python. Il a créé BCM, un logiciel de gestion des contrats en ligne avec une IA locale.",
  es: "Donato Corbacio, desarrollador de software en Monopoli (Bari), Italia. Backends con Java y Spring Boot, con seguridad y pruebas, e IA aplicada con Python. Ha creado BCM, un software de gestión de contratos que funciona en línea con una IA local.",
};

// German, French and Spanish reuse the English card: its headline is part of the image.
export const ogImage: Record<Locale, string> = { en: "/og-en.jpg", it: "/og-it.jpg", de: "/og-en.jpg", fr: "/og-en.jpg", es: "/og-en.jpg" };

const bcmDescription: Record<Locale, string> = {
  en: "Web app for small companies' contracts, deadlines and supplier invoices, with contract reading by a local language model and human confirmation.",
  it: "Gestionale web per contratti, scadenze e fatture dei fornitori delle piccole aziende, con lettura dei contratti tramite un modello linguistico locale e conferma umana.",
  de: "Webanwendung für Verträge, Fristen und Lieferantenrechnungen kleiner Unternehmen, mit Vertragslektüre durch ein lokales Sprachmodell und menschlicher Bestätigung.",
  fr: "Application web pour les contrats, les échéances et les factures fournisseurs des petites entreprises, avec lecture des contrats par un modèle de langage local et confirmation humaine.",
  es: "Aplicación web para los contratos, los plazos y las facturas de proveedores de las pequeñas empresas, con lectura de los contratos mediante un modelo de lenguaje local y confirmación humana.",
};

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
        inLanguage: [...locales],
        author: { "@id": personId },
      },
      {
        "@type": "SoftwareApplication",
        name: "BCM",
        url: site.liveDemo,
        applicationCategory: "BusinessApplication",
        operatingSystem: "Web",
        description: bcmDescription[lang],
        author: { "@id": personId },
        sameAs: links.filter((l) => l.href.includes("github")).map((l) => l.href),
      },
    ],
  };
}
