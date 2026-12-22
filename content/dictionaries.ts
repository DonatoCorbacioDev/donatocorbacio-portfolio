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
    services: "For companies",
    about: "About",
    contact: "Contact",
    write: "Contact me",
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
    services: "Per le aziende",
    about: "Chi sono",
    contact: "Contatti",
    write: "Contattami",
  },
  cv: "Scarica il CV",
};

const de: Dictionary = {
  skipToContent: "Zum Inhalt springen",
  mainNav: "Hauptmenü",
  menu: "Menü",
  nav: {
    work: "Projekte",
    how: "So funktioniert's",
    services: "Für Unternehmen",
    about: "Über mich",
    contact: "Kontakt",
    write: "Kontakt",
  },
  cv: "Lebenslauf herunterladen",
};

const fr: Dictionary = {
  skipToContent: "Aller au contenu",
  mainNav: "Principal",
  menu: "Menu",
  nav: {
    work: "Projets",
    how: "Fonctionnement",
    services: "Entreprises",
    about: "À propos",
    contact: "Contact",
    write: "Me contacter",
  },
  cv: "Télécharger le CV",
};

const es: Dictionary = {
  skipToContent: "Ir al contenido",
  mainNav: "Principal",
  menu: "Menú",
  nav: {
    work: "Proyectos",
    how: "Cómo funciona",
    services: "Empresas",
    about: "Sobre mí",
    contact: "Contacto",
    write: "Contactar",
  },
  cv: "Descargar el CV",
};

const dictionaries: Record<Locale, Dictionary> = { en, it, de, fr, es };

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}
