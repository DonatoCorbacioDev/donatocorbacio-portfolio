import type { Localized } from "@/content/profile";

// BCM case study, in three reading levels: a summary for recruiters, the
// engineering for tech leads, and the context (limits, method) for both.
// Sources, checked 2026-12-16: bcm-v2 repositories, docker-compose.prod.yml,
// bcm-v2-ml/research/contract-terms/README.md, portfolio-kit project overview.
// Test and mutant counts are left out on purpose: they differ between sources.

const L = (en: string, it: string): Localized => ({ en, it });

export const meta = {
  title: L("BCM case study", "Caso di studio: BCM"),
  description: L(
    "How Donato Corbacio built BCM, a contract manager for small Italian companies: the problem, the product, a local AI that reads renewal terms, architecture, security, operations and limits.",
    "Come Donato Corbacio ha costruito BCM, un gestionale dei contratti per piccole aziende italiane: il problema, il prodotto, un'AI locale che legge le condizioni di rinnovo, architettura, sicurezza, gestione e limiti.",
  ),
};

export const intro = {
  back: L("Back to the homepage", "Torna alla homepage"),
  kicker: L("Case study", "Caso di studio"),
  title: L("BCM: the last day to cancel, before the contract renews itself", "BCM: l'ultimo giorno per disdire, prima che il contratto si rinnovi da solo"),
  lede: L(
    "A web app for small Italian companies that works out when each contract must be cancelled, sends a reminder in time, checks supplier e-invoices against the contract and keeps an invoice out of the payment file when its IBAN has changed.",
    "Un'applicazione web per piccole aziende italiane che calcola entro quando va disdetto ogni contratto, avvisa in tempo, confronta le fatture elettroniche dei fornitori con il contratto e tiene fuori dal file dei pagamenti una fattura il cui IBAN è cambiato.",
  ),
  demo: L("Try the live demo", "Prova la demo"),
  code: L("Source on GitHub", "Codice su GitHub"),
  facts: [
    { k: L("Role", "Ruolo"), v: L("Everything, on my own: product, backend, frontend, AI research and the production server", "Tutto, da solo: prodotto, backend, frontend, ricerca sull'AI e server di produzione") },
    { k: L("Timeline", "Periodo"), v: L("2025 – 2026", "2025 – 2026") },
    { k: L("Stack", "Tecnologie"), v: L("Java, Spring Boot, MySQL, Redis, Next.js, React, Python, Ollama, Docker", "Java, Spring Boot, MySQL, Redis, Next.js, React, Python, Ollama, Docker") },
    { k: L("Status", "Stato"), v: L("Online and free up to 15 contracts, with no paying customers yet", "Online e gratuito fino a 15 contratti, ancora senza clienti paganti") },
  ],
  codeLabel: L("All repositories", "Tutti i repository"),
  repos: [
    { name: L("Backend", "Backend"), repo: "bcm-v2-backend" },
    { name: L("Frontend", "Frontend"), repo: "bcm-v2-frontend" },
    { name: L("AI and research", "AI e ricerca"), repo: "bcm-v2-ml" },
    { name: L("Production", "Produzione"), repo: "bcm-v2-docker" },
  ],
};

export const toc = {
  label: L("On this page", "In questa pagina"),
  items: [
    { id: "problem", label: L("The problem", "Il problema") },
    { id: "product", label: L("What it does", "Cosa fa") },
    { id: "ai", label: L("The AI", "L'AI") },
    { id: "architecture", label: L("Architecture", "Architettura") },
    { id: "security", label: L("Security", "Sicurezza") },
    { id: "operations", label: L("Quality and operations", "Qualità e gestione") },
    { id: "limits", label: L("Limits and next steps", "Limiti e prossimi passi") },
  ],
};

export const problem = {
  title: L("Three risks a small company runs every month", "Tre rischi che una piccola azienda corre ogni mese"),
  items: [
    {
      t: L("A renewal nobody stopped", "Un rinnovo che nessuno ha fermato"),
      d: L(
        "Most supplier contracts renew themselves unless notice is given, often 60 or 90 days before the end. The end date is in the calendar, while the last day to give notice usually isn't.",
        "Molti contratti con i fornitori si rinnovano da soli se non arriva la disdetta, spesso 60 o 90 giorni prima della fine. La data di fine è in calendario, l'ultimo giorno per disdire quasi mai.",
      ),
    },
    {
      t: L("An invoice nobody checked", "Una fattura che nessuno ha controllato"),
      d: L(
        "A supplier bills a different amount, or bills twice, and without the contract next to the invoice nobody notices.",
        "Il fornitore fattura un importo diverso, o fattura due volte, e senza il contratto accanto alla fattura nessuno se ne accorge.",
      ),
    },
    {
      t: L("A bank account that changed", "Un conto corrente cambiato"),
      d: L(
        "An invoice arrives with a new IBAN. It may be a genuine change or an attempted fraud, so it has to be confirmed with the supplier, through a contact you already know, before paying.",
        "Arriva una fattura con un IBAN nuovo. Può essere un cambio vero o un tentativo di frode, quindi va confermato con il fornitore, tramite un contatto già noto, prima di pagare.",
      ),
    },
  ],
};

export const product = {
  title: L("What BCM does", "Cosa fa BCM"),
  intro: L(
    "The home page lists what needs doing, most urgent first: a changed bank account, then the last days to cancel, then contracts that are ending and invoices still to match.",
    "La home elenca cosa c'è da fare, partendo dal più urgente: un conto corrente cambiato, poi gli ultimi giorni per disdire, poi i contratti in scadenza e le fatture ancora da abbinare.",
  ),
  rows: [
    { t: L("Notice deadlines", "Termini di disdetta"), d: L("The last day to cancel is computed for each contract, with email reminders 30, 14, 7 and 1 day before", "L'ultimo giorno per disdire viene calcolato per ogni contratto, con promemoria via email 30, 14, 7 e 1 giorno prima") },
    { t: L("Supplier e-invoices", "Fatture elettroniche"), d: L("FatturaPA files are validated against the official schema and matched to the amounts the contract expects", "I file FatturaPA vengono validati sullo schema ufficiale e abbinati agli importi previsti dal contratto") },
    { t: L("Changed-IBAN check", "Controllo dell'IBAN"), d: L("An invoice with a new IBAN is flagged and cannot be paid until someone verifies it", "Una fattura con un IBAN nuovo viene segnalata e non si può pagare finché qualcuno non la verifica") },
    { t: L("Payments", "Pagamenti"), d: L("SEPA files for the bank, leaving out RiBa and direct debits so they are not paid twice", "File SEPA per la banca, che escludono RiBa e addebiti diretti così da non pagarli due volte") },
    { t: L("Terms from the PDF", "Condizioni dal PDF"), d: L("A local AI suggests renewal, notice and dates, each with its clause, and a person confirms", "Un'AI locale suggerisce rinnovo, preavviso e date, ognuno con la sua clausola, e una persona conferma") },
    { t: L("One company, one space", "Uno spazio per ogni azienda"), d: L("Roles, two-factor login, full data export, and deletion with 30 days to change your mind", "Ruoli, accesso a due fattori, esportazione completa dei dati e cancellazione con 30 giorni per ripensarci") },
  ],
  extra: L(
    "The public website also has a free calculator of the last day to cancel a tacit renewal, in Italian and English, with no account needed.",
    "Sul sito pubblico c'è anche un calcolatore gratuito dell'ultimo giorno per disdire un rinnovo tacito, in italiano e in inglese, senza bisogno di account.",
  ),
  shotAlt: L("BCM contracts list, with the last day to cancel next to each contract.", "Elenco dei contratti di BCM, con l'ultimo giorno per disdire accanto a ciascuno."),
};

export const ai = {
  title: L("A local AI that reads renewal terms, and knows when to stay quiet", "Un'AI locale che legge le condizioni di rinnovo, e sa quando tacere"),
  why: L(
    "A wrong notice period is worse than a missing one, because the company believes it is covered and misses the real deadline. So BCM suggests a value only when two independent readings agree, and otherwise leaves the field for the user.",
    "Un preavviso sbagliato è peggio di uno mancante, perché l'azienda si crede al sicuro e perde la scadenza vera. Per questo BCM suggerisce un valore solo quando due letture indipendenti coincidono, altrimenti lascia il campo all'utente.",
  ),
  stepsTitle: L("How a suggestion is made", "Come nasce un suggerimento"),
  steps: [
    L("The text is extracted from the PDF, with OCR for scanned pages.", "Il testo viene estratto dal PDF, con l'OCR per le pagine scansionate."),
    L("A local model (qwen3:4b through Ollama) reads only the passages about duration, renewal and notice, and must quote the contract word for word.", "Un modello locale (qwen3:4b tramite Ollama) legge solo i passaggi su durata, rinnovo e preavviso, e deve citare il contratto parola per parola."),
    L("Checks drop any answer whose quote is not in the PDF or does not contain the value, and any notice taken from a clause about prices or early withdrawal.", "Alcuni controlli scartano le risposte la cui citazione non è nel PDF o non contiene il valore, e i preavvisi presi da clausole su prezzi o recesso anticipato."),
    L("Fixed rules read the same text on their own, and a value is suggested only where rules and model give the same answer.", "Alcune regole fisse leggono lo stesso testo per conto loro, e un valore viene suggerito solo dove regole e modello danno la stessa risposta."),
    L("The user sees each suggestion next to its clause, and nothing is saved until they confirm.", "L'utente vede ogni suggerimento accanto alla sua clausola, e nulla viene salvato finché non conferma."),
  ],
  evalTitle: L("How it was measured", "Come è stata misurata"),
  eval: [
    L(
      "29 real Italian contracts, anonymised and labelled by hand, split into sets once, before any model was tried: development sets for tuning, and blind sets that were never tuned on.",
      "29 contratti italiani reali, anonimizzati ed etichettati a mano, suddivisi in set una volta sola, prima di provare qualsiasi modello: set di sviluppo su cui regolare il sistema, e set ciechi mai usati per regolarlo.",
    ),
    L(
      "The decision rule was fixed before the blind runs. On the blind sets the system proposed no wrong value on the fields that move a deadline, but it found only part of the values, from about a fifth to four fifths depending on the set. When it is unsure, it leaves the field empty.",
      "La regola di decisione è stata fissata prima delle prove alla cieca. Sui set ciechi il sistema non ha proposto nessun valore sbagliato sui campi che spostano una scadenza, ma ha trovato solo una parte dei valori, da circa un quinto a quattro quinti a seconda del set. Quando non è sicuro, lascia il campo vuoto.",
    ),
    L(
      "A later repetition gave one critical error: the model is not fully deterministic, and later fixes were written looking at documents already seen, so a new blind set is needed before claiming an error rate again.",
      "Una ripetizione successiva ha dato un errore critico: il modello non è del tutto deterministico, e le correzioni successive sono state scritte guardando documenti già visti, quindi serve un nuovo set cieco prima di dichiarare di nuovo un tasso di errore.",
    ),
  ],
  evalDate: L("Measured in December 2026. Method, data splits and results are in the bcm-v2-ml repository.", "Misure di dicembre 2026. Metodo, suddivisione dei dati e risultati sono nel repository bcm-v2-ml."),
  privacy: L(
    "The model runs on BCM's own server, so contract text is never sent to an external AI provider.",
    "Il modello gira sul server di BCM, quindi il testo dei contratti non viene mai inviato a un fornitore di AI esterno.",
  ),
  research: L("Read the research", "Leggi la ricerca"),
};

export const architecture = {
  title: L("A modular monolith on one server", "Un monolite modulare su un solo server"),
  intro: L(
    "One API, one database and one container per service, on a single cloud VM with Docker Compose. For one developer and a product without customers yet, a monolith with clear modules is quicker to change and easier to secure than separate services.",
    "Un'API, un database e un container per servizio, su un'unica VM cloud con Docker Compose. Per un solo sviluppatore e un prodotto ancora senza clienti, un monolite con moduli chiari si modifica prima e si protegge meglio di tanti servizi separati.",
  ),
  traceLink: L("See a request travel through it", "Guarda una richiesta attraversarlo"),
  layers: [
    { k: L("Backend", "Backend"), v: "Java, Spring Boot, Spring Security (JWT, TOTP), JPA/Hibernate, Flyway, Apache PDFBox, Tesseract OCR" },
    { k: L("Frontend", "Frontend"), v: "Next.js, React, TypeScript, Tailwind, shadcn/ui, React Query, Zod" },
    { k: L("Data", "Dati"), v: "MySQL, Redis" },
    { k: L("AI and research", "AI e ricerca"), v: L("Ollama with qwen3:4b, and a Python research pipeline (Jupyter, pytest) mirrored in Java", "Ollama con qwen3:4b, e una pipeline di ricerca in Python (Jupyter, pytest) replicata in Java") },
    { k: L("Operations", "Gestione"), v: L("Docker Compose on Oracle Cloud, Caddy, scheduled backups and demo reset, uptime monitoring", "Docker Compose su Oracle Cloud, Caddy, backup e azzeramento della demo programmati, monitoraggio della disponibilità") },
  ],
  adrTitle: L("Decisions written down", "Decisioni messe per iscritto"),
  adrIntro: L(
    "Short Architecture Decision Records explain the choices a reviewer would question, among them:",
    "Brevi Architecture Decision Record spiegano le scelte che un revisore metterebbe in discussione, tra cui:",
  ),
  adrs: [
    L("one shared database schema for all companies, with every query scoped by the company in the signed token", "un unico schema di database per tutte le aziende, con ogni query limitata all'azienda indicata nel token firmato"),
    L("short-lived JWTs with rotating refresh tokens in an HttpOnly cookie", "JWT di breve durata con refresh token a rotazione in un cookie HttpOnly"),
    L("a local language model instead of a cloud provider", "un modello linguistico locale invece di un fornitore cloud"),
    L("database migrations in their own container, so the API account can only touch rows", "migrazioni del database in un container dedicato, così l'account dell'API può toccare solo le righe"),
    L("AI features hidden in the interface are also switched off on the server", "le funzioni di AI nascoste nell'interfaccia sono spente anche sul server"),
  ],
};

export const security = {
  title: L("Security and data protection", "Sicurezza e protezione dei dati"),
  intro: L(
    "I worked through the applicable requirements of OWASP ASVS 5.0 level 2 and the OWASP API Security Top 10 myself, and ran OWASP ZAP scans on a local copy of the stack, never on production. This is a self-assessment, not a certification.",
    "Ho verificato da solo i requisiti applicabili di OWASP ASVS 5.0 livello 2 e della OWASP API Security Top 10, e ho eseguito scansioni OWASP ZAP su una copia locale dello stack, mai sulla produzione. È un'autovalutazione, non una certificazione.",
  ),
  rows: [
    { k: L("Accounts", "Account"), v: L("Passwords hashed with BCrypt and checked against known breaches, two-factor login required for administrators, rate limits on login, sign-up and codes", "Password cifrate con BCrypt e confrontate con quelle già trapelate, accesso a due fattori obbligatorio per gli amministratori, limiti di richieste su accesso, registrazione e codici") },
    { k: L("Between companies", "Tra aziende"), v: L("The company comes only from the signed token, and every endpoint and role has a test where one company tries to read or change another's data", "L'azienda arriva solo dal token firmato, e ogni endpoint e ruolo ha un test in cui un'azienda prova a leggere o modificare i dati di un'altra") },
    { k: L("Uploads", "Caricamenti"), v: L("Size and type checked, and every file scanned by ClamAV before it is read or stored", "Dimensione e tipo controllati, e ogni file analizzato da ClamAV prima di essere letto o salvato") },
    { k: L("Database", "Database"), v: L("Encrypted connection with the server name verified, and separate accounts for the API and for migrations", "Connessione cifrata con verifica del nome del server, e account separati per l'API e per le migrazioni") },
    { k: L("Secrets", "Segreti"), v: L("Docker secrets, never environment variables or Git, with secret scanning on every push", "Docker secrets, mai variabili d'ambiente o Git, con scansione dei segreti a ogni push") },
    { k: L("Personal data", "Dati personali"), v: L("Full export under GDPR article 20, and company deletion confirmed by password, name and an emailed code, with 30 days to cancel", "Esportazione completa secondo l'articolo 20 del GDPR, e cancellazione dell'azienda confermata da password, nome e un codice via email, con 30 giorni per annullare") },
  ],
};

export const operations = {
  title: L("Quality and day-to-day running", "Qualità e gestione quotidiana"),
  rows: [
    { k: L("Tests", "Test"), v: L("Backend unit and web tests, integration tests on a real MySQL database with Testcontainers, frontend tests and browser tests with accessibility checks", "Test unitari e web sul backend, test di integrazione su un vero database MySQL con Testcontainers, test del frontend e test nel browser con controlli di accessibilità") },
    { k: L("Continuous integration", "Integrazione continua"), v: L("Build, tests, static analysis (SpotBugs, FindSecBugs, CodeQL, SonarCloud) and secret scanning on every push", "Build, test, analisi statica (SpotBugs, FindSecBugs, CodeQL, SonarCloud) e scansione dei segreti a ogni push") },
    { k: L("Mutation testing", "Mutation testing"), v: L("Where a quiet mistake costs money or leaks data, such as IBAN checks, invoice matching and notice dates, small changes to the code must make a test fail (PIT, StrykerJS, mutmut)", "Dove un errore silenzioso costa denaro o espone dati, come i controlli sull'IBAN, l'abbinamento delle fatture e le date di disdetta, ogni piccola modifica al codice deve far fallire un test (PIT, StrykerJS, mutmut)") },
    { k: L("Deploys", "Rilasci"), v: L("Only after a green CI, rebuilding just the services that changed, with migrations first and health checks afterwards", "Solo dopo una CI verde, ricostruendo solo i servizi cambiati, con le migrazioni per prime e i controlli di salute alla fine") },
    { k: L("Backups", "Backup"), v: L("Every night the database and files are encrypted for a key kept off the server, copied off-site and verified, plus a monthly copy outside the cloud provider", "Ogni notte database e file vengono cifrati con una chiave tenuta fuori dal server, copiati altrove e verificati, più una copia mensile fuori dal fornitore cloud") },
    { k: L("Monitoring", "Monitoraggio"), v: L("External uptime checks on the site and the API, with alerts", "Controlli esterni di disponibilità su sito e API, con avvisi") },
  ],
  reviewTitle: L("How I used AI review tools", "Come ho usato gli strumenti di revisione con AI"),
  review: L(
    "I reviewed the code repeatedly with AI code-review tools, and for each finding I reproduced the problem, wrote a test that fails without the fix, then fixed and deployed it. One example: uploading a file while its contract was being deleted could leave an orphan file, which a row lock fixed, with an integration test that runs both orders.",
    "Ho rivisto il codice più volte con strumenti di revisione basati sull'AI, e per ogni segnalazione ho riprodotto il problema, scritto un test che fallisce senza la correzione, poi corretto e rilasciato. Un esempio: caricare un file mentre il suo contratto veniva eliminato poteva lasciare un file orfano. L'ho risolto con un lock sulla riga, e un test di integrazione prova entrambi gli ordini.",
  ),
};

export const limits = {
  title: L("What is still missing", "Cosa manca ancora"),
  items: [
    L("No paying customers yet: BCM has been used by me and in live tests, not by companies at scale.", "Nessun cliente pagante per ora: BCM l'ho usato io e nei test dal vivo, non aziende su larga scala."),
    L("The AI reads only renewal terms, and on hard contracts it finds a modest share of values. Other AI features, such as forecasts and a risk score, exist but stay switched off until they are reliable.", "L'AI legge solo le condizioni di rinnovo, e sui contratti difficili trova una parte modesta dei valori. Altre funzioni di AI, come previsioni e punteggio di rischio, esistono ma restano spente finché non saranno affidabili."),
    L("Invoices are uploaded by hand. The next step would be receiving them directly from the Italian exchange system (SdI).", "Le fatture si caricano a mano. Il passo successivo sarebbe riceverle direttamente dal Sistema di Interscambio (SdI)."),
    L("One server and no failover. Restoring data is rehearsed, while the full rebuild on a new machine is written down, to be rehearsed before the first paying customer.", "Un solo server, senza failover. Il ripristino dei dati è provato, mentre la ricostruzione completa su una nuova macchina è scritta passo per passo, da provare prima del primo cliente pagante."),
  ],
  license: L(
    "The source code is public for evaluation under a restrictive licence: it is not open source, and commercial use needs written permission.",
    "Il codice sorgente è pubblico per la valutazione con una licenza restrittiva: non è open source, e l'uso commerciale richiede un permesso scritto.",
  ),
};

export const outro = {
  title: L("Try it yourself", "Provalo tu"),
  text: L(
    "The demo needs no sign-up and runs on invented data that resets every night. If you'd like to talk about BCM or a project of yours, write to me on LinkedIn.",
    "La demo non richiede registrazione e usa dati inventati che si azzerano ogni notte. Se vuoi parlare di BCM o di un tuo progetto, scrivimi su LinkedIn.",
  ),
  demo: L("Open the demo", "Apri la demo"),
  linkedin: L("Write to me on LinkedIn", "Scrivimi su LinkedIn"),
};
