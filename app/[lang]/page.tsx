import Link from "next/link";
import { notFound } from "next/navigation";
import { getDictionary } from "@/content/dictionaries";
import { education, experiences, links, person } from "@/content/profile";
import { hasLocale, t } from "@/lib/i18n";

// Temporary, unstyled homepage: it checks that both languages render from the
// same content. Layout and visual design come after the design is approved.
export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();

  const dict = getDictionary(lang);
  const otherLang = lang === "en" ? "it" : "en";

  return (
    <>
      <header>
        <Link href={`/${otherLang}/`} hrefLang={otherLang} lang={otherLang} aria-label={dict.languageSwitch.ariaLabel}>
          {dict.languageSwitch.label}
        </Link>
      </header>
      <main>
        <h1>{person.name}</h1>
        <p>{t(person.headline, lang)}</p>
        <p>{t(person.availability, lang)}</p>

        <h2>{dict.sections.experience}</h2>
        <ul>
          {experiences
            .filter((item) => item.verified)
            .map((item) => (
              <li key={item.id}>
                {t(item.role, lang)}, {item.organization}
              </li>
            ))}
        </ul>

        <h2>{dict.sections.education}</h2>
        <ul>
          {education
            .filter((item) => item.verified)
            .map((item) => (
              <li key={item.id}>
                {t(item.title, lang)}, {item.institution}
              </li>
            ))}
        </ul>

        <ul>
          {links.map((link) => (
            <li key={link.href}>
              <a href={link.href}>{link.label}</a>
            </li>
          ))}
        </ul>
      </main>
    </>
  );
}
