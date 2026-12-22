import type { Localized } from "@/content/profile";

// The only languages the site is built in. Adding one here makes TypeScript
// point at every dictionary and text that is missing it.
export const locales = ["en", "it", "de", "fr", "es"] as const;

export type Locale = (typeof locales)[number]; // "en" | "it" | "de" | "fr" | "es"

export const defaultLocale: Locale = "en";

// Type guard: after `if (hasLocale(x))`, TypeScript knows x is a Locale.
export function hasLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

// Picks the right language from a Localized text.
export function t(text: Localized, locale: Locale): string {
  return text[locale];
}

// Order of the flags in the language switch: Italian first.
export const switcherOrder: readonly Locale[] = ["it", "en", "de", "fr", "es"];

// Each language named in itself, for screen readers and tooltips.
export const languageNames: Record<Locale, string> = { it: "Italiano", en: "English", de: "Deutsch", fr: "Français", es: "Español" };

// Open Graph locale and date format of each language.
export const ogLocale: Record<Locale, string> = { en: "en_US", it: "it_IT", de: "de_DE", fr: "fr_FR", es: "es_ES" };
export const dateLocale: Record<Locale, string> = { en: "en-GB", it: "it-IT", de: "de-DE", fr: "fr-FR", es: "es-ES" };

// The same page in every language, for hreflang links: { en: "/en/bcm/", ... }.
export function alternates(path = ""): Record<Locale | "x-default", string> {
  const out = Object.fromEntries(locales.map((l) => [l, `/${l}/${path}`])) as Record<Locale, string>;
  return { ...out, "x-default": path ? `/en/${path}` : "/" };
}
