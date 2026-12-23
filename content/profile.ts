import { L } from "@/content/l10n";
import type { Locale } from "@/lib/i18n";

// Single source of truth for profile facts shown on the site.
// Only verified information goes here. Anything still to confirm is
// marked with `verified: false` and must not be rendered until confirmed.

// One string in every language of the site. Write it with L(en, it): German
// and French come from content/translations, keyed by the English text.
export type Localized = { en: string; it: string; de: string; fr: string; es: string };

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
  highlights?: Localized[];
  link?: { label: Localized; href: string }; // something the reader can open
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
} as const;

// Pages and files that do not exist yet stay null and are not linked.
export const site = {
  liveDemo: "https://bcm.donatocorbacio.dev",
  email: "dc@donatocorbacio.dev",
  // WhatsApp Business short link: it does not contain the phone number.
  whatsapp: "https://wa.me/message/MIA6BKE5AMZPF1",
  linkedin: "https://www.linkedin.com/in/donato-corbacio",
  github: "https://github.com/DonatoCorbacioDev",
  instagram: "https://www.instagram.com/donatocorbacio.dev/",
  cv: null as string | null, // the CV is never committed; how it is served is still open
  // Plain file in public/, tracked in the repo.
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
      L("Applied research on recognising sounds in bioacoustic recordings, with Python pipelines to prepare balanced datasets and train neural networks.", "Ricerca applicata sul riconoscimento dei suoni in registrazioni bioacustiche, con pipeline Python per preparare dataset bilanciati e addestrare reti neurali."),
      L("Compared the models I trained from scratch with an existing pre-trained one, using accuracy and F1-score.", "Confronto tra i modelli addestrati da zero e uno già addestrato, con accuracy e F1-score."),
      L("Time series forecasting, on Linux with Docker.", "Previsione di serie temporali, su Linux con Docker."),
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
      L("Built a contract management web application, with more than 10 REST endpoints in Java and Spring Boot.", "Ho sviluppato un'applicazione web per la gestione dei contratti, con oltre 10 endpoint REST in Java e Spring Boot."),
      L("MySQL data model with two levels of user access, Angular components and API checks with Postman.", "Schema MySQL con due livelli di accesso per gli utenti, componenti Angular e verifica delle API con Postman."),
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
      L("Electronic and software diagnostics on multi-brand vehicles, finding the root cause before replacing parts.", "Diagnosi elettronica e software su veicoli multimarca, per trovare la causa prima di sostituire componenti."),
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
    title: L("IFTS programme in Python and Generative AI", "Percorso IFTS in Python e AI Generativa"),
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
    title: L("ReadyForIT programme, AI & Business Automation", "Percorso ReadyForIT, AI & Business Automation"),
    // Lessons 2025-09 to 2025-12, certificate of completion dated 2026-02-04
    // (seen 2026-12-22). Workflows: github.com/DonatoCorbacioDev/n8n-business-automation
    period: { start: "2025-09", end: "2025-12" },
    highlights: [L("Business process automation with n8n and Google Gemini, including a chatbot that answers from PDFs (RAG). Certificate of completion, February 2026.", "Automazioni di processi aziendali con n8n e Google Gemini, tra cui un chatbot che risponde leggendo dei PDF (RAG). Attestato di completamento, febbraio 2026.")],
    link: { label: L("See the course workflows on GitHub", "Guarda i workflow del corso su GitHub"), href: "https://github.com/DonatoCorbacioDev/n8n-business-automation" },
    verified: true,
  },
];

// Shown next to the demo on non-Italian pages: /en has an English landing page,
// but the app behind "Try the demo" is in Italian (checked 2026-12-19).
export const demoLanguageNote = L("The demo opens on an English introduction, but the app itself is in Italian, because BCM is built for Italian companies.", "La demo è in italiano perché BCM è pensato per le aziende italiane.");

// The BCM demo exists in Italian and English: Italian pages open the Italian
// one, every other language the English one.
export function demoUrl(lang: Locale): string {
  return lang === "it" ? site.liveDemo : `${site.liveDemo}/en`;
}
