import Link from "next/link";

// A static site cannot redirect on the server, so "/" picks the language in the
// browser: Italian, German, French and Spanish browsers get their language, everyone
// else English.
const redirectScript = `location.replace("/" + ((navigator.language.match(/^(it|de|fr|es)\\b/i) || [, "en"])[1].toLowerCase()) + "/");`;

export default function LanguageEntry() {
  return (
    <main>
      <script dangerouslySetInnerHTML={{ __html: redirectScript }} />
      {/* Fallback when JavaScript is off: the user chooses. */}
      <p>
        <Link href="/it/" hrefLang="it" lang="it">Italiano</Link> · <Link href="/en/" hrefLang="en">English</Link> ·{" "}
        <Link href="/de/" hrefLang="de" lang="de">Deutsch</Link> · <Link href="/fr/" hrefLang="fr" lang="fr">Français</Link> ·{" "}
        <Link href="/es/" hrefLang="es" lang="es">Español</Link>
      </p>
    </main>
  );
}
