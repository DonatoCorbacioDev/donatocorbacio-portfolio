import { L } from "@/content/l10n";
import type { Localized } from "@/content/profile";

// Questions and answers for the panel in the corner. Every answer is written
// here in advance and repeats facts already on the site: no AI, no prices.

export type AskText<T> = {
  open: T; title: T; intro: T; close: T; list: T; log: T; you: T;
  write: T; writeText: T; writeSoon: T; message: T;
};

export const askText: AskText<Localized> = {
  open: L("Any questions?", "Hai una domanda?"),
  title: L("Questions and answers", "Domande e risposte"),
  intro: L("Choose a question. The answers are already written, this is not an AI chat.", "Scegli una domanda. Le risposte sono già scritte, non è una chat con l'AI."),
  close: L("Close", "Chiudi"),
  list: L("Questions", "Domande"),
  log: L("Answers", "Risposte"),
  you: L("You asked:", "Hai chiesto:"),
  write: L("Would you rather write to me?", "Preferisci scrivermi?"),
  writeText: L("I'll reply within two working days.", "Ti rispondo entro due giorni lavorativi."),
  // Monday to Friday, 9:00 to 18:00 in Italy (lib/callDays.ts).
  writeSoon: L("At this time of day I usually reply the same day, on WhatsApp too.", "In questo orario di solito rispondo in giornata, anche su WhatsApp."),
  message: L("Send a message", "Lascia un messaggio"),
};

// `href` is relative to the language, "demo" is the BCM demo in that language.
export const questions: { id: string; q: Localized; a: Localized; link?: { label: Localized; href: string } }[] = [
  {
    id: "company",
    q: L("What can you do for my company?", "Cosa puoi fare per la mia azienda?"),
    a: L(
      "I build tools that cut down manual work, such as data retyped by hand, deadlines tracked in a spreadsheet or information buried in PDFs. We start from how you work today, then I build only what you need.",
      "Realizzo strumenti che riducono il lavoro manuale, come i dati ricopiati a mano, le scadenze seguite su Excel o le informazioni da cercare nei PDF. Partiamo da come lavorate oggi, poi realizzo solo quello che serve.",
    ),
    link: { label: L("See some examples", "Guarda alcuni esempi"), href: "#examples" },
  },
  {
    id: "area",
    q: L("Do you only work locally?", "Lavori solo in zona?"),
    a: L("No, I can work remotely with companies all over Italy. If you are near Monopoli or Bari, we can also meet in person.", "No, posso lavorare da remoto con aziende di tutta Italia. Se siete vicino a Monopoli o a Bari possiamo anche vederci di persona."),
  },
  {
    id: "cost",
    q: L("How much does it cost?", "Quanto costa?"),
    a: L(
      "It depends on what you need, so we talk about it directly, once I have understood the problem. The first conversation is free, even just in writing.",
      "Dipende da cosa ti serve, quindi ne parliamo direttamente, dopo che ho capito il problema. Il primo confronto è gratuito, anche solo per iscritto.",
    ),
  },
  {
    id: "ai",
    q: L("How do you use AI?", "Come usi l'AI?"),
    a: L("To read documents and suggest information. It shows where it found each piece, and a person decides. In BCM the model runs on my own server, so contracts are not sent to outside AI services.", "Per leggere documenti e proporre dati. L'AI mostra da dove li ha presi, e decide sempre una persona. In BCM il modello gira sul mio server, quindi i contratti non vengono inviati a servizi AI esterni."),
    link: { label: L("See how it works in BCM", "Guarda come funziona in BCM"), href: "bcm/" },
  },
  {
    id: "work",
    q: L("Can I see something you've built?", "Posso vedere un tuo lavoro?"),
    a: L(
      "Yes. BCM manages contracts and supplier invoices, and I designed and built it myself. The demo is online, with data from a fictional company.",
      "Sì. BCM gestisce contratti e fatture dei fornitori, e l'ho progettato e sviluppato io. La demo è online, con i dati di un'azienda inventata.",
    ),
    link: { label: L("Try the demo (in Italian)", "Prova la demo"), href: "demo" },
  },
  {
    id: "role",
    q: L("Are you open to a job?", "Sei disponibile per un ruolo in azienda?"),
    a: L(
      "Yes, on-site, hybrid or remote. I work mainly with Java and Spring Boot on the backend, and with Python on applied AI.",
      "Sì, in sede, ibrido o da remoto. Lavoro soprattutto con Java e Spring Boot sul backend, e con Python sull'AI applicata.",
    ),
    link: { label: L("Experience and studies", "Esperienza e studi"), href: "#about" },
  },
  {
    id: "partners",
    q: L("Do you work with agencies and software houses?", "Collabori con agenzie e software house?"),
    a: L("Yes, on backend, integrations and AI.", "Sì, su backend, integrazioni e AI."),
  },
];
