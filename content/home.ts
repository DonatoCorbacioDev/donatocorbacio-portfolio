import type { Localized } from "@/content/profile";
import { L } from "@/content/l10n";

// Homepage copy in both languages. Positioning (2026-12-21): the role
// comes first, for people who hire; companies have their own section below. Every technical claim
// here is checked against the BCM repositories.


export const hero = {
  status: L("Looking for a software developer role, on-site, hybrid or remote. Also open to individual projects.", "Cerco un ruolo come sviluppatore software, in sede, ibrido o da remoto. Valuto anche singoli progetti."),
  lines: [L("Software developer for", "Sviluppatore software"), L("Java, Python and applied AI", "Java, Python e AI applicata")],
  lede: L(
    "I'm Donato Corbacio, from Monopoli, near Bari. I build Java and Spring Boot backends with security and testing built in. With Python I work on machine learning and local language models, and I measure how they perform before they reach users.",
    "Sono Donato Corbacio, di Monopoli (Bari). Costruisco backend in Java e Spring Boot, curando sicurezza e test. Con Python lavoro su machine learning e modelli linguistici locali, e li misuro prima che arrivino agli utenti.",
  ),
  ledeStrong: L("BCM, my contract manager, is live.", "BCM, il mio gestionale dei contratti, è online."),
  primary: L("See my projects", "Guarda i progetti"),
  cv: L("Request my CV", "Richiedi il CV"),
  demo: L("Try the demo (in Italian)", "Prova la demo"),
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
    { title: L("Contract uploaded", "Contratto caricato"), text: L("A consulting engagement in PDF, scanned for malware before anyone reads it", "Il PDF di un incarico di consulenza, che l'antivirus controlla prima della lettura") },
    { title: L("Local AI proposes the end date", "L'AI locale propone la scadenza"), quote: L("The engagement runs from 10 February 2026 to 10 February 2028.", "L'incarico ha durata dal 10 febbraio 2026 al 10 febbraio 2028.") },
    { title: L("The administrator approves", "L'amministratore approva"), text: L("Nothing reaches the contract without their go-ahead", "Nulla entra nel contratto senza il suo via libera") },
  ],
};

export const tour = {
  title: L("BCM remembers the deadlines for you", "BCM ricorda le scadenze al posto tuo"),
  intro: L(
    "It keeps a small company's contracts and supplier invoices in one place and shows, every morning, what needs doing. I designed and built it myself, from the database all the way to the server.",
    "Raccoglie in un unico posto i contratti e le fatture dei fornitori di una piccola azienda e ogni mattina ti mostra cosa c'è da fare. L'ho progettato e sviluppato io, dal database fino al server.",
  ),
  tabsLabel: L("BCM screens", "Schermate di BCM"),
  tabs: [
    {
      id: "home",
      title: L("Home", "Home"),
      text: L("Urgent items at the top, with every deadline listed below in date order", "In cima le urgenze, e sotto tutte le scadenze in ordine di data"),
      alt: L("BCM home: today's tasks and a timeline of upcoming deadlines.", "Home di BCM: le attività di oggi e la linea delle prossime scadenze."),
    },
    {
      id: "contracts",
      title: L("Contracts", "Contratti"),
      text: L("Search and filter them all, with the last day to cancel shown next to each one", "Cerca e filtra tutti i contratti, con accanto a ognuno l'ultimo giorno utile per disdire"),
      alt: L("Contracts list with status, owner and next deadline, including the last day to cancel.", "Elenco dei contratti con stato, responsabile e prossima scadenza, compreso l'ultimo giorno per disdire."),
    },
    {
      id: "invoices",
      title: L("Invoices and payments", "Fatture e pagamenti"),
      text: L("Each electronic invoice is checked against its contract, and a changed IBAN stops the payment", "Ogni fattura elettronica viene confrontata con il suo contratto, e se l'IBAN cambia il pagamento si ferma"),
      alt: L("Invoices of a contract: the latest one carries a changed IBAN and waits for verification before it can be paid.", "Fatture di un contratto: l'ultima ha un IBAN cambiato e attende la verifica prima di poter essere pagata."),
    },
    {
      id: "ai",
      title: L("Reading a contract", "Lettura di un contratto"),
      text: L("A local model suggests dates and renewal terms, quoting the clause behind each one, then waits for approval", "Un modello locale suggerisce date e rinnovo citando la clausola che li giustifica, poi attende l'approvazione"),
      alt: L("Terms read from a contract PDF, each suggested value next to its source clause.", "Condizioni lette dal PDF di un contratto, ogni valore suggerito accanto alla clausola di origine."),
    },
  ],
  note: L("The data belongs to a fictional company, and the demo resets every night.", "I dati sono di un'azienda inventata, e la demo si azzera ogni notte."),
  caseStudy: L("Read the case study", "Leggi il caso di studio"),
  demo: L("Open the live demo", "Apri la demo"),
  openImage: L("Open the full-size image", "Apri l'immagine intera"),
  more: {
    title: L("Also on GitHub", "Anche su GitHub"),
    items: [
      {
        name: "Store sales forecasting",
        text: L(
          "Sales forecasts for retail stores, with AutoML models tracked in MLflow, served by FastAPI and packaged in Docker with CI.",
          "Previsioni di vendita per negozi, con modelli AutoML tracciati in MLflow, serviti da FastAPI e pacchettizzati in Docker con CI.",
        ),
        tech: "Python, AutoML, MLflow, FastAPI, Docker",
        href: "https://github.com/DonatoCorbacioDev/store-sales-project",
      },
      {
        name: "Business Contracts Manager (v1)",
        text: L(
          "My bachelor's thesis and the first version of BCM, with a Spring Boot API and an Angular front end. I later developed the current version on my own.",
          "La mia tesi di laurea e la prima versione di BCM, con un'API Spring Boot e un front end Angular. La versione attuale l'ho sviluppata dopo, da solo.",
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
    "Pick an action and follow it through the real production setup, which runs on a single cloud server.",
    "Scegli un'azione e guarda il percorso che fa nella configurazione reale di produzione, su un unico server cloud.",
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
        { at: L("Browser to Caddy", "Dal browser a Caddy"), hops: ["browser", "caddy"], text: L("Your password travels over HTTPS to Caddy, which holds the certificate and passes the request on.", "La password viaggia in HTTPS fino a Caddy, che gestisce il certificato e inoltra la richiesta.") },
        { at: L("Caddy to API", "Da Caddy all'API"), hops: ["caddy", "api"], text: L("The request reaches the Spring Boot API.", "La richiesta arriva all'API Spring Boot.") },
        { at: L("Redis", "Redis"), hops: ["api", "redis", "api"], text: L("Redis counts the attempts, with separate limits for signing in and for renewing the session, and locks the account after too many failures.", "Redis conta i tentativi, con limiti separati per l'accesso e per il rinnovo della sessione, e dopo troppi errori blocca l'account.") },
        { at: L("MySQL", "MySQL"), hops: ["api", "mysql", "api"], text: L("The password is checked against its hash in the database.", "La password viene confrontata con il suo hash nel database.") },
        { at: L("Back to you", "Ritorno a te"), hops: ["api", "caddy", "browser"], text: L("You get a short-lived access token and a refresh token in an HttpOnly cookie, which changes at every renewal.", "Ricevi un token di accesso di breve durata e un refresh token in un cookie HttpOnly, che cambia a ogni rinnovo.") },
      ],
    },
    {
      id: "upload",
      label: L("Upload a contract", "Carica un contratto"),
      steps: [
        { at: L("Browser to API", "Dal browser all'API"), hops: ["browser", "caddy", "api"], text: L("You upload a contract PDF.", "Carichi il PDF di un contratto.") },
        { at: L("API", "API"), hops: ["api"], text: L("The API checks size and type straight away.", "L'API ne controlla subito dimensione e tipo.") },
        { at: L("ClamAV", "ClamAV"), hops: ["api", "clamav", "api"], text: L("ClamAV scans it before anything reads or stores it.", "ClamAV lo analizza prima che venga letto o salvato.") },
        { at: L("Files and MySQL", "File e MySQL"), hops: ["api", "files", "api", "mysql", "api"], text: L("If it is clean, it is archived and linked to its contract in the database.", "Se è pulito, viene archiviato e collegato al suo contratto nel database.") },
      ],
    },
    {
      id: "terms",
      label: L("Read the terms", "Leggi le condizioni"),
      steps: [
        { at: L("Browser to API", "Dal browser all'API"), hops: ["browser", "caddy", "api"], text: L("You start from a contract that is already uploaded, and the request reaches the API.", "Parti da un contratto già caricato, e la richiesta arriva all'API.") },
        { at: L("Files", "File"), hops: ["api", "files", "api"], text: L("The API reads the text of the stored PDF, with OCR for scanned pages.", "L'API legge il testo del PDF salvato, con l'OCR per le pagine scansionate.") },
        { at: L("Ollama", "Ollama"), hops: ["api", "ollama", "api"], text: L("A model running on the same server suggests renewal, notice period and dates, quoting the clause for each.", "Un modello in esecuzione sullo stesso server suggerisce rinnovo, preavviso e date, citando la clausola di ciascuno.") },
        { at: L("API", "API"), hops: ["api"], text: L("Meanwhile fixed rules read the same text. The quote has to exist in the PDF and contain the value, and if rules and model disagree the field stays empty.", "Nel frattempo alcune regole fisse controllano lo stesso testo. La citazione deve trovarsi nel PDF e contenere il valore. Se regole e modello non sono d'accordo, il campo resta vuoto.") },
        { at: L("Back to you", "Ritorno a te"), hops: ["api", "caddy", "browser"], text: L("The suggestions appear on screen, each with its quote.", "I suggerimenti compaiono a schermo, ognuno con la sua citazione.") },
        { at: L("MySQL", "MySQL"), hops: ["browser", "caddy", "api", "mysql"], text: L("Saving happens only after someone confirms.", "Il salvataggio avviene solo dopo una conferma umana.") },
      ],
    },
  ] satisfies { id: string; label: Localized; steps: TraceStep[] }[],
};

export const pillars = {
  title: L("Two things I work on", "Le due cose di cui mi occupo"),
  intro: L("I often use them together. The backend keeps the data safe, and the AI saves time for the people using it.", "Spesso le uso insieme. Il backend custodisce i dati e l'AI fa risparmiare tempo a chi li usa."),
  evidenceTitle: L("Where you can see it", "Dove puoi vederlo"),
  items: [
    {
      icon: "server" as const,
      title: L("Backend with Java", "Backend con Java"),
      text: L(
        "REST APIs with Spring Boot, careful security, automated tests, and the deployment that keeps it all running.",
        "API REST con Spring Boot, sicurezza curata, test automatici e il deploy che tiene tutto in funzione.",
      ),
      evidence: [
        {
          name: L("BCM", "BCM"),
          text: L(
            "A Spring Boot API with JWT, roles, rate limits and data kept separate between companies, on MySQL with versioned migrations and tests that run against a real database with Testcontainers. I also wrote the front end, in React and Next.js.",
            "Un'API Spring Boot con JWT, ruoli, limiti di richieste e dati separati tra un'azienda e l'altra, su MySQL con migrazioni versionate e test che girano su un database vero grazie a Testcontainers. Ho scritto anche il front end, in React e Next.js.",
          ),
        },
        {
          name: L("Accenture, internship", "Accenture, tirocinio"),
          text: L("A contract management web app, back end and front end, with Java, Spring Boot and Angular.", "Un'applicazione web per la gestione dei contratti, back end e front end, con Java, Spring Boot e Angular."),
        },
      ],
      tech: L(
        "Java, Spring Boot, Spring Security, JPA, MySQL, Flyway, Redis, Testcontainers and Docker, plus React, Next.js, TypeScript and Angular on the front end",
        "Java, Spring Boot, Spring Security, JPA, MySQL, Flyway, Redis, Testcontainers e Docker, più React, Next.js, TypeScript e Angular per il front end",
      ),
    },
    {
      icon: "nodes" as const,
      title: L("Applied AI with Python", "AI applicata con Python"),
      text: L("Machine learning and local language models, tested on real data and then built into a product.", "Machine learning e modelli linguistici locali, provati su dati reali e poi portati in un prodotto."),
      evidence: [
        {
          name: L("BCM", "BCM"),
          text: L(
            "I picked the contract-reading method now in production by comparing options in Python notebooks, tested on real contracts kept apart from development. Every significant change has to be checked again on documents it has never seen.",
            "Il metodo che oggi legge i contratti in produzione l'ho scelto in notebook Python, provandolo su contratti reali tenuti separati dallo sviluppo. Ogni modifica importante va verificata di nuovo su documenti mai visti.",
          ),
        },
        {
          name: L("Links Management & Technology, internship", "Links Management & Technology, tirocinio"),
          text: L("Python pipelines for classifying bioacoustic recordings, and time series forecasting.", "Pipeline Python per classificare registrazioni bioacustiche, e previsione di serie temporali."),
        },
        {
          name: L("Store sales forecasting", "Previsione delle vendite"),
          text: L("A public forecasting pipeline that goes from raw data to an API, linked above with its code.", "Una pipeline pubblica di previsione che va dai dati grezzi all'API, e che trovi più in alto con il codice."),
        },
      ],
      tech: L("Python, scikit-learn, LightGBM, AutoGluon, FastAPI, MLflow, Ollama", "Python, scikit-learn, LightGBM, AutoGluon, FastAPI, MLflow, Ollama"),
    },
  ],
};

// For small companies and technical firms. Each offer points to something a
// public project really does (checked 2026-12-16 against content/bcm.ts). No prices here:
// they belong to the future DonatoLayer site.
export const services = {
  free: L("The first conversation is free, even just in writing.", "Il primo confronto è gratuito, anche solo per iscritto."),
  method: L("I worked in a garage for over eight years, looking for the cause before replacing parts. I do the same with software: first I understand the problem, then I write the code.", "Ho lavorato per oltre otto anni in officina, cercando la causa prima di cambiare i pezzi. Con il software faccio lo stesso: prima capisco il problema, poi scrivo il codice."),
  cta: L("Tell me about your case", "Raccontami il tuo caso"),
  title: L("What I can do for your company", "Cosa posso fare per la tua azienda"),
  intro: L(
    "If someone in your company retypes data by hand, tracks deadlines in a spreadsheet or hunts for information inside PDFs, I can build a tool that cuts down that manual work. We start from how you work today, then I build only what you need.",
    "Se nella tua azienda qualcuno ricopia dati a mano, segue le scadenze su un foglio Excel o cerca informazioni dentro i PDF, posso realizzare uno strumento che riduce questo lavoro manuale. Partiamo da come lavorate oggi, poi realizzo solo quello che serve.",
  ),
  partners: L(
    "I'm also available to work with web agencies and software houses on backend, integrations and AI.",
    "Sono disponibile anche a collaborare con agenzie web e software house, su backend, integrazioni e AI.",
  ),
  items: [
    {
      title: L("Deadlines and documents under control", "Scadenze e documenti sotto controllo"),
      text: L(
        "Contracts, automatic renewals and supplier invoices in one place, with a reminder before it is too late.",
        "Contratti, rinnovi taciti e fatture dei fornitori in un unico posto, con un avviso prima che sia troppo tardi.",
      ),
      label: L("In BCM", "In BCM"),
      proof: L(
        "the last day to cancel each contract is worked out for you, and every invoice is checked against its contract.",
        "l'ultimo giorno per disdire ogni contratto viene calcolato da solo, e ogni fattura viene confrontata con il suo contratto.",
      ),
    },
    {
      title: L("Programs that talk to each other", "Programmi che si parlano"),
      text: L(
        "Data moves on its own between management software, electronic invoices and spreadsheets, instead of being copied by hand. If you already have a program, I start from there and check first whether it can be connected.",
        "I dati passano da soli tra gestionale, fatture elettroniche e fogli di calcolo, invece di essere ricopiati a mano. Se hai già un gestionale parto da lì, e prima verifico se si può collegare.",
      ),
      label: L("In BCM", "In BCM"),
      proof: L(
        "FatturaPA e-invoices are read, validated and matched to the right contract without retyping anything.",
        "le fatture elettroniche FatturaPA vengono lette, validate e abbinate al contratto giusto senza ricopiare niente.",
      ),
    },
    {
      title: L("Generative AI on your documents", "AI generativa sui tuoi documenti"),
      text: L(
        "A language model, the same kind of technology behind ChatGPT, reads PDFs, pulls out the information you need and can prepare a draft to review. It can run on your company's own server or use a cloud service such as Google Gemini or OpenAI, which is quicker to start. We choose together, based on how confidential the data is and on cost, and before we start we agree where the data passes and where it is kept. The same method can be tried on photos and voice messages, for example a delivery note or a note from a technician. Either way, a person confirms every value.",
        "Un modello linguistico, la stessa tecnologia alla base di ChatGPT, legge i PDF, ne estrae le informazioni che ti servono e può preparare una bozza da rivedere. Può girare su un server della tua azienda oppure usare un servizio in cloud come Google Gemini o OpenAI, più rapido da avviare. Scegliamo insieme in base a quanto sono riservati i dati e ai costi, e prima di iniziare concordiamo dove passano e dove restano i dati. Lo stesso metodo si può provare anche su foto e messaggi vocali, per esempio una bolla o la nota di un tecnico. In ogni caso una persona conferma ogni dato.",
      ),
      label: L("In BCM", "In BCM"),
      proof: L(
        "a local model reads each contract and proposes its dates; nothing is saved until the administrator approves.",
        "un modello locale legge ogni contratto e ne propone le date; niente viene salvato finché l'amministratore non approva.",
      ),
    },
    {
      title: L("Forecasts from the data you already have", "Previsioni dai dati che hai già"),
      text: L(
        "For sales, orders or consumption, a model learns from your history and estimates what the coming months will need, so purchases and stock are planned on numbers.",
        "Per vendite, ordini o consumi, un modello impara dallo storico e stima cosa servirà nei prossimi mesi, così acquisti e magazzino si pianificano sui numeri.",
      ),
      label: L("In the sales project", "Nel progetto sulle vendite"),
      proof: L(
        "sales forecasts for retail stores, from raw data to a ready-to-use service, with the code public on GitHub.",
        "previsioni di vendita per negozi, dai dati grezzi a un servizio pronto all'uso, con il codice pubblico su GitHub.",
      ),
    },
  ],
  ctaText: L(
    "Tell me which task takes up the most time in your company, and we'll work out together whether it can be automated, and how.",
    "Raccontami quale attività richiede più tempo nella tua azienda e valutiamo insieme se e come automatizzarla.",
  ),
};

// Invented example, shown under the services: the technician closes a job on
// the phone and the office sees it. Dates are formatted for each language.
export const examples = {
  title: L("Three examples to try", "Tre esempi da provare"),
  intro: L("Three everyday situations in a company, and what software can change. They are simulations with invented data.", "Tre situazioni di tutti i giorni in azienda, e cosa può cambiare con un software. Sono simulazioni, con dati inventati."),
  software: L("Software", "Software"),
  withAi: L("Software and AI", "Software e AI"),
  jobs: L("Jobs and deadlines", "Interventi e scadenze"),
  order: L("Orders entered once", "Ordini scritti una volta sola"),
  request: L("Emails read by AI", "Email lette dall'AI"),
};

export const orderExample = {
  intro: L("The same order often gets copied into the warehouse, the delivery note and the invoice. Here you write it once. Change the quantity and see what follows.", "Lo stesso ordine spesso si ricopia in magazzino, nel documento di trasporto e in fattura. Qui lo scrivi una volta sola. Cambia la quantità e guarda cosa si aggiorna."),
  title: L("New order", "Nuovo ordine"),
  customerLabel: L("Customer", "Cliente"),
  customer: L("Example Garage", "Officina Esempio"),
  itemLabel: L("Item", "Articolo"),
  item: L("Air filter", "Filtro aria"),
  priceCents: 1800,
  stock: 60,
  qtyLabel: L("Quantity", "Quantità"),
  less: L("One less", "Togli un pezzo"),
  more: L("One more", "Aggiungi un pezzo"),
  resultTitle: L("Updated automatically", "Si aggiorna da solo"),
  stockLabel: L("Pieces left in stock", "Pezzi rimasti in magazzino"),
  deliveryLabel: L("Pieces on the delivery note", "Pezzi nel documento di trasporto"),
  invoiceLabel: L("Draft invoice, VAT excluded", "Bozza di fattura, IVA esclusa"),
  note: L("In a real project I start from the programs you already use, and check whether they can be connected.", "In un progetto vero parto dai programmi che usi già, e verifico se si possono collegare."),
};

export const requestExample = {
  intro: L("AI reads the request and shows which words each piece of information comes from. Nothing starts until a person approves.", "L'AI legge la richiesta e mostra da quali parole ha preso ogni dato. Non parte niente finché una persona non approva."),
  title: L("An email from Demo Bakery", "Un'email da Panificio Demo"),
  // "marked" is the part the reading comes from.
  message: [
    { before: L("Good morning, since yesterday", "Buongiorno, da ieri"), marked: L("the cold room won't go below 8 degrees.", "la cella frigo non scende sotto gli 8 gradi.") },
    { before: L("Could you come by", "Riuscite a passare"), marked: L("on Thursday morning?", "giovedì mattina?") },
  ],
  resultTitle: L("What the AI understood", "Cosa ha capito l'AI"),
  facts: [
    { name: L("Problem", "Problema"), value: L("Cold room at 8 degrees", "Cella frigo a 8 gradi") },
    { name: L("When", "Quando"), value: L("Thursday morning", "Giovedì mattina") },
  ],
  jobLabel: L("Job", "Intervento"),
  replyLabel: L("Reply to the customer", "Risposta al cliente"),
  waiting: L("Waiting for your approval", "In attesa della tua approvazione"),
  created: L("Created, technician notified", "Creato, tecnico avvisato"),
  ready: L("Draft ready to reread", "Bozza pronta da rileggere"),
  approve: L("Approve", "Approva"),
  again: L("Start again", "Ricomincia"),
  note: L("In this example the reading was prepared in advance. No AI model runs on this page and no email is sent.", "In questo esempio la lettura è preparata prima. In questa pagina non gira nessun modello di AI e non parte nessuna email."),
  link: L("See how I use AI in BCM", "Guarda come uso l'AI in BCM"),
};

export const jobsExample = {
  intro: L("Instead of messages and spreadsheets, technicians and office look at the same list, and the next check is not forgotten. Mark a job as done and see what changes.", "Al posto di messaggi e fogli Excel, tecnici e ufficio guardano lo stesso elenco, e il prossimo controllo non si dimentica. Segna un intervento come fatto e guarda cosa cambia."),
  phone: L("The technician's phone", "Il telefono del tecnico"),
  office: L("The office screen", "Lo schermo dell'ufficio"),
  done: L("Done", "Fatto"),
  planned: L("To do on", "Da fare il"),
  next: L("Done. Next one on", "Fatto. Prossimo il"),
  jobs: [
    { id: "a", customer: L("Example Hotel", "Hotel Esempio"), work: L("Boiler check", "Controllo caldaia"), date: "2027-01-12", next: "2028-01-12" },
    { id: "b", customer: L("Sample Apartments", "Condominio Prova"), work: L("Water pump service", "Revisione autoclave"), date: "2027-01-14", next: "2027-07-14" },
    { id: "c", customer: L("Demo Bakery", "Panificio Demo"), work: L("Cold room check", "Controllo cella frigo"), date: "2027-01-15", next: "2027-04-15" },
  ],
};

export const steps = {
  title: L("How we work together", "Come lavoriamo insieme"),
  intro: L("At the end of each step, you decide whether to go on.", "Alla fine di ogni fase decidi tu se continuare."),
  items: [
    { name: L("You explain the problem", "Mi spieghi il problema"), text: L("You write me a real case, such as the last piece of data lost or copied twice. This step is free.", "Mi scrivi un caso vero, per esempio l'ultimo dato perso o copiato due volte. Questa fase è gratuita.") },
    { name: L("I check what is possible", "Verifico la fattibilità"), text: L("At a fixed price, agreed beforehand. You get a written summary with what can be connected and what is worth building first.", "A prezzo fisso, concordato prima. Ricevi un riepilogo scritto con cosa si può collegare e quale funzione conviene realizzare per prima.") },
    { name: L("I build the first solution", "Sviluppo la prima soluzione"), text: L("One feature only, with price and timing written down first. You try it on your own work.", "Una sola funzione, con prezzo e tempi scritti prima. La provi sul tuo lavoro.") },
    { name: L("You decide what comes next", "Decidi come proseguire"), text: L("You go on, ask for support or stop. The documentation lets another developer carry on the work too.", "Continui, chiedi assistenza o ti fermi. La documentazione permette anche a un altro tecnico di proseguire il lavoro.") },
  ],
};

export const about = {
  title: L("About me", "Chi sono"),
  photoAlt: L("Donato Corbacio", "Donato Corbacio"),
  paragraphs: [
    L(
      "I have a degree in Computer Science and Software Production Technologies from the University of Bari. After graduating I chose to specialise in Python and generative AI with an IFTS programme.",
      "Sono laureato in Informatica e Tecnologie per la Produzione del Software all'Università di Bari. Dopo la laurea ho scelto di specializzarmi in Python e AI generativa con un percorso IFTS.",
    ),
    L(
      "Before software, from 2011 to 2020, I worked as a mechatronics technician, dealing with customers every day. That is where I learned to understand how a technical business really works, and to look for the cause of a fault before replacing parts. I still treat bugs the same way.",
      "Prima del software, dal 2011 al 2020, ho fatto il tecnico meccatronico, a contatto con i clienti ogni giorno. Lì ho imparato a capire come lavora davvero un'azienda tecnica e a cercare la causa di un guasto prima di cambiare i pezzi. Affronto i bug ancora così.",
    ),
  ],
  timelineLabel: L("Work and study", "Lavoro e studio"),
  now: L("now", "oggi"),
  kinds: { project: L("Own project", "Progetto personale"), work: L("Work", "Lavoro"), internship: L("Internship", "Tirocinio"), study: L("Study", "Studio") },
  bcm: {
    title: L("BCM", "BCM"),
    text: L("From the first line of code to going live, with a public demo anyone can try.", "Dalla prima riga di codice alla messa online, con una demo pubblica che chiunque può provare."),
  },
};

export const form = {
  label: L("Contact form", "Modulo di contatto"),
  projectHint: L("Which task takes up your time, and which tools do you use today? A few lines are enough.", "Quale attività vi porta via tempo, e con quali strumenti la fate oggi? Bastano poche righe."),
  cvHint: L("Tell me which company you are writing from and for which role. I'll send you the CV by email.", "Dimmi da quale azienda scrivi e per quale ruolo. Ti mando il CV per email."),
  cvMessage: L("Hello, I would like to receive your CV.", "Ciao, vorrei ricevere il tuo CV."),
  message: L("How can I help?", "Come posso aiutarti?"),
  hint: L("A task that takes up your time, a role to offer or a collaboration. A few lines are enough.", "Un lavoro che vi porta via tempo, un ruolo da proporre o una collaborazione. Bastano poche righe."),
  email: L("Your email", "La tua email"),
  name: L("Name (optional)", "Nome (facoltativo)"),
  call: L("Prefer a call? (optional)", "Preferisci una chiamata? (facoltativo)"),
  callHint: L("It takes about 30 minutes, Monday to Friday from 9 to 18, Italian time. I will confirm by email, with the link for the call.", "Dura circa 30 minuti, dal lunedì al venerdì dalle 9 alle 18. Ti confermo io per email, con il link per la chiamata."),
  callDay: L("Day", "Giorno"),
  callTime: L("Time", "Orario"),
  callNone: L("No call", "Nessuna chiamata"),
  callAny: L("Any time", "Qualsiasi orario"),
  trap: L("Leave this field empty", "Non compilare"),
  privacy: L("I use this data only to reply to you. Please don't send documents or your customers' data for now.", "Uso questi dati solo per risponderti. Per ora non inviare documenti o dati dei tuoi clienti."),
  privacyLink: L("Read the privacy notice", "Leggi l'informativa"),
  send: L("Send the message", "Invia il messaggio"),
  sending: L("Sending", "Invio in corso"),
  sentTitle: L("Message sent", "Messaggio inviato"),
  sentText: L("Thank you. I'll reply within two working days, to the email address you gave.", "Grazie. Ti rispondo entro due giorni lavorativi, all'indirizzo email che hai indicato."),
  failed: L("The message was not sent. Your text is still here: you can try again or write me an email.", "Il messaggio non è partito. Il testo è ancora qui, puoi riprovare o scrivermi per email."),
  noScript: L("The form only works with JavaScript turned on. You can write to me directly at", "Il modulo funziona solo con JavaScript attivo. Puoi scrivermi direttamente a"),
};

export const contact = {
  title: L("Let's talk", "Parliamone"),
  text: L("Looking for a developer for your team, or have a project to build? A few lines are enough. I'll reply within two working days.", "Cerchi uno sviluppatore per il tuo team o hai un progetto da realizzare? Bastano poche righe, ti rispondo entro due giorni lavorativi."),
  direct: L("Write to me wherever suits you best", "Scrivimi dove ti è più comodo"),
  // Subject and first lines of the email, already written in the visitor's mail app.
  mailSubject: L("Message from your website", "Messaggio dal tuo sito"),
  mailBody: L("Hi Donato,\n\nI'm writing from your website. ", "Ciao Donato,\n\nti scrivo dal tuo sito. "),
  cv: L("Download CV", "Scarica il CV"),
};
