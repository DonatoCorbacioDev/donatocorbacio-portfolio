import type { Locale } from "@/lib/i18n";

// Interface labels (navigation, buttons, headings). Profile facts live in profile.ts.
const en = {
  skipToContent: "Skip to content",
  nav: {
    projects: "Projects",
    experience: "Experience",
    about: "About",
    contact: "Contact",
  },
  languageSwitch: {
    label: "Italiano",
    ariaLabel: "Read this page in Italian",
  },
  sections: {
    experience: "Experience",
    education: "Education",
  },
  present: "Present",
};

// `Dictionary` is the shape of the English object: the Italian one must match it exactly.
export type Dictionary = typeof en;

const it: Dictionary = {
  skipToContent: "Vai al contenuto",
  nav: {
    projects: "Progetti",
    experience: "Esperienza",
    about: "Chi sono",
    contact: "Contatti",
  },
  languageSwitch: {
    label: "English",
    ariaLabel: "Leggi questa pagina in inglese",
  },
  sections: {
    experience: "Esperienza",
    education: "Formazione",
  },
  present: "In corso",
};

const dictionaries: Record<Locale, Dictionary> = { en, it };

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}
