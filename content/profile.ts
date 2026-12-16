// Single source of truth for profile facts shown on the site.
// Only verified information goes here. Anything still to confirm is
// marked with `verified: false` and must not be rendered until confirmed.

// Una stringa in due lingue: ogni testo visibile ha la versione EN e IT.
export type Localized = { en: string; it: string };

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
  headline: {
    en: "Software Developer | Java, Python & Applied AI",
    it: "Software Developer | Java, Python & Applied AI",
  } satisfies Localized,
  location: { en: "Monopoli (Bari), Italy", it: "Monopoli (Bari), Italia" },
  availability: {
    en: "Open to software development roles and professional collaborations.",
    it: "Disponibile per ruoli nello sviluppo software e collaborazioni professionali.",
  } satisfies Localized,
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
    role: { en: "Machine Learning Intern", it: "Tirocinante Machine Learning" },
    location: "Bari",
    period: { start: "2026-02", end: "2026-05" },
    highlights: [
      {
        en: "Python pipelines for classifying bioacoustic recordings, plus time series forecasting work.",
        it: "Pipeline Python per la classificazione di registrazioni bioacustiche e attività di Time Series Forecasting.",
      },
      {
        en: "Data preprocessing, augmentation and model evaluation (precision, recall, F1; MAE, RMSE).",
        it: "Preprocessing e augmentation dei dati, valutazione dei modelli (precision, recall, F1; MAE, RMSE).",
      },
      {
        en: "Batch inference scripts with logging, on Linux/WSL with Docker and Git.",
        it: "Script di inferenza batch con logging, su Linux/WSL con Docker e Git.",
      },
    ],
    technologies: ["Python", "Machine Learning", "Docker", "Linux", "WSL"],
    verified: true,
  },
  {
    id: "accenture",
    organization: "Accenture",
    role: { en: "Full Stack Developer Intern", it: "Tirocinante Full Stack Developer" },
    location: "Bari",
    period: { start: "2024-05", end: "2024-08" },
    highlights: [
      {
        en: "Built an end-to-end web application for contract management, back end and front end.",
        it: "Ho realizzato un'applicazione web end-to-end per la gestione dei contratti, back-end e front-end.",
      },
      {
        en: "Relational data model on MySQL, role-based users and permissions, REST services tested with Postman.",
        it: "Modello dati relazionale su MySQL, utenti e permessi per ruolo, servizi REST verificati con Postman.",
      },
    ],
    technologies: ["Java", "Spring Boot", "Angular", "MySQL", "REST API"],
    verified: true,
  },
  {
    id: "japan-car",
    organization: "Japan Car",
    role: { en: "Mechatronics Technician", it: "Tecnico meccatronico" },
    location: "Monopoli",
    period: { start: "2011-11", end: "2020-02" },
    highlights: [
      {
        en: "Electronic and software diagnostics on multi-brand vehicles: finding the root cause before replacing parts.",
        it: "Diagnosi elettronica e software su veicoli multimarca: trovare la causa prima di sostituire componenti.",
      },
      {
        en: "Scheduled and unscheduled repairs carried out independently, with direct customer contact.",
        it: "Manutenzione ordinaria e straordinaria in autonomia, con gestione diretta dei clienti.",
      },
    ],
    technologies: [],
    verified: true,
  },
];

export const education: Education[] = [
  {
    id: "mtm",
    institution: "MTM Project",
    title: {
      en: "IFTS programme: Python and Generative AI",
      it: "Percorso IFTS: Python e AI Generativa",
    },
    period: { start: "2025-10", end: "2026-06" },
    verified: true,
  },
  {
    id: "uniba",
    institution: "Università degli Studi di Bari Aldo Moro",
    title: {
      en: "Bachelor's degree in Computer Science and Software Production Technologies",
      it: "Laurea in Informatica e Tecnologie per la Produzione del Software",
    },
    period: { start: "2020-11", end: "2024-12" },
    verified: true,
  },
  {
    id: "diploma",
    institution: "I.P.S.I.A.M.",
    title: {
      en: "Technical high school diploma in industrial electronics",
      it: "Diploma di Perito Tecnico Industriale Elettronico",
    },
    period: { start: "2006-09", end: "2011-07" },
    verified: true,
  },
  {
    id: "academyrapido",
    institution: "AcademyRapido",
    title: {
      en: "ReadyForIT programme: AI & Business Automation",
      it: "Percorso ReadyForIT: AI & Business Automation",
    },
    // Lessons ended 2025-12, certificate issued 2026-02 (confirmed 2026-12-16).
    // Kept off the site timeline on purpose.
    period: { start: "2025-09", end: "2026-02" },
    verified: false,
  },
];
