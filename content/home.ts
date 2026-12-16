import type { Localized } from "@/content/profile";

// Homepage copy in both languages. Positioning (2026-12-16): software that
// holds up in production, with AI a person can check. Every technical claim
// here is checked against the BCM repositories.

const L = (en: string, it: string): Localized => ({ en, it });

export const hero = {
  status: L("Open to developer roles and collaborations", "Disponibile per ruoli da sviluppatore e collaborazioni"),
  lines: [L("Software that holds up in production,", "Software che regge in produzione,"), L("with AI a person can check.", "con un'AI che una persona verifica.")],
  lede: L(
    "I'm Donato Corbacio, software developer. I build backends in Java and Spring Boot, with security and tests, and I use Python to measure machine learning and local language models before they reach real users.",
    "Sono Donato Corbacio, sviluppatore software. Costruisco backend in Java e Spring Boot, con sicurezza e test, e uso Python per misurare machine learning e modelli linguistici locali prima che arrivino agli utenti.",
  ),
  ledeStrong: L("BCM, my contract manager, is online and shows how.", "BCM, il mio gestionale dei contratti, è online e mostra come."),
  primary: L("See how BCM works", "Scopri come funziona BCM"),
  demo: L("Open the live demo", "Apri la demo"),
  stageLabel: L("Screens from BCM", "Schermate di BCM"),
  alts: {
    home: L(
      "BCM home: today's tasks, such as a changed IBAN to verify and a contract to cancel within six days, and a timeline of upcoming deadlines.",
      "Home di BCM: le attività di oggi, come un IBAN cambiato da verificare e un contratto da disdire entro sei giorni, e la linea delle prossime scadenze.",
    ),
    ai: L(
      "BCM reading a contract PDF: dates and renewal proposed by the local AI, each with the sentence it comes from, waiting for confirmation.",
      "BCM legge il PDF di un contratto: date e rinnovo proposti dall'AI locale, ognuno con la frase da cui viene, in attesa di conferma.",
    ),
    phone: L("BCM home on a phone.", "La home di BCM su un telefono."),
  },
  feedLabel: L("What happens when a contract is uploaded", "Cosa succede quando si carica un contratto"),
  feed: [
    { title: L("Contract uploaded", "Contratto caricato"), text: L("A consulting engagement PDF, scanned for malware before it is read.", "Il PDF di un incarico di consulenza, controllato dall'antivirus prima di essere letto.") },
    { title: L("Local AI proposes the end date", "L'AI locale propone la scadenza"), quote: L("The engagement runs from 10 February 2026 to 10 February 2028.", "The engagement runs from 10 February 2026 to 10 February 2028.") },
    { title: L("A person checks the sentence", "Una persona controlla la frase"), text: L("Only an administrator can save it to the contract.", "Solo un amministratore può salvarla nel contratto.") },
  ],
};

export const tour = {
  title: L("BCM, a contract manager for small companies", "BCM, un gestionale dei contratti per piccole aziende"),
  intro: L(
    "It keeps contracts, deadlines and supplier invoices in one place, and tells you what needs doing today. I built it alone, from the database to the server it runs on.",
    "Tiene in un unico posto contratti, scadenze e fatture dei fornitori, e ti dice cosa fare oggi. L'ho costruito da solo, dal database al server su cui gira.",
  ),
  tabsLabel: L("BCM screens", "Schermate di BCM"),
  tabs: [
    {
      id: "home",
      title: L("Today's work", "Il lavoro di oggi"),
      text: L("A changed IBAN to verify, a contract to cancel within six days, the deadlines ahead.", "Un IBAN cambiato da verificare, un contratto da disdire entro sei giorni, le scadenze in arrivo."),
      alt: L("BCM home: today's tasks and a timeline of upcoming deadlines.", "Home di BCM: le attività di oggi e la linea delle prossime scadenze."),
    },
    {
      id: "contracts",
      title: L("Contracts", "Contratti"),
      text: L("Search and filter every contract, with the last day to cancel next to the deadline.", "Cerca e filtra ogni contratto, con l'ultimo giorno per disdire accanto alla scadenza."),
      alt: L("Contracts list with status, owner and next deadline, including the last day to cancel.", "Elenco dei contratti con stato, responsabile e prossima scadenza, compreso l'ultimo giorno per disdire."),
    },
    {
      id: "invoices",
      title: L("Invoices and payments", "Fatture e pagamenti"),
      text: L("Electronic invoices checked against the contract. A changed IBAN blocks the payment.", "Fatture elettroniche confrontate con il contratto. Un IBAN cambiato blocca il pagamento."),
      alt: L("Invoices of a contract: the latest one carries a changed IBAN and waits for verification before it can be paid.", "Fatture di un contratto: l'ultima ha un IBAN cambiato e attende la verifica prima di poter essere pagata."),
    },
    {
      id: "ai",
      title: L("Reading a contract", "Lettura di un contratto"),
      text: L("A local AI proposes dates and renewal terms, each with its sentence. A person confirms.", "Un'AI locale propone date e condizioni di rinnovo, ognuna con la sua frase. Una persona conferma."),
      alt: L("Terms read from a contract PDF, each proposed value shown with the sentence it comes from.", "Condizioni lette dal PDF di un contratto, ogni valore proposto mostrato con la frase da cui viene."),
    },
  ],
  note: L("Demo data from a fictional company. The demo resets every night.", "Dati di prova di un'azienda inventata. La demo si azzera ogni notte."),
  caseStudy: L("Read the case study", "Leggi il caso di studio"),
  demo: L("Open the live demo", "Apri la demo"),
  more: {
    title: L("Also on GitHub", "Anche su GitHub"),
    items: [
      {
        name: "Store sales forecasting",
        text: L(
          "A retail forecasting pipeline, from the model to an API in Docker, with experiment tracking and CI.",
          "Una pipeline di previsione delle vendite, dal modello a un'API in Docker, con tracciamento degli esperimenti e CI.",
        ),
        tech: "Python, AutoML, MLflow, FastAPI, Docker",
        href: "https://github.com/DonatoCorbacioDev/store-sales-project",
      },
      {
        name: "Business Contracts Manager",
        text: L(
          "My bachelor's thesis: the first version of the contract manager, a Spring Boot API with an Angular front end.",
          "La mia tesi di laurea: la prima versione del gestionale dei contratti, un'API Spring Boot con front end Angular.",
        ),
        tech: "Java, Spring Boot, MySQL, Angular",
        href: "https://github.com/DonatoCorbacioDev/business-contracts-manager",
      },
    ],
    open: L("View on GitHub", "Vedi su GitHub"),
  },
};

export type NodeId = "browser" | "caddy" | "web" | "api" | "redis" | "mysql" | "files" | "clamav" | "ollama";

export type TraceStep = { at: Localized; hops: NodeId[]; text: Localized };

export const trace = {
  title: L("Follow a request through BCM", "Segui una richiesta dentro BCM"),
  intro: L(
    "Pick an action and watch where it goes. This is the real production setup, on a single cloud server.",
    "Scegli un'azione e guarda dove va. È la configurazione reale di produzione, su un unico server cloud.",
  ),
  actionsLabel: L("Actions", "Azioni"),
  mapLabel: L(
    "BCM architecture: browser, Caddy, web app, Spring Boot API, Redis, MySQL, file storage, ClamAV and Ollama.",
    "Architettura di BCM: browser, Caddy, web app, API Spring Boot, Redis, MySQL, archivio dei file, ClamAV e Ollama.",
  ),
  replay: L("Play again", "Riproduci"),
  nodes: {
    browser: [L("Browser", "Browser"), L("you", "tu")],
    caddy: [L("Caddy", "Caddy"), L("HTTPS", "HTTPS")],
    web: [L("Web app", "Web app"), L("Next.js", "Next.js")],
    api: [L("API", "API"), L("Java, Spring Boot", "Java, Spring Boot")],
    redis: [L("Redis", "Redis"), L("rate limits", "limiti di richieste")],
    mysql: [L("MySQL", "MySQL"), L("data", "dati")],
    files: [L("Files", "File"), L("PDFs, invoices", "PDF, fatture")],
    clamav: [L("ClamAV", "ClamAV"), L("virus scan", "antivirus")],
    ollama: [L("Ollama", "Ollama"), L("local model", "modello locale")],
  } satisfies Record<NodeId, [Localized, Localized]>,
  scenarios: [
    {
      id: "login",
      label: L("Sign in", "Accedi"),
      steps: [
        { at: L("Browser to Caddy", "Dal browser a Caddy"), hops: ["browser", "caddy"], text: L("Your password travels over HTTPS. Caddy holds the certificate and passes the request on.", "La password viaggia in HTTPS. Caddy gestisce il certificato e inoltra la richiesta.") },
        { at: L("Caddy to API", "Da Caddy all'API"), hops: ["caddy", "api"], text: L("The request reaches the Spring Boot API.", "La richiesta arriva all'API Spring Boot.") },
        { at: L("Redis", "Redis"), hops: ["api", "redis", "api"], text: L("Redis counts the attempts. Sign-in and session renewal have separate limits, and the account locks after repeated failures.", "Redis conta i tentativi. Accesso e rinnovo della sessione hanno limiti separati, e l'account si blocca dopo troppi errori.") },
        { at: L("MySQL", "MySQL"), hops: ["api", "mysql", "api"], text: L("The password is checked against its hash in the database.", "La password viene confrontata con il suo hash nel database.") },
        { at: L("Back to you", "Ritorno a te"), hops: ["api", "caddy", "browser"], text: L("A short-lived access token comes back, with a refresh token in an HttpOnly cookie that changes at every renewal.", "Torna un token di accesso di breve durata, con un refresh token in un cookie HttpOnly che cambia a ogni rinnovo.") },
      ],
    },
    {
      id: "upload",
      label: L("Upload a contract", "Carica un contratto"),
      steps: [
        { at: L("Browser to API", "Dal browser all'API"), hops: ["browser", "caddy", "api"], text: L("You upload a contract PDF.", "Carichi il PDF di un contratto.") },
        { at: L("API", "API"), hops: ["api"], text: L("The API checks its size and type first.", "Prima l'API controlla dimensione e tipo del file.") },
        { at: L("ClamAV", "ClamAV"), hops: ["api", "clamav", "api"], text: L("ClamAV scans every file before it is read or stored.", "ClamAV controlla ogni file prima che venga letto o salvato.") },
        { at: L("Files and MySQL", "File e MySQL"), hops: ["api", "files", "api", "mysql", "api"], text: L("Only a clean file is stored, and linked to its contract in the database.", "Solo un file pulito viene salvato e collegato al suo contratto nel database.") },
      ],
    },
    {
      id: "terms",
      label: L("Read the terms", "Leggi le condizioni"),
      steps: [
        { at: L("Files", "File"), hops: ["api", "files", "api"], text: L("The API reads the text of the stored PDF, with OCR for scanned pages.", "L'API legge il testo del PDF salvato, con l'OCR per le pagine scansionate.") },
        { at: L("Ollama", "Ollama"), hops: ["api", "ollama", "api"], text: L("A local model on the same server proposes renewal, notice period and dates, each with the sentence it comes from.", "Un modello locale sullo stesso server propone rinnovo, preavviso e date, ognuno con la frase da cui viene.") },
        { at: L("API", "API"), hops: ["api"], text: L("Fixed rules read the same text. The sentence must be in the PDF, the value in the sentence, and model and rules must agree. If not, nothing is proposed.", "Regole fisse leggono lo stesso testo. La frase deve essere nel PDF, il valore nella frase, e modello e regole devono essere d'accordo. Altrimenti non si propone nulla.") },
        { at: L("Back to you", "Ritorno a te"), hops: ["api", "caddy", "browser"], text: L("You see each proposal next to its sentence.", "Vedi ogni proposta accanto alla sua frase.") },
        { at: L("MySQL", "MySQL"), hops: ["browser", "caddy", "api", "mysql"], text: L("It is saved to the contract only when a person confirms it.", "Viene salvata nel contratto solo quando una persona la conferma.") },
      ],
    },
  ] satisfies { id: string; label: Localized; steps: TraceStep[] }[],
};

export const pillars = {
  title: L("Two things I work on", "Le due cose di cui mi occupo"),
  intro: L("Most of my work sits where they meet: a solid backend, with AI that a person can check.", "Gran parte del mio lavoro sta dove si incontrano: un backend solido, con un'AI che una persona può controllare."),
  evidenceTitle: L("Where you can see it", "Dove puoi vederlo"),
  items: [
    {
      icon: "server" as const,
      title: L("Backend with Java", "Backend con Java"),
      text: L(
        "REST APIs with Spring Boot, security that holds up, relational data that stays consistent, and the server it all runs on.",
        "API REST con Spring Boot, sicurezza che regge, dati relazionali coerenti e il server su cui tutto gira.",
      ),
      evidence: [
        {
          name: L("BCM", "BCM"),
          text: L(
            "Spring Boot API with JWT, roles, rate limits and data isolation between companies, on MySQL with versioned migrations. The front end is mine too, in React and Next.js.",
            "API Spring Boot con JWT, ruoli, limiti di richieste e isolamento dei dati tra aziende, su MySQL con migrazioni versionate. Anche il front end è mio, in React e Next.js.",
          ),
        },
        {
          name: L("Accenture, internship", "Accenture, tirocinio"),
          text: L("A contract management web app, back end and front end, with Java, Spring Boot and Angular.", "Un'applicazione web per la gestione dei contratti, back end e front end, con Java, Spring Boot e Angular."),
        },
      ],
      tech: L(
        "Java, Spring Boot, Spring Security, JPA, MySQL, Flyway, Redis, Docker. On the front end: React, Next.js, TypeScript.",
        "Java, Spring Boot, Spring Security, JPA, MySQL, Flyway, Redis, Docker. Per il front end: React, Next.js, TypeScript.",
      ),
    },
    {
      icon: "nodes" as const,
      title: L("Applied AI with Python", "AI applicata con Python"),
      text: L("Machine learning and local language models, measured honestly and built into software people use.", "Machine learning e modelli linguistici locali, misurati con onestà e integrati in software che le persone usano."),
      evidence: [
        {
          name: L("BCM", "BCM"),
          text: L(
            "Contract terms read by a local model and checked by fixed rules, measured in Python notebooks on real contracts kept out of development.",
            "Condizioni dei contratti lette da un modello locale e controllate da regole fisse, misurate in notebook Python su contratti reali tenuti fuori dallo sviluppo.",
          ),
        },
        {
          name: L("Links Management & Technology, internship", "Links Management & Technology, tirocinio"),
          text: L("Python pipelines for classifying bioacoustic recordings, and time series forecasting.", "Pipeline Python per classificare registrazioni bioacustiche, e previsione di serie temporali."),
        },
        {
          name: L("Store sales forecasting", "Previsione delle vendite"),
          text: L("A public project, from the model to an API in Docker, with experiment tracking and CI.", "Un progetto pubblico, dal modello a un'API in Docker, con tracciamento degli esperimenti e CI."),
        },
      ],
      tech: L("Python, scikit-learn, LightGBM, AutoGluon, FastAPI, MLflow, Ollama", "Python, scikit-learn, LightGBM, AutoGluon, FastAPI, MLflow, Ollama"),
    },
  ],
};

export const about = {
  title: L("About me", "Chi sono"),
  photoAlt: L("Donato Corbacio", "Donato Corbacio"),
  paragraphs: [
    L(
      "I'm a software developer from Monopoli, near Bari. I studied computer science at the University of Bari, then went deeper into Python and generative AI.",
      "Sono uno sviluppatore software di Monopoli, vicino a Bari. Ho studiato informatica all'Università di Bari, poi ho approfondito Python e l'AI generativa.",
    ),
    L(
      "Before software I spent eight years as a mechatronics technician, working directly with customers. I know how a technical business runs day to day, and finding the cause of a fault before replacing parts is still how I approach a bug.",
      "Prima del software ho lavorato otto anni come tecnico meccatronico, a contatto diretto con i clienti. So come funziona ogni giorno un'azienda tecnica, e trovare la causa di un guasto prima di sostituire i pezzi è ancora il mio modo di affrontare un bug.",
    ),
  ],
  timelineLabel: L("Work and study", "Lavoro e studio"),
  now: L("now", "oggi"),
  kinds: { project: L("Own project", "Progetto personale"), work: L("Work", "Lavoro"), study: L("Study", "Studio") },
  bcm: {
    title: L("BCM", "BCM"),
    text: L("Contract manager, from the first line of code to production. Finished, and online with a public demo.", "Gestionale dei contratti, dalla prima riga di codice alla produzione. Completato, e online con una demo pubblica."),
  },
};

export const contact = {
  title: L("Let's talk", "Parliamone"),
  text: L(
    "Hiring a developer, or need software or an automation for your company? Write to me on LinkedIn and we can set up a call on Google Meet.",
    "Cerchi uno sviluppatore, o ti serve un software o un'automazione per la tua azienda? Scrivimi su LinkedIn e fissiamo una chiamata su Google Meet.",
  ),
  linkedin: L("Message me on LinkedIn", "Scrivimi su LinkedIn"),
  github: L("See my GitHub", "Vedi il mio GitHub"),
  cv: L("Download CV", "Scarica il CV"),
};
