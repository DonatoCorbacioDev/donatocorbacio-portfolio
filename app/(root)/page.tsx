import Link from "next/link";

// A static site cannot redirect on the server, so "/" picks the language in the
// browser: Italian browsers go to /it/, everyone else to /en/.
const redirectScript = `location.replace(/^it\\b/i.test(navigator.language) ? "/it/" : "/en/");`;

export default function LanguageEntry() {
  return (
    <main>
      <script dangerouslySetInnerHTML={{ __html: redirectScript }} />
      {/* Fallback when JavaScript is off: the user chooses. */}
      <p>
        <Link href="/en/" hrefLang="en">English</Link> · <Link href="/it/" hrefLang="it" lang="it">Italiano</Link>
      </p>
    </main>
  );
}
