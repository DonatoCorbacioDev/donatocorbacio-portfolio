import { person } from "@/content/profile";
import { privacy } from "@/content/privacy";
import { t, type Locale } from "@/lib/i18n";

export default function Footer({ lang }: { lang: Locale }) {
  return (
    <footer className="foot">
      <div className="wrap foot-in">
        <span>© {new Date().getFullYear()} {person.name}</span>
        <span className="foot-r">
          <span>{t(person.location, lang)}</span>
          <a href={`/${lang}/privacy/`}>{t(privacy.footerLink, lang)}</a>
        </span>
      </div>
    </footer>
  );
}
