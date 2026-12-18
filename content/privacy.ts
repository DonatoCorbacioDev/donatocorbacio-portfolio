import { L } from "@/content/l10n";

// Privacy notice (GDPR art. 13). Facts checked 2026-12-16 against the live
// site: no cookies, no analytics, no forms, no third-party requests (fonts are
// self-hosted). Hosting and DNS: Cloudflare. Mailbox: Zoho Mail, EU region
// (checked 2026-12-18). Update `updated` on any change.


export const updated = "2026-12-18";

export const privacy = {
  metaTitle: L("Privacy notice", "Informativa sulla privacy"),
  metaDescription: L(
    "How donatocorbacio.dev handles personal data: no cookies, no tracking or analytics tools, only the hosting provider's technical logs and the emails you choose to send me.",
    "Come donatocorbacio.dev tratta i dati personali: nessun cookie, nessuno strumento di tracciamento o di statistica, solo i log tecnici del fornitore di hosting e le email che scegli di mandarmi.",
  ),
  back: L("Back to the home page", "Torna alla home"),
  title: L("Privacy notice", "Informativa sulla privacy"),
  lede: L(
    "This site does not use cookies, does not track visitors and does not collect data through forms. Here is what happens when you visit it or write to me.",
    "Questo sito non usa cookie, non traccia chi lo visita e non raccoglie dati con moduli. Ecco cosa succede quando lo apri o mi scrivi.",
  ),
  updatedLabel: L("Last updated", "Ultimo aggiornamento"),
  sections: [
    {
      title: L("Who is responsible", "Chi è il titolare"),
      body: [
        L(
          "The data controller is Donato Corbacio, Monopoli (Bari), Italy. You can contact me by email.",
          "Il titolare del trattamento è Donato Corbacio, Monopoli (Bari), Italia. Puoi contattarmi per email.",
        ),
      ],
      email: true,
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
          "The legal basis is the legitimate interest in keeping the site online and secure (art. 6(1)(f) GDPR). These logs are kept by Cloudflare, not by me. In the Cloudflare dashboard I mostly see totals, such as the number of requests per day; details of a single request, including its IP address, appear only for requests blocked as possible attacks, and I use them only for security. Cloudflare keeps the logs only as long as it needs them to deliver the site and protect it from attacks, as set out in its privacy policy; I don't download, store or combine them with other data. Cloudflare may process data in the United States: it is certified under the EU-US Data Privacy Framework and also uses the European Commission's standard contractual clauses, as described in its privacy policy.",
          "La base giuridica è il legittimo interesse a mantenere il sito online e sicuro (art. 6, par. 1, lett. f del GDPR). Questi log li conserva Cloudflare, non io. Nella dashboard di Cloudflare vedo soprattutto dei totali, come il numero di richieste al giorno; i dettagli di una singola richiesta, compreso l'indirizzo IP, compaiono solo per le richieste bloccate come possibili attacchi, e li uso solo per la sicurezza. Cloudflare tiene i log solo per il tempo necessario a consegnare il sito e a proteggerlo dagli attacchi, come indicato nella sua informativa; io non li scarico, non li conservo e non li unisco ad altri dati. Cloudflare può trattare i dati negli Stati Uniti: aderisce all'EU-US Data Privacy Framework e usa anche le clausole contrattuali standard della Commissione europea, come descritto nella sua informativa.",
        ),
      ],
      cloudflare: true,
    },
    {
      title: L("If you write to me by email", "Se mi scrivi per email"),
      body: [
        L(
          "If you write to me, I receive your email address, your name and whatever you put in the message. I use them only to reply and to follow up on your request, not for newsletters or advertising, and I don't pass them to others for their own purposes.",
          "Se mi scrivi, ricevo il tuo indirizzo email, il tuo nome e quello che metti nel messaggio. Li uso solo per risponderti e per seguire la tua richiesta, non per newsletter o pubblicità, e non li passo ad altri per le loro finalità.",
        ),
        L(
          "The legal basis is taking steps at your request before a possible contract (art. 6(1)(b) GDPR) or, for other messages, the legitimate interest in replying to you (art. 6(1)(f) GDPR). I keep messages for as long as needed to handle the request and any working relationship that follows; you can ask me to delete them at any time.",
          "La base giuridica è l'esecuzione di misure precontrattuali richieste da te (art. 6, par. 1, lett. b del GDPR) oppure, per gli altri messaggi, il legittimo interesse a risponderti (art. 6, par. 1, lett. f del GDPR). Conservo i messaggi per il tempo necessario a gestire la richiesta e l'eventuale rapporto di lavoro che ne nasce; puoi chiedermi di cancellarli in qualsiasi momento.",
        ),
        L(
          "The mailbox is provided by Zoho Mail, on an account in Zoho's European data centre region. How Zoho processes data, including any transfers outside the European Union, is described in its privacy policy.",
          "La casella è fornita da Zoho Mail, con un account nella regione europea dei data center di Zoho. Come Zoho tratta i dati, compresi eventuali trasferimenti fuori dall'Unione europea, è descritto nella sua informativa.",
        ),
      ],
      zoho: true,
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
  cloudflareLink: L("Cloudflare privacy policy", "Informativa privacy di Cloudflare"),
  zohoLink: L("Zoho privacy policy", "Informativa privacy di Zoho"),
};

export const cloudflarePolicy = "https://www.cloudflare.com/privacypolicy/";
export const zohoPolicy = "https://www.zoho.com/privacy.html";
