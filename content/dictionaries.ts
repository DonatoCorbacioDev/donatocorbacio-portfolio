import type { Locale } from "@/lib/i18n";

// Interface labels (navigation, buttons). Profile facts live in profile.ts,
// homepage copy in home.ts.
const en = {
  skipToContent: "Skip to content",
  mainNav: "Main",
  menu: "Menu",
  nav: {
    work: "Work",
    how: "How it works",
    about: "About",
    contact: "Contact",
  },
  languageSwitch: {
    label: "Italiano",
    ariaLabel: "Read this page in Italian",
  },
  cv: "Download CV",
};

// `Dictionary` is the shape of the English object: the Italian one must match it exactly.
export type Dictionary = typeof en;

const it: Dictionary = {
  skipToContent: "Vai al contenuto",
  mainNav: "Principale",
  menu: "Menu",
  nav: {
    work: "Progetti",
    how: "Come funziona",
    about: "Chi sono",
    contact: "Contatti",
  },
  languageSwitch: {
    label: "English",
    ariaLabel: "Leggi questa pagina in inglese",
  },
  cv: "Scarica il CV",
};

const dictionaries: Record<Locale, Dictionary> = { en, it };

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}
