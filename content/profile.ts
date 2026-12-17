import { L } from "@/content/l10n";
import type { Locale } from "@/lib/i18n";

// Single source of truth for profile facts shown on the site.
// Only verified information goes here. Anything still to confirm is
// marked with `verified: false` and must not be rendered until confirmed.

// One string in every language of the site. Write it with L(en, it): German
// and French come from content/translations, keyed by the English text.
export type Localized = { en: string; it: string; de: string; fr: string };

// "YYYY-MM": we only need month precision, and a string sorts correctly.
export type YearMonth = `${number}-${string}`;

export type Period = {
  start: YearMonth;
  end: YearMonth | null; // null = ongoing
};

export type Experience = {
  id: string;
  organization: string;
  role: Localized;
  location: string;
  period: Period;
  highlights: Localized[];
  technologies: string[];
  verified: boolean;
};

export type Education = {
  id: string;
  institution: string;
  title: Localized;
  period: Period | null; // null = dates not confirmed yet
  verified: boolean;
};

export type Link = {
  label: string;
  href: string;
};

export const person = {
  name: "Donato Corbacio",
  headline: L("Software Developer | Java, Python & Applied AI", "Software Developer | Java, Python & Applied AI"),
  location: L("Monopoli (Bari), Italy", "Monopoli (Bari), Italia"),
  availability: L("Open to software development roles and professional collaborations.", "Disponibile per ruoli nello sviluppo software e collaborazioni professionali."),
  // Email is intentionally absent until dc@donatocorbacio.dev is confirmed working.
} as const;

// Pages and files that do not exist yet stay null and are not linked.
export const site = {
  liveDemo: "https://bcm.donatocorbacio.dev",
  linkedin: "https://www.linkedin.com/in/donato-corbacio",
  github: "https://github.com/DonatoCorbacioDev",
  cv: null as string | null, // the CV is never committed; how it is served is still open
  // The photo is kept out of the repo (.gitignore) until Donato decides.
  photo: "/img/donato.webp" as string | null,
};

export const links: Link[] = [
  { label: "GitHub", href: "https://github.com/DonatoCorbacioDev" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/donato-corbacio" },
  { label: "BCM live demo", href: "https://bcm.donatocorbacio.dev" },
];

export const experiences: Experience[] = [
  {
    id: "links",
    organization: "Links Management & Technology",
    // Title confirmed by Donato (2026-12-16); LinkedIn to be aligned.
    role: L("Machine Learning Intern", "Tirocinante Machine Learning"),
    location: "Bari",
    period: { start: "2026-02", end: "2026-05" },
    highlights: [
      L("Python pipelines for classifying bioacoustic recordings, plus time series forecasting work.", "Pipeline Python per la classificazione di registrazioni bioacustiche e attività di Time Series Forecasting."),
      L("Data preprocessing, augmentation and model evaluation (precision, recall, F1; MAE, RMSE).", "Preprocessing e augmentation dei dati, valutazione dei modelli (precision, recall, F1; MAE, RMSE)."),
      L("Batch inference scripts with logging, on Linux/WSL with Docker and Git.", "Script di inferenza batch con logging, su Linux/WSL con Docker e Git."),
    ],
    technologies: ["Python", "Machine Learning", "Docker", "Linux", "WSL"],
    verified: true,
  },
  {
    id: "accenture",
    organization: "Accenture",
    role: L("Full Stack Developer Intern", "Tirocinante Full Stack Developer"),
    location: "Bari",
    period: { start: "2024-05", end: "2024-08" },
    highlights: [
      L("Built an end-to-end web application for contract management, back end and front end.", "Ho realizzato un'applicazione web end-to-end per la gestione dei contratti, back-end e front-end."),
      L("Relational data model on MySQL, role-based users and permissions, REST services tested with Postman.", "Modello dati relazionale su MySQL, utenti e permessi per ruolo, servizi REST verificati con Postman."),
    ],
    technologies: ["Java", "Spring Boot", "Angular", "MySQL", "REST API"],
    verified: true,
  },
  {
    id: "japan-car",
    organization: "Japan Car",
    role: L("Mechatronics Technician", "Tecnico meccatronico"),
    location: "Monopoli",
    period: { start: "2011-11", end: "2020-02" },
    highlights: [
      L("Electronic and software diagnostics on multi-brand vehicles: finding the root cause before replacing parts.", "Diagnosi elettronica e software su veicoli multimarca: trovare la causa prima di sostituire componenti."),
      L("Scheduled and unscheduled repairs carried out independently, with direct customer contact.", "Manutenzione ordinaria e straordinaria in autonomia, con gestione diretta dei clienti."),
    ],
    technologies: [],
    verified: true,
  },
];

export const education: Education[] = [
  {
    id: "mtm",
    institution: "MTM Project",
    title: L("IFTS programme: Python and Generative AI", "Percorso IFTS: Python e AI Generativa"),
    period: { start: "2025-10", end: "2026-06" },
    verified: true,
  },
  {
    id: "uniba",
    institution: "Università degli Studi di Bari Aldo Moro",
    title: L("Bachelor's degree in Computer Science and Software Production Technologies", "Laurea in Informatica e Tecnologie per la Produzione del Software"),
    period: { start: "2020-11", end: "2024-12" },
    verified: true,
  },
  {
    id: "diploma",
    institution: "I.P.S.I.A.M.",
    title: L("Technical high school diploma in industrial electronics", "Diploma di Perito Tecnico Industriale Elettronico"),
    period: { start: "2006-09", end: "2011-07" },
    verified: true,
  },
  {
    id: "academyrapido",
    institution: "AcademyRapido",
    title: L("ReadyForIT programme: AI & Business Automation", "Percorso ReadyForIT: AI & Business Automation"),
    // Lessons ended 2025-12, certificate issued 2026-02 (confirmed 2026-12-16).
    // Kept off the site timeline on purpose.
    period: { start: "2025-09", end: "2026-02" },
    verified: false,
  },
];

// Shown next to the demo on non-Italian pages: the app itself is in Italian.
export const demoLanguageNote = L("The demo screens are in Italian: BCM is built for Italian companies.", "La demo è in italiano: BCM è pensato per le aziende italiane.");

// The BCM demo exists in Italian and English: Italian pages open the Italian
// one, every other language the English one.
export function demoUrl(lang: Locale): string {
  return lang === "it" ? site.liveDemo : `${site.liveDemo}/en`;
}
