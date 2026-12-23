import Icon from "@/components/Icon";
import { contact } from "@/content/home";
import { site } from "@/content/profile";
import { t, type Locale } from "@/lib/i18n";

// Opens the visitor's mail app with the subject and the first lines ready.
export const mailto = (lang: Locale) =>
  `mailto:${site.email}?subject=${encodeURIComponent(t(contact.mailSubject, lang))}&body=${encodeURIComponent(t(contact.mailBody, lang).replace(/\n/g, "\r\n"))}`;

const newTabLabel: Record<Locale, string> = {
  en: "opens in a new tab",
  it: "si apre in una nuova scheda",
  de: "öffnet in einem neuen Tab",
  fr: "s'ouvre dans un nouvel onglet",
  es: "se abre en una pestaña nueva",
};

// Email, WhatsApp, LinkedIn, GitHub and Instagram as icon links.
export default function Social({ lang, className = "social" }: { lang: Locale; className?: string }) {
  const newTab = newTabLabel[lang];
  const items = [
    { name: "WhatsApp" as const, href: site.whatsapp },
    { name: "LinkedIn" as const, href: site.linkedin },
    { name: "GitHub" as const, href: site.github },
    { name: "Instagram" as const, href: site.instagram },
  ];
  return (
    <span className={className}>
      <a href={mailto(lang)} aria-label={`Email: ${site.email}`} title={site.email}>
        <Icon name="Email" />
      </a>
      {items.map((i) => (
        <a
          key={i.name}
          href={i.href}
          target="_blank"
          rel={i.name === "WhatsApp" ? "noopener noreferrer" : "me noopener noreferrer"}
          aria-label={`${i.name} (${newTab})`}
          title={i.name}
        >
          <Icon name={i.name} />
        </a>
      ))}
    </span>
  );
}
