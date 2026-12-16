import type { Localized } from "@/content/profile";

// Privacy notice (GDPR art. 13). Facts checked 2026-12-16 against the live
// site: no cookies, no analytics, no forms, no third-party requests (fonts are
// self-hosted). Hosting and DNS: Cloudflare. Update `updated` on any change.

const L = (en: string, it: string): Localized => ({ en, it });

export const updated = "2026-12-16";

export const privacy = {
  metaTitle: L("Privacy notice", "Informativa sulla privacy"),
  metaDescription: L(
    "How donatocorbacio.dev handles personal data: no cookies, no analytics, only the technical logs of the hosting provider.",
    "Come donatocorbacio.dev tratta i dati personali: nessun cookie, nessuna statistica, solo i log tecnici del fornitore di hosting.",
  ),
  back: L("Back to the home page", "Torna alla home"),
  title: L("Privacy notice", "Informativa sulla privacy"),
  lede: L(
    "This site does not use cookies, does not track visitors and does not collect data through forms. Here is what happens when you visit it.",
    "Questo sito non usa cookie, non traccia chi lo visita e non raccoglie dati con moduli. Ecco cosa succede quando lo apri.",
  ),
  updatedLabel: L("Last updated", "Ultimo aggiornamento"),
  sections: [
    {
      title: L("Who is responsible", "Chi è il titolare"),
      body: [
        L(
          "The data controller is Donato Corbacio, Monopoli (Bari), Italy. You can contact me through LinkedIn.",
          "Il titolare del trattamento è Donato Corbacio, Monopoli (Bari), Italia. Puoi contattarmi tramite LinkedIn.",
        ),
      ],
      linkedin: true,
    },
    {
      title: L("What this site does not do", "Cosa questo sito non fa"),
      body: [
        L(
          "No cookies, no analytics or advertising tools, no social media widgets and no contact forms. Fonts and images are served from this site, so your browser does not contact other services while you read it.",
          "Niente cookie, niente strumenti di statistica o pubblicità, niente widget dei social e niente moduli di contatto. Font e immagini sono serviti da questo sito, quindi mentre leggi il browser non contatta altri servizi.",
        ),
      ],
    },
    {
      title: L("Technical data from hosting", "I dati tecnici dell'hosting"),
      body: [
        L(
          "The site is hosted by Cloudflare, Inc. To deliver the pages and protect the site from attacks, Cloudflare processes the technical data that every browser sends: IP address, browser type, page requested, date and time.",
          "Il sito è ospitato da Cloudflare, Inc. Per consegnare le pagine e proteggere il sito dagli attacchi, Cloudflare tratta i dati tecnici che ogni browser invia: indirizzo IP, tipo di browser, pagina richiesta, data e ora.",
        ),
        L(
          "The legal basis is the legitimate interest in keeping the site online and secure (art. 6(1)(f) GDPR). I only see aggregated statistics, not individual visitors. Cloudflare keeps these data only as long as it needs them to deliver the site and keep it secure, according to its own policy; I don't download or store them. Cloudflare may process data in the United States: it is certified under the EU-US Data Privacy Framework and also uses the European Commission's standard contractual clauses, as described in its privacy policy.",
          "La base giuridica è il legittimo interesse a mantenere il sito online e sicuro (art. 6, par. 1, lett. f del GDPR). Io vedo solo statistiche aggregate, non i singoli visitatori. Cloudflare conserva questi dati solo per il tempo necessario a consegnare il sito e a mantenerlo sicuro, secondo la sua informativa; io non li scarico né li conservo. Cloudflare può trattare i dati negli Stati Uniti: aderisce all'EU-US Data Privacy Framework e usa anche le clausole contrattuali standard della Commissione europea, come descritto nella sua informativa.",
        ),
      ],
      cloudflare: true,
    },
    {
      title: L("Links to other sites", "Link ad altri siti"),
      body: [
        L(
          "The site links to LinkedIn, GitHub and the BCM demo. Once you open them, their own privacy notices apply.",
          "Il sito contiene link a LinkedIn, GitHub e alla demo di BCM. Quando li apri, valgono le loro informative.",
        ),
      ],
    },
    {
      title: L("Your rights", "I tuoi diritti"),
      body: [
        L(
          "You can ask for access to your data, correction, deletion or restriction of processing, and you can object to it (articles 15 to 21 GDPR). You also have the right to lodge a complaint with the Italian Data Protection Authority (Garante per la protezione dei dati personali, garanteprivacy.it).",
          "Puoi chiedere l'accesso ai tuoi dati, la rettifica, la cancellazione o la limitazione del trattamento, e puoi opporti (articoli da 15 a 21 del GDPR). Hai anche il diritto di presentare reclamo al Garante per la protezione dei dati personali (garanteprivacy.it).",
        ),
      ],
    },
  ],
  footerLink: L("Privacy", "Privacy"),
};

export const cloudflarePolicy = "https://www.cloudflare.com/privacypolicy/";
