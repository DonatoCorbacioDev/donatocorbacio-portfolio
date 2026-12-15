import type { Localized } from "@/content/profile";

// The only languages the site is built in. Adding one here makes TypeScript
// point at every dictionary and text that is missing it.
export const locales = ["en", "it"] as const;

export type Locale = (typeof locales)[number]; // "en" | "it"

export const defaultLocale: Locale = "en";

// Type guard: after `if (hasLocale(x))`, TypeScript knows x is "en" | "it".
export function hasLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

// Picks the right language from a { en, it } text.
export function t(text: Localized, locale: Locale): string {
  return text[locale];
}
