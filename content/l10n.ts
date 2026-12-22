import type { Localized } from "@/content/profile";
import de from "./translations/de";
import fr from "./translations/fr";
import es from "./translations/es";

// Every visible text is written once in English and Italian. German, French and Spanish
// are looked up by the English text, and a missing translation stops the build,
// so no page can show up half translated.

function pick(table: Record<string, string>, lang: string, en: string): string {
  const value = table[en];
  if (value === undefined) {
    if (process.env.L10N_COLLECT) {
      ((globalThis as { l10nMissing?: string[] }).l10nMissing ??= []).push(en);
      return en;
    }
    throw new Error(`Missing ${lang} translation for: ${en}`);
  }
  return value;
}

export function L(en: string, it: string): Localized {
  return { en, it, de: pick(de, "de", en), fr: pick(fr, "fr", en), es: pick(es, "es", en) };
}
