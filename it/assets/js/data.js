/* Jarvis · web a obchod – JEDINÉ miesto s údajmi predajcu, cenníkom, plánmi, doplnkami, funkciami a otázkami.
   Číta ho prehliadač (košík počíta ceny odtiaľto) aj zostavenie webu (node nastroje/postav.mjs vyrobí stránky).
   Po zmene ceny alebo textu spusti zostavenie znova. Ceny sú v eurách, konečné. */
window.JARVIS_DATA = {
  // i18n:off – údaje predajcu sa neprekladajú (nastroje/preklad.mjs)
  predajca: {
    // na webe značka, telefón, e-mail, IČO a zápis v živnostenskom registri (živnosť od 9. 11. 2026), bez mena a adresy
    meno: 'Apoliak',
    // 20.11.2026 (Alex: „nepíš tam Alex Poliak, dávaj Apoliak … kde je zapísané IČO, tam nedávaj … nič navyše … aby nebola
    // pokuta“ a adresu na stránke údajov odsúhlasil): obchodné meno (= meno a priezvisko, § 9 ObZ), miesto podnikania, adresa,
    // IČO a zápis LEN na stránke Údaje o podnikateľovi; pätička, kontakt, podmienky a zásady len „Apoliak“ s odkazom na ňu.
    obchodneMeno: 'Alex Poliak',
    miestoPodnikania: 'Mierová 133/24, 900 29 Nová Dedinka',
    adresaBydliska: 'Mierová 133/24, 900 29 Nová Dedinka',
    znacka: 'Apoliak',
    adresa: '',
    // majiteľ účtu – len pri platbe prevodom (QR a údaje na platbu po objednávke): banka overuje meno príjemcu s účtom
    prijemca: 'Alex Poliak',
    krajina: 'Slovenská republika',
    ico: '57 990 883',  // 20.11.2026: len na stránke Údaje o podnikateľovi (a v doklade objednávky)
    zapis: 'zapísaný v živnostenskom registri Okresného úradu Senec, č. 140-39176', // § 3a ObZ – podmienky a ochrana údajov
    dic: '',
    icdph: '',
    platitelDph: false,
    email: 'info@apoliak.sk',
    telefon: '0902 464 022',
    web: 'https://apoliak.online',
    iban: 'LT06 3250 0031 5962 5775',
    bic: 'REVOLT21',
    banka: 'Revolut Bank UAB',
    dozor: 'Slovenská obchodná inšpekcia, Inšpektorát SOI pre Bratislavský kraj, Bajkalská 21/A, P. O. BOX 5, 820 07 Bratislava'
  },
  // i18n:on
  nastavenia: {
    mena: '€',
    splatnostDni: 7,
    rocneZaMesiacov: 10,       // ročné predplatné = 12 mesiacov za cenu 10
    // 3.121: objednávky idú cez Jarvis Bránu na VPS rovno do Alexovho Jarvisa; platbu kartou (Stripe) zapne Alex v Generátore
    // licencií → Objednávky a košík sa na ňu pýta Brány. Prázdne = objednávka sa pošle e-mailom ako predtým.
    obchodApi: 'https://stiahnut.apoliak.sk/brana',
    verejnyKluc: '',           // Jarvis → Nastavenia → Generátor licencií → Cenník → Kopírovať verejný kľúč (PEM)
    adresaWebu: 'https://apoliak.com', // verejná adresa od 5. 12. 2026 (predtým jarvis.apoliak.sk – tú presmeruje VPS 301, r/ p/ m/ asistent.js a obchod.json tam ostávajú); zverejní nastroje/zverejni.mjs
    podmienkyOd: '13. 12. 2026'
  },

  plany: [
    { id: 'start', nazov: 'Start', mesacne: 15, pc: 1, pre: 'Per chi vuole avere tutto in un’unica finestra.',
      body: ['Tutte le funzioni e oltre 70 app', 'La base di ogni estensione inclusa – ad es. richiesta di pagamento con codice QR, backup con un clic, verifica aziende, promemoria assistenza', '1 computer', 'Aggiornamenti continui e nuove funzioni', 'Assistenza via e-mail entro 2 giorni lavorativi'] },
    { id: 'biznis', nazov: 'Business', mesacne: 29, pc: 3, odporucany: true, pre: 'Per lavoratori autonomi e piccole aziende che vivono di posta e di clienti.',
      body: ['Tutto ciò che è incluso in Start', 'Fino a 3 computer', 'Jarvis sul telefono – configurazione inclusa', 'Assistenza entro 1 giorno lavorativo', 'Assistenza da remoto una volta al mese', 'Controllo e messa a punto ogni trimestre'] },
    { id: 'pro', nazov: 'Pro', mesacne: 49, pc: 5, pre: 'Per l’azienda che vuole adattare Jarvis al proprio lavoro.',
      body: ['Tutto ciò che è incluso in Business', 'Fino a 5 computer', 'Modello IA offline personale – configurazione inclusa', '1 ora di lavoro su misura ogni mese', 'Assistenza entro 4 ore nei giorni lavorativi, anche per telefono', 'Nuove funzioni prima di tutti gli altri'] }
  ],
  porovnanie: [
    ['Tutte le funzioni e oltre 70 app', true, true, true],
    ['La base di ogni estensione (richiesta di pagamento con QR, documenti aggiunti a mano, 10 documenti aziendali, backup, QR per le recensioni, verifica azienda, 2 modelli di documenti, promemoria assistenza)', true, true, true],
    ['Numero di computer', '1', '3', '5'],
    ['Aggiornamenti e nuove funzioni', true, true, true],
    ['Assistenza via e-mail', 'entro 2 giorni lav.', 'entro 1 giorno lav.', 'entro 4 ore'],
    ['Assistenza telefonica', false, false, true],
    ['Assistenza da remoto con condivisione dello schermo', false, '1× al mese', 'secondo necessità'],
    ['Jarvis sul telefono (configurazione)', '59 €', 'incluso', 'incluso'],
    ['Modello IA offline personale (configurazione)', '149 €', '149 €', 'incluso'],
    ['Controllo e messa a punto di Jarvis', false, 'ogni trimestre', 'ogni mese'],
    ['Lavoro su misura', false, false, '1 ora al mese'],
    ['Nuove funzioni in anteprima (versioni di prova)', false, false, true]
  ],
  instalaciaObsahuje: [
    'Installazione di Jarvis sul Suo computer – da remoto e, nei dintorni di Senec e Bratislava, anche di persona',
    'Collegamento delle Sue chiavi API per l’IA (ad esempio Claude, ChatGPT o Gemini)',
    'Collegamento di posta (tutte le Sue caselle), calendario e WhatsApp',
    'Configurazione in base al Suo lavoro: menu, aziende, prezzi, firma e stile delle risposte',
    'Importazione dei contatti da un’unica fonte (Excel, Outlook o telefono)',
    '60 minuti di formazione, finché non saprà dove trovare ogni cosa',
    '14 giorni di assistenza prioritaria dopo l’installazione',
    'Licenza per il primo computer'
  ],

  /* Obchod. kategoria: plany | doplnky | sluzby | baliky. cena = jednorazovo; plán má cenu z plany[]. */
  kategorie: [
    { id: 'plany', nazov: 'Installazione e piani' },
    { id: 'doplnky', nazov: 'Componenti aggiuntivi' },
    { id: 'rozsirenia', nazov: 'Estensioni per le aziende' },
    { id: 'sluzby', nazov: 'Servizi' },
    { id: 'baliky', nazov: 'Pacchetti' }
  ],
  produkty: [
    { id: 'instalacia', kategoria: 'plany', nazov: 'Installazione e configurazione di Jarvis', cena: 99, ikona: 'install',
      kratko: 'Jarvis installato e configurato per il Suo lavoro. Su richiesta – scaricarlo e installarlo può anche da solo.',
      popis: 'Installo e configuro Jarvis in modo che lo usi fin dal primo giorno per lavorare davvero, non per fare prove. Collegheremo i Suoi account IA, la posta e il calendario, imposteremo le Sue aziende, i prezzi e lo stile delle risposte e in un’ora Le mostrerò tutto l’essenziale.',
      obsahuje: 'instalacia', poznamka: 'Si paga una sola volta. Insieme all’installazione sceglie un piano mensile o annuale.' },
    { id: 'plan-start', kategoria: 'plany', plan: 'start', nazov: 'Piano Start', ikona: 'plan',
      kratko: '1 computer, tutte le funzioni, aggiornamenti e assistenza via e-mail.',
      popis: 'L’intero Jarvis con tutte le funzioni per una persona su un computer. Aggiornamenti e nuove funzioni arrivano da soli; rispondo alle domande via e-mail entro 2 giorni lavorativi.' },
    { id: 'plan-biznis', kategoria: 'plany', plan: 'biznis', nazov: 'Piano Business', ikona: 'plan',
      kratko: 'Fino a 3 computer, Jarvis sul telefono e assistenza più rapida.',
      popis: 'Per il lavoratore autonomo o la piccola azienda: Jarvis su un massimo di tre computer, sul telefono (configurazione inclusa), assistenza entro un giorno lavorativo, assistenza da remoto una volta al mese e, ogni trimestre, un controllo che tutto funzioni come deve.' },
    { id: 'plan-pro', kategoria: 'plany', plan: 'pro', nazov: 'Piano Pro', ikona: 'plan',
      kratko: 'Fino a 5 computer, IA offline, un’ora di lavoro su misura al mese.',
      popis: 'Jarvis su misura per la Sua azienda: fino a cinque computer, modello IA offline personale con configurazione inclusa, ogni mese un’ora di lavoro su misura (una nuova funzione, un’automazione, un collegamento) e assistenza entro 4 ore nei giorni lavorativi, anche per telefono.' },

    { id: 'dalsi-pc', kategoria: 'doplnky', nazov: 'Jarvis su un altro computer', cena: 99, ikona: 'pc', mnozstvo: true,
      kratko: 'Installazione e configurazione su un altro computer nell’ambito del Suo piano.',
      popis: 'Installo Jarvis su un altro computer della Sua azienda e vi collego gli account della persona interessata. Il numero di computer dipende dal piano (Start 1, Business 3, Pro 5); se ne servono di più, basta un piano superiore. Il computer di ogni persona del team è compreso nel prezzo dell’estensione Team e non conta nel piano.' },
    { id: 'mobil', kategoria: 'doplnky', nazov: 'Jarvis sul telefono', cena: 59, ikona: 'phone', vCene: ['biznis', 'pro'],
      kratko: 'L’intero Jarvis sul telefono, tramite una connessione privata e cifrata con il Suo PC.',
      popis: 'Jarvis su iPhone e Android: chat, posta, attività, riepilogo della giornata, approvazione sì/no e notifiche. La connessione passa attraverso una rete privata e cifrata tra il Suo telefono e il computer: da Internet nessuno la vede. Un compito assegnato dal telefono viene portato a termine sul PC anche se blocca il telefono.',
      poznamka: 'Nei piani Business e Pro la configurazione è inclusa nel prezzo. Il computer deve essere acceso.' },
    { id: 'offline-ai', kategoria: 'doplnky', nazov: 'Modello IA offline personale', cena: 149, ikona: 'chip', vCene: ['pro'],
      kratko: 'Un’IA che funziona soltanto sul Suo computer. Quello che le scrive resta lì.',
      popis: 'Installo e ottimizzo un modello linguistico che gira direttamente sulla Sua scheda grafica. Jarvis lo usa per le questioni sensibili (posta, contratti, numeri dell’azienda) e come riserva quando non c’è Internet o l’abbonamento. Su Internet vanno solo le parole che cerca sul web. Prima dell’ordine verifico che il Suo computer sia in grado di gestirlo.',
      poznamka: 'Consigliata una scheda grafica NVIDIA con 12 GB di memoria oppure 32 GB di RAM. Incluso nel piano Pro.' },
    { id: 'obchodnik', kategoria: 'doplnky', nazov: 'Commerciante su misura', cena: 149, ikona: 'deal',
      kratko: 'Potenziali clienti dalle caselle di posta, risposte nel Suo stile e promemoria dei pagamenti.',
      popis: 'Configuro il Commerciante per la Sua attività: che cosa vende, quali sono i prezzi, come risponde e qual è il passo successivo. Jarvis poi ogni 15 minuti legge le caselle aziendali, registra i potenziali clienti in Clienti, prepara una risposta da approvare e ricorda le offerte senza risposta e i lavori non pagati.' },
    { id: 'prenos-dat', kategoria: 'doplnky', nazov: 'Trasferimento di contatti e dati', cena: 79, ikona: 'import',
      kratko: 'Contatti e clienti da più fonti: Excel, vecchio CRM, Outlook, telefono.',
      popis: 'Trasferisco in Jarvis i Suoi contatti, clienti e note da più fonti, unisco i duplicati, controllo gli indirizzi e-mail e per le aziende integro i dati dal registro slovacco tramite IČO (numero di identificazione dell’impresa).' },
    { id: 'hlas', kategoria: 'doplnky', nazov: 'Voce e dettatura su misura', cena: 49, ikona: 'mic',
      kratko: 'Microfono, dizionario personalizzato di nomi e termini, scorciatoie da tastiera.',
      popis: 'Configuro la dettatura in modo che comprenda il Suo lavoro: un dizionario con i nomi dei clienti, dei prodotti e dei termini tecnici, i tasti per dettare in qualsiasi finestra e la traduzione in inglese. La trascrizione avviene offline sul Suo computer.' },
    { id: 'automatizacia', kategoria: 'doplnky', nazov: 'Automazione su misura', cena: 149, ikona: 'auto', mnozstvo: true,
      kratko: 'Un’attività ripetitiva che Jarvis svolge da solo, ad es. le fatture dalla posta a Excel.',
      popis: 'Sceglieremo insieme una cosa che deve ripetere di continuo e Jarvis la eseguirà da solo all’ora stabilita: le fatture dalla posta in una tabella, il riepilogo mattutino di posta e attività, il controllo del sito e dell’e-shop, il riepilogo settimanale dei ricavi. Prima di inviare o pagare chiede sempre conferma.' },
    { id: 'odoo', kategoria: 'doplnky', nazov: 'Collegamento con Odoo', cena: 290, ikona: 'link',
      kratko: 'Jarvis legge e scrive nel Suo Odoo: commesse, contatti, fatture.',
      popis: 'Collego Jarvis al Suo Odoo tramite API: cerca una commessa o una fattura, registra un nuovo contatto o un’attività e prepara un riepilogo. Il collegamento di base copre fino a 5 tipi di record; per un ambito più ampio ci accorderemo in anticipo.' },
    { id: 'prepojenie', kategoria: 'doplnky', nazov: 'Collegamento con il Suo sistema', cena: 190, ikona: 'link',
      kratko: 'Pohoda, Money S3, SuperFaktúra, PrestaShop, Shopify, Google Workspace o Microsoft 365.',
      popis: 'Collego Jarvis al sistema che la Sua azienda usa già – programma di contabilità (Pohoda, Money S3), fatturazione (SuperFaktúra), e-shop (PrestaShop, Shopify – per WooCommerce e Shoptet c’è l’estensione Collegamento all’e-shop) oppure Google Workspace o Microsoft 365. Jarvis legge da esso e vi scrive. Il prezzo vale per il collegamento base di un sistema; un ambito più ampio lo concordiamo prima.' },
    { id: 'postupy', kategoria: 'doplnky', nazov: 'Procedure aziendali', cena: 149, ikona: 'auto',
      kratko: '5 procedure del tipo «quando arriva un reclamo, fai questo»: Jarvis le segue passo dopo passo.',
      popis: 'Metteremo per iscritto insieme cinque attività che nella Sua azienda si svolgono sempre allo stesso modo (reclamo, nuovo cliente, ordine di materiale, offerta, chiusura del mese) e le configuro come procedure in Jarvis. Quando dice «è arrivato un reclamo», Jarvis procede esattamente secondo le Sue regole.' },
    { id: 'vzhlad', kategoria: 'doplnky', nazov: 'Aspetto aziendale', cena: 99, ikona: 'palette',
      kratko: 'Logo, colori e nome della Sua azienda in Jarvis.',
      popis: 'Jarvis nei colori della Sua azienda, con il Suo logo e il Suo nome («Jarvis · Caffè Sova»), un saluto per i dipendenti e la firma aziendale nelle risposte.' },

    /* Rozšírenia pre firmy: mesačne ku plánu, platia spolu s licenciou (v kľúči pole m). pripravujeme = zatiaľ sa nedá kúpiť.
       zaklad = čo z rozšírenia má každý plán zadarmo (Jarvis 3.117: ľahká verzia v každom Jarvisovi, rozšírenie pridá zvyšok). */
    { id: 'modul-reporty', modul: 'reporty', kategoria: 'rozsirenia', nazov: 'Panoramica per il titolare', mesacne: 5, ikona: 'chart', snimka: 'modul_prehlad',
      zaklad: 'la scheda Questa settimana in Business con incassi, fatture non pagate e nuovi contatti e, per ogni commessa, incassi e ore lavorate.',
      kratko: 'Ogni lunedì un riepilogo dell’azienda e la redditività di ogni commessa – quanto ha reso al netto dei costi.',
      popis: 'Ogni lunedì mattina riceve un riepilogo dell’azienda: ricavi e spese rispetto alla settimana e al mese precedenti, nuovi potenziali clienti, offerte in corso, pagamenti in sospeso e attività scadute. A fine mese una chiusura in PDF da inviare al socio o al commercialista. In più Quando finiranno i soldi: il saldo del conto tra 30, 60 e 90 giorni secondo le scadenze di fatture, documenti, pagamenti regolari e contratti e un avviso se dovesse scendere sotto zero. Redditività delle commesse: per ogni commessa i ricavi dalle fatture, le ore lavorate dal Resoconto ore, il materiale dal magazzino e i documenti e i costi che Lei vi assegna – utile, margine e guadagno all’ora, per vedere quali commesse convengono.' },
    { id: 'modul-hovory', modul: 'hovory', kategoria: 'rozsirenia', nazov: 'Chiamate e riunioni nel CRM', mesacne: 9, ikona: 'phonecall', snimka: 'modul_hovory_navrh',
      zaklad: 'Verbale della riunione – registrazione, trascrizione e riassunto.',
      kratko: 'Telefonata o riunione registrata → trascrizione, riassunto e attività direttamente nella scheda del cliente.',
      popis: 'Registri una telefonata con un cliente o una riunione e Jarvis ne ricava la trascrizione con l’indicazione di chi ha detto cosa, un breve riassunto e le attività. Registra tutto nella scheda del cliente giusto e porta le attività sulla bacheca. La trascrizione avviene offline sul Suo computer.' },
    { id: 'modul-faktury', modul: 'faktury', kategoria: 'rozsirenia', nazov: 'Fatture e solleciti', mesacne: 9, ikona: 'invoice', snimka: 'modul_faktury',
      zaklad: 'una richiesta di pagamento con codice QR PAY by square e un testo per il cliente.',
      kratko: 'Fattura con QR e pagamento con carta, fatture elettroniche via Peppol, offerta con pulsante Accetta e pagamenti abbinati da soli.',
      popis: 'La fattura con codice QR per il pagamento la emette direttamente dalla scheda del cliente – con numerazione, PDF e subito anche come fattura elettronica Peppol per l’obbligo di fatturazione elettronica dal 2027. La invia via e-mail con un clic, viene registrata in Business e Jarvis sorveglia la scadenza: 3 e 14 giorni dopo prepara un sollecito che Lei deve solo controllare e inviare. Fatture elettroniche via Peppol: con un account presso un postino digitale (punto di accesso Peppol con lo standard slovacco SAPI-SK) Jarvis invia la fattura direttamente nel sistema del cliente e prende da solo le fatture elettroniche dei fornitori in Documenti. Pagamento con carta: con il Suo account Stripe ogni fattura nell’e-mail contiene anche un link per pagare con carta e, una volta pagata, si segna da sola come saldata. Pagamenti dalla banca: l’estratto conto dell’home banking (XML o CSV, con Fio banka anche in automatico) viene abbinato a fatture e documenti in base al simbolo variabile e all’importo – e le notifiche e-mail della banca sui pagamenti ricevuti Jarvis le abbina da solo ogni mezz’ora (solo messaggi verificati della banca). Offerta con pulsante Accetta: invia l’offerta come link, il cliente la accetta con un clic e in Clienti si crea una commessa, se vuole anche con fattura di acconto. Le fatture ricorrenti (hosting, contratto di assistenza, affitto) si emettono da sole ogni mese, trimestre o anno, una fattura di acconto pagata la salda con un clic e a una fattura emette una nota di credito. Per ogni mese prepara un’esportazione per il commercialista in POHODA o Money S3. Funziona sia per i soggetti IVA sia per chi non lo è.' },
    { id: 'modul-doklady', modul: 'doklady', kategoria: 'rozsirenia', nazov: 'Documenti dalla posta', mesacne: 9, ikona: 'mail', snimka: 'modul_doklady',
      zaklad: 'un documento aggiunto a mano (PDF o foto) – Jarvis legge fornitore, importo e scadenza e lo registra in Business.',
      kratko: 'Fatture e scontrini dalla posta e dal telefono in una tabella per il commercialista.',
      popis: 'Una volta al giorno Jarvis trova nella posta le fatture ricevute e le fatture elettroniche, legge anche uno scontrino fotografato e ne estrae fornitore, importo, IVA, scadenza, IBAN e simbolo variabile. Lei controlla solo i dati e con un clic li registra come spese; ciò che va pagato lo paga con il codice QR sul telefono. A fine mese prepara un pacchetto per il commercialista – una tabella per Excel e tutti i documenti in un unico file ZIP oppure un file da importare in POHODA o Money S3. I documenti in scadenza li paga tutti insieme con un bonifico cumulativo SEPA che deve solo caricare nell’home banking.' },
    { id: 'modul-znalosti', modul: 'znalosti', kategoria: 'rozsirenia', nazov: 'Conoscenze aziendali', mesacne: 9, ikona: 'book',
      zaklad: 'fino a 10 documenti e domande su di essi nell\'app Conoscenze aziendali.',
      kratko: 'Jarvis impara i Suoi listini prezzi, le procedure e i contratti e risponde sulla base di questi.',
      popis: 'Fornisce a Jarvis i documenti aziendali (listini prezzi, procedure, contratti, risposte alle domande frequenti) e Jarvis risponde in base a essi, indicando anche la fonte. Un nuovo collaboratore interroga Jarvis al posto Suo e le risposte seguono sempre il listino in vigore.' },
    { id: 'modul-sukromie', modul: 'sukromie', kategoria: 'rozsirenia', nazov: 'Modalità privata', mesacne: 9, ikona: 'lock',
      zaklad: 'un backup di tutti i dati di Jarvis con un clic in una cartella, su USB o NAS.',
      kratko: 'Posta e clienti solo tramite IA offline, diario e backup su disco aziendale.',
      popis: 'Per le aziende con dati sensibili: posta, clienti e contratti vanno soltanto al modello IA sul Suo computer, mai al cloud. Quando questa IA vuole cercare qualcosa su Internet, prima chiede e mostra le parole esatte che uscirebbero. Il diario mostra chi ha fatto che cosa e i dati vengono salvati ogni giorno in un backup cifrato su un disco aziendale o su un NAS. Richiede un modello IA offline.' },
    { id: 'modul-recenzie', modul: 'recenzie', kategoria: 'rozsirenia', nazov: 'Recensioni e reputazione', mesacne: 5, ikona: 'star',
      zaklad: 'link e codice QR per una recensione su Google, recensioni aggiunte a mano, una proposta di risposta e la richiesta di recensione via e-mail.',
      kratko: 'Monitoraggio delle recensioni Google e risposte nel Suo stile, schede NFC per raccogliere nuove recensioni.',
      popis: 'Jarvis segue le nuove recensioni della Sua azienda su Google, La avvisa di quelle negative e prepara una risposta nel Suo stile. Qualche giorno dopo il pagamento di una fattura prepara per il cliente una richiesta di recensione nelle Bozze – a ciascuno al massimo una volta all’anno. In più le carte NFC ťukni per il bancone – il cliente avvicina il telefono e scrive subito una recensione.' },
    /* Jarvis 3.118: druhá várka – Preverenie firmy, Dokumenty zo šablón, Hromadné maily, Tendre a dotácie; Sklad hotový */
    { id: 'modul-preverenie', modul: 'preverenie', kategoria: 'rozsirenia', nazov: 'Verifica azienda', mesacne: 5, ikona: 'shield',
      zaklad: 'verifica completa di un’azienda in base al numero o al nome – 21 fonti dal registro delle imprese alle liste di sanzioni, semaforo e punteggio con i motivi.',
      kratko: 'Controllo settimanale di clienti e fornitori, un intero elenco di numeri d’azienda in una volta e le aziende di una persona con il semaforo.',
      popis: 'Prima di un affare inserisce il numero o il nome dell’azienda e Jarvis passa in rassegna 21 fonti – dal registro delle imprese e dai bilanci, passando per i debitori del fisco, della previdenza sociale e delle assicurazioni sanitarie Dôvera e Union, fino a fallimenti, pegni e liste di sanzioni. Segnala anche i soggetti IVA con un motivo di cancellazione, della cui IVA risponderebbe Lei, e riassume il risultato in un semaforo e in un punteggio da 0 a 100 con i motivi. Con l’estensione ricontrolla da solo ogni settimana tutti i clienti e i fornitori e La avvisa quando uno compare tra i debitori o in fallimento. Inoltre verifica un intero elenco di numeri d’azienda in una volta, fino a 200 aziende: per ciascuna semaforo, punteggio e motivi, e il risultato come tabella per Excel. Con un clic verifica anche le aziende in cui una persona opera secondo il registro delle imprese, fino a 25 alla volta.' },
    { id: 'modul-sablony', modul: 'sablony', kategoria: 'rozsirenia', nazov: 'Documenti da modelli', mesacne: 5, ikona: 'invoice',
      zaklad: 'due modelli Word propri compilati da Clienti e dal registro delle imprese – Word e PDF.',
      kratko: 'Contratti, verbali e ordini dai Suoi modelli Word con un clic.',
      popis: 'Nel Suo documento Word scrive campi come {{firma}}, {{ico}} o {{adresa}} e Jarvis lo compila dalla scheda del cliente, dal registro delle imprese e dai dati della Sua azienda – Word e PDF pronti. L’estensione aggiunge modelli illimitati e un documento per più clienti insieme.' },
    { id: 'modul-hromadne', modul: 'hromadne', kategoria: 'rozsirenia', nazov: 'E-mail di massa ai clienti', mesacne: 9, ikona: 'mail',
      kratko: 'Un’e-mail ai clienti scelti con il loro nome – nelle bozze o piano dalla casella.',
      popis: 'Scrive un’e-mail (anche con l’aiuto dell’IA) e Jarvis la prepara per ogni cliente scelto con il suo nome e la sua azienda – nelle bozze da controllare, oppure la invia piano dalla Sua casella perché nessuno la segni come spam. Sotto ogni e-mail aggiunge la disiscrizione e gestisce da solo la risposta “disiscrivi”.' },
    { id: 'modul-tendre', modul: 'tendre', kategoria: 'rozsirenia', nazov: 'Gare e contributi', mesacne: 9, ikona: 'deal',
      kratko: 'Ogni mattina nuove gare pubbliche e bandi di contributi in linea con ciò che fa.',
      popis: 'Scrive di cosa si occupa la Sua azienda e ogni mattina Jarvis scorre le nuove gare dei committenti slovacchi nella Gazzetta UE (TED) e i nuovi bandi di contributi (Eurofondy, MIRRI, SBA). Ciò che è adatto lo mostra con scadenza e valore e La avvisa.' },
    { id: 'modul-sklad', modul: 'sklad', kategoria: 'rozsirenia', nazov: 'Magazzino e ordini', mesacne: 9, ikona: 'pack',
      kratko: 'Magazzino semplice, avviso sulle scorte minime e ordine con un clic.',
      popis: 'Un magazzino semplice, senza sistemi complicati: merci e materiali, carichi, scarichi e inventario con cronologia, scorte minime e un avviso quando qualcosa sta finendo. L’ordine al fornitore lo prepara Jarvis come e-mail che Lei deve solo inviare e, alla consegna, carica la merce in magazzino con un clic. L’elenco da Excel si carica in una volta.' },
    /* Jarvis 3.119: GDPR pre firmu a Prepojenie s e-shopom */
    { id: 'modul-gdpr', modul: 'gdpr', kategoria: 'rozsirenia', nazov: 'GDPR per l’azienda', mesacne: 5, ikona: 'lock',
      zaklad: 'informazioni per i clienti sul trattamento dei dati personali e consenso al trattamento – compilati con i dati della Sua azienda in PDF.',
      kratko: 'Registro dei trattamenti, richieste delle persone con il termine sorvegliato, consensi e violazioni.',
      popis: 'Tutto ciò che serve a una piccola azienda per il GDPR in un unico posto: registro dei trattamenti dei dati personali da modelli (clienti, dipendenti, newsletter, telecamere), richieste delle persone sui loro dati con il termine di un mese sorvegliato e la risposta nelle Bozze, un registro dei consensi, violazioni dei dati con 72 ore per notificarle e documenti con i dati della Sua azienda – informazioni per i clienti, consenso, contratto con il responsabile del trattamento e istruzione dei dipendenti.' },
    { id: 'modul-eshop', modul: 'eshop', kategoria: 'rozsirenia', nazov: 'Collegamento all’e-shop', mesacne: 9, ikona: 'cart',
      kratko: 'Gli ordini da WooCommerce o Shoptet vanno da soli in clienti, fatture e magazzino.',
      popis: 'Ogni 30 minuti Jarvis guarda nel Suo e-shop su WooCommerce o Shoptet ed elabora da solo i nuovi ordini: registra il cliente in Clienti, emette la fattura (se non lo fa già l’e-shop), scarica la merce dal magazzino in base al codice e registra l’incasso in Business. Basta una chiave di sola lettura – Jarvis non scrive nulla nell’e-shop.' },
    /* Jarvis 3.120: Tím a Rezervácie online hotové (Jarvis Brána na stiahnut.apoliak.sk), nové Zmluvy a poistky a AI asistent na web */
    { id: 'modul-tim', modul: 'tim', kategoria: 'rozsirenia', nazov: 'Team', mesacne: 5, zaCloveka: true, mnozstvo: true, ikona: 'team',
      kratko: 'Clienti, attività e note condivisi da tutti in azienda.',
      popis: 'Clienti, attività e note condivisi da tutta l’azienda: chi segue quale commessa, cosa è fatto e cosa è scaduto. I colleghi li invita con un invito, ognuno ha il suo ruolo e vede solo ciò che Lei consente, e una modifica su un computer compare sugli altri entro mezzo minuto; se due persone modificano la stessa cosa, vale la modifica più recente. Si condivide solo ciò che è per il team – Clienti, la bacheca Team in Attività e le note contrassegnate per il team; le note private restano Sue. I dati passano attraverso il server di Jarvis cifrati con chiavi che ha solo il Suo team: il server non è in grado di leggerli e chi lascia il team non vede più le nuove modifiche. Si paga per ogni persona del team. Il computer di ogni persona del team è compreso nel prezzo dell’estensione Team e non rientra nel numero di computer del Suo piano.' },
    { id: 'modul-rezervacie', modul: 'rezervacie', kategoria: 'rozsirenia', nazov: 'Prenotazioni online', mesacne: 15, ikona: 'plan',
      kratko: 'Sistema di prenotazione per i Suoi clienti – appuntamenti nel calendario di Jarvis, lista d’attesa, statistiche.',
      popis: 'I Suoi clienti prenotano da soli un appuntamento sulla Sua pagina di prenotazione (salone, officina, consulenza, corsi): scelgono servizio, persona o sala, giorno e ora tra gli orari liberi del Suo Calendario. L’appuntamento si registra da solo nel Calendario di Jarvis e il cliente in Clienti, il cliente riceve una conferma via e-mail dalla Sua casella e un promemoria prima dell’appuntamento; può spostarlo o disdirlo da solo con il link nella conferma. Quando è tutto pieno, si iscrive alla lista d’attesa e riceve un’e-mail quando si libera un orario. Per ogni servizio imposta una pausa prima e dopo; in Jarvis vede la giornata per persona, chi è venuto e chi no, lo storico di ogni cliente e le statistiche degli incassi. Dopo la visita Jarvis chiede al cliente una recensione su Google. La pagina è in 10 lingue, nel colore della Sua azienda, e funziona anche quando il Suo computer è spento. Il link lo mette sul Suo sito, sul profilo Google o su Instagram.' },
    { id: 'modul-zmluvy', modul: 'zmluvy', kategoria: 'rozsirenia', nazov: 'Contratti e polizze', mesacne: 5, ikona: 'contract',
      zaklad: '5 contratti e polizze con termine di disdetta e promemoria.',
      kratko: 'Affitto, polizze, energia e leasing con le scadenze di disdetta – Jarvis La avvisa in tempo.',
      popis: 'Tutti i contratti dell’azienda in un unico posto: affitto, polizze, energia, leasing, telefoni e servizi. Jarvis sa fino a quando valgono, quando si rinnovano da soli ed entro quando va inviata la disdetta, e La avvisa con anticipo, una settimana e un giorno prima. Prepara la disdetta come lettera in PDF, da un contratto in PDF ricava da solo la controparte, l’importo e le scadenze e conteggia i pagamenti regolari nel prospetto Quando finiranno i soldi. L’estensione aggiunge un numero illimitato di contratti, la lettura dei contratti con l’IA e la disdetta in PDF.' },
    { id: 'modul-asistent', modul: 'asistent', kategoria: 'rozsirenia', nazov: 'Assistente IA per il sito', mesacne: 15, ikona: 'chat',
      zaklad: 'una finestra sul Suo sito con modulo di contatto – le richieste arrivano direttamente in Clienti.',
      kratko: 'Una finestra sul Suo sito che risponde ai clienti in base ai Suoi listini e documenti.',
      popis: 'Inserisce nel Suo sito una riga di codice (WordPress, Wix, Shoptet o un sito proprio) e in basso a destra compare una finestra nel colore della Sua azienda. Ai visitatori risponde il Suo Jarvis, solo con ciò che Lei gli consente: servizi, prezzi, orari di apertura e documenti selezionati da Conoscenze aziendali. Quando non sa rispondere o il computer è spento, propone un modulo di contatto e la richiesta arriva direttamente in Clienti. Le risposte passano dalla Sua chiave API o da un modello offline, e ogni domanda e risposta la vede in Jarvis.' },

    /* Jarvis 3.151 (Alex 13. 11. 2026: „tie letenky to bude za nejaký príplatok … dobre naceň“): 50 € ročne ako Going Premium;
       3.179.84: ceny všetkých aeroliniek z Aviasales Data API cez Bránu – Ryanair, Wizz Air, Google a Invia automatické sťahovanie
       v predávanom Jarvisovi zakazujú; ubytovanie a zájazdy sú odkazy, počasie z NASA POWER */
    { id: 'modul-letenky', modul: 'letenky', kategoria: 'rozsirenia', nazov: 'Voli + relax', mesacne: 5, ikona: 'plane',
      zaklad: 'i voli di andata e ritorno più economici di tutte le compagnie aeree da un aeroporto – le dieci destinazioni più economiche.',
      kratko: 'Voli economici di tutte le compagnie aeree da quattro aeroporti insieme, altre date, il meteo e un monitor dei prezzi.',
      popis: 'Inserisce il periodo, quante notti vuole restare e il prezzo massimo – Jarvis scorre i prezzi di tutte le compagnie aeree da Bratislava, Vienna, Košice e Budapest e Le mostra i voli di andata e ritorno più economici con gli orari di partenza e le altre compagnie aeree della stessa tratta. I prezzi provengono dalle ricerche su Aviasales degli ultimi due giorni, quindi possono cambiare – il prezzo esatto e l’acquisto Glieli mostra Aviasales. Per ogni destinazione altre date, il meteo di quel mese, una foto del luogo e un link all’alloggio esattamente per i giorni del volo; i pacchetti vacanza con volo, hotel e pasti Jarvis Glieli apre su Invia.sk. Il monitor dei prezzi controlla la Sua ricerca ogni 3 ore e La avvisa con una notifica quando compare un volo più economico. Incluso in ogni Jarvis: un aeroporto e le dieci destinazioni più economiche.' },

    /* Jarvis 3.179.83 (Alex 11.–12. 12. 2026: „… a že by ten offline model vedel spravovať socialne siete daným firmám“, „nech to
       zarába“): Klipy na siete a zverejňovanie na siete každej firmy – 15 € ako Rezervácie online; AI strih ostáva v každom Jarvise */
    { id: 'modul-siete', modul: 'siete', kategoria: 'rozsirenia', nazov: 'Social network', mesacne: 15, ikona: 'chart',
      zaklad: 'Montaggio video in base al testo – la frase cancellata sparisce dal video, via gli «ehm» e i silenzi, sottotitoli parola per parola nei colori dell’azienda e un formato per ogni rete',
      kratko: 'Facebook, Instagram, LinkedIn e YouTube di ogni azienda separatamente – i post approvati li pubblica Jarvis da solo all’ora prevista',
      popis: 'Da un video lungo clip brevi con sottotitoli e post che Jarvis pubblica da solo su Facebook, Instagram, LinkedIn e YouTube per ogni azienda separatamente – il piano e i testi li propone il modello offline o un servizio di IA collegato. Nelle Statistiche vede per i post pubblicati reazioni, Mi piace, commenti, condivisioni e visualizzazioni direttamente da Facebook, Instagram e YouTube – ogni rete a parte, così come la rete li fornisce; LinkedIn non li fornisce senza la sua approvazione.',
      poznamka: 'Per collegare le reti Le servono app per sviluppatori proprie e gratuite di Meta e LinkedIn (quella di LinkedIn richiede una pagina aziendale su LinkedIn) e Google configurato in Jarvis – la guida è in Jarvis. Facebook: una pagina che gestisce Lei; Instagram: un account professionale collegato alla pagina; LinkedIn: per ora solo un profilo personale, l’accesso vale 60 giorni; TikTok non ancora. Un post viene pubblicato se all’ora prevista Jarvis è in funzione.' },

    { id: 'appka', kategoria: 'sluzby', nazov: 'App su misura in Jarvis', cena: 490, ikona: 'app',
      kratko: 'Una piccola app pensata per la Sua attività: registro, calcolatrice, modulo.',
      popis: 'Programmo l’app che manca nella Sua attività e la aggiungo a Jarvis: un registro (ad es. di commesse, auto, verifiche), un calcolatore di prezzi, un modulo d’ordine o una panoramica. Il prezzo vale per una piccola app; per una più grande ci accorderemo in anticipo.' },
    { id: 'hodina', kategoria: 'sluzby', nazov: 'Un’ora di lavoro su misura', cena: 45, ikona: 'clock', mnozstvo: true,
      kratko: 'Modifica, nuova funzione, collegamento o assistenza: si fattura a ore.',
      popis: 'Un’ora del mio lavoro sul Suo Jarvis: modifica del comportamento, una nuova funzione, il collegamento a un servizio che utilizza o aiuto per qualsiasi cosa riguardi Jarvis.' },
    { id: 'balik-5h', kategoria: 'sluzby', nazov: 'Pacchetto da 5 ore di lavoro', cena: 199, ikona: 'clock',
      kratko: '5 ore di lavoro su misura a un prezzo più conveniente, validità 6 mesi.',
      popis: 'Cinque ore di lavoro su misura da utilizzare gradualmente nell’arco di 6 mesi. Rispetto alle ore acquistate singolarmente risparmierà 26 €.' },
    { id: 'skolenie', kategoria: 'sluzby', nazov: 'Formazione online per il team', cena: 89, ikona: 'team',
      kratko: '90 minuti per le persone della Sua azienda, fino a 6 partecipanti.',
      popis: 'Formazione online per il Suo team: come interrogare Jarvis, come lavorare con posta, attività e clienti e che cosa fare quando qualcosa non funziona. Fino a 6 partecipanti, 90 minuti, con registrazione.' },
    { id: 'prenos-pc', kategoria: 'sluzby', nazov: 'Trasferimento di Jarvis su un nuovo computer', cena: 79, ikona: 'move',
      kratko: 'Nuovo computer, stesso Jarvis: con tutti i dati e gli accessi.',
      popis: 'Sta comprando un nuovo computer? Trasferisco Jarvis insieme a tutti i dati, alla cronologia e alle impostazioni, collego gli account e verifico che tutto funzioni come prima.' },
    /* 4. 12. 2026 skrytá (návrh na zárobok, Alex: „Áno, TOP 5“): sľub „do 2 hodín“ sa pri hodine Alexovho času týždenne
       a maturite nedá dodržať – v obchode sa neukazuje, kým ju Alex znova nezapne (kategoria 'sluzby') */
    { id: 'expres', kategoria: 'skryte', nazov: 'Assistenza express entro 2 ore', cena: 39, ikona: 'bolt',
      kratko: 'Quando c’è un’emergenza: mi faccio sentire entro 2 ore in un giorno lavorativo.',
      popis: 'Un aiuto una tantum quando la cosa non può aspettare: mi faccio sentire entro 2 ore in un giorno lavorativo tra le 8:00 e le 18:00 e risolviamo il problema tramite condivisione dello schermo.' },

    { id: 'balik-zivnostnik', kategoria: 'baliky', nazov: 'Jarvis per il lavoratore autonomo', cena: 498, ikona: 'pack', balik: { plan: 'biznis', mesiacov: 12 },
      kratko: 'Installazione, piano Business per 12 mesi, Commerciante su misura e formazione.',
      popis: 'Tutto ciò di cui un lavoratore autonomo ha bisogno per il primo anno: installazione e configurazione, piano Business per 12 mesi (fino a 3 computer, Jarvis sul telefono), Commerciante configurato per la Sua attività e formazione online.',
      vBaliku: ['Installazione e configurazione di Jarvis', 'Piano Business per 12 mesi', 'Jarvis sul telefono', 'Commerciante su misura', 'Formazione online (90 min)'] },
    { id: 'balik-firma', kategoria: 'baliky', nazov: 'Jarvis per l’azienda', cena: 789, ikona: 'pack', balik: { plan: 'pro', mesiacov: 12 },
      kratko: 'Installazione, piano Pro per 12 mesi, 2 computer in più, trasferimento dei dati e formazione del team.',
      popis: 'Jarvis per un’intera piccola azienda per il primo anno: installazione, piano Pro per 12 mesi (IA offline e un’ora di lavoro su misura ogni mese), Jarvis su altri due computer, trasferimento di contatti e dati e formazione del team.',
      vBaliku: ['Installazione e configurazione di Jarvis', 'Piano Pro per 12 mesi', 'Jarvis su 2 computer in più', 'Modello IA offline personale', 'Trasferimento di contatti e dati', 'Formazione online per il team (90 min)'] },

    { id: 'predlzenie', kategoria: 'skryte', nazov: 'Rinnovo della licenza', ikona: 'plan',
      kratko: 'Abbonamento a Jarvis per il periodo successivo.', popis: 'Rinnovo della Sua licenza di Jarvis per un ulteriore periodo secondo il piano.' }
  ],

  /* Odvetvové balíky rozšírení (stránka Pre firmy): moduly + nastavenie pre odbor lacnejšie ako samostatne. */
  odvetvia: [
    { id: 'uctovnictvo', nazov: 'Studio contabile', ikona: 'invoice', mesacne: 19, moduly: ['doklady', 'faktury', 'znalosti'], navyse: 'Scadenze di IVA, acconti e contributi nel Calendario fiscale',
      text: 'I documenti dei clienti dalla posta direttamente in tabelle, fatture con solleciti e risposte secondo le Sue procedure.' },
    { id: 'remeslo', nazov: 'Artigiano e impresa edile', ikona: 'deal', mesacne: 15, moduly: ['faktury', 'hovory'], navyse: 'Foto del cantiere dal telefono direttamente nella commessa',
      text: 'Preventivo, commessa, foto del cantiere, resoconto ore e fattura: tutto nella scheda dello stesso cliente.' },
    { id: 'eshop', nazov: 'E-shop', ikona: 'cart', mesacne: 25, moduly: ['eshop', 'faktury', 'recenzie', 'doklady'], navyse: 'Configurazione del collegamento a Shoptet o WooCommerce inclusa',
      text: 'Ordini dall’e-shop, risposte ai clienti nel Suo stile, recensioni e documenti per il commercialista.' },
    { id: 'salon', nazov: 'Salone e servizi', ikona: 'plan', mesacne: 15, moduly: ['rezervacie', 'recenzie'], navyse: 'Promemoria degli appuntamenti ai clienti',
      text: 'I clienti prenotano da soli, Jarvis ricorda loro l’appuntamento e dopo la visita chiede una recensione.' },
    { id: 'gastro', nazov: 'Ristorazione', ikona: 'pack', mesacne: 15, moduly: ['sklad', 'reporty', 'recenzie'], navyse: 'Ordini ai fornitori via e-mail',
      text: 'Magazzino delle materie prime con avvisi, ordini ai fornitori, riepilogo settimanale dei ricavi e recensioni degli ospiti.' }
  ],

  /* Hlavné časti Jarvisa (stránka Funkcie a úvod). */
  casti: [
    { id: 'ai', nazov: 'Chat IA con tutte le Sue IA', text: 'ChatGPT, Claude e Gemini, con la Sua chiave API, in un’unica finestra, più un modello offline. Jarvis sceglie da solo il modello e il livello di approfondimento della risposta. Fino a 6 attività in parallelo in chat diverse.' },
    { id: 'agent', nazov: 'Lavora al computer per Lei', text: 'Legge e crea file PDF, Word ed Excel, unisce e compila documenti, lavora nel browser con i Suoi accessi e controlla le finestre dei programmi. Prima di inviare, pagare, acquistare o eliminare chiede sempre conferma. Non digita mai le password.' },
    { id: 'posta', nazov: 'Posta con accesso completo', text: 'Gmail e le caselle aziendali in un unico posto. Basta dire «Controllami la posta» e ha un riepilogo con i link; per ogni messaggio una bozza di risposta da inviare con due clic. Le e-mail irrilevanti e non recapitabili si ripuliscono con un solo pulsante.' },
    { id: 'obchodnik', nazov: 'Commerciante', text: 'Ogni 15 minuti legge le caselle aziendali, registra i potenziali clienti in Clienti, prepara una risposta nel Suo stile e ricorda le offerte rimaste senza risposta e i lavori non pagati. Nulla parte in automatico.' },
    { id: 'biznis', nazov: 'Business e clienti', text: 'Ricavi e spese mese per mese, obiettivo mensile, pagamenti in sospeso, stato dei Suoi siti web e dei certificati. Clienti dal primo interesse al pagamento, preventivi in PDF e un database di aziende dal registro slovacco tramite IČO (numero di identificazione dell’impresa).' },
    { id: 'ulohy', nazov: 'Attività, calendario e promemoria', text: 'Una bacheca tutta Sua, in stile Trello, con scadenze, etichette e ripetizioni; un’attività si aggiunge con una frase come «domani alle 9 chiamare il fornitore». Calendario con festività e onomastici, sveglia, timer e promemoria.' },
    { id: 'hlas', nazov: 'Voce e verbali delle riunioni', text: 'Tenga premuto un tasto e detti in qualsiasi finestra: la trascrizione avviene offline, sulla Sua scheda grafica. Registri una riunione o una telefonata e riceverà la trascrizione con l’indicazione di chi ha parlato e un verbale con le attività da svolgere.' },
    { id: 'automatizacia', nazov: 'Automazione', text: 'Pianifichi il lavoro che Jarvis svolge da solo: ogni mattina il riepilogo della posta, il venerdì le fatture dalla posta a Excel, ogni 4 ore il controllo del sito web. Quando serve il Suo consenso, invia una notifica e attende.' },
    { id: 'mobil', nazov: 'Jarvis sul telefono', text: 'Chat, posta, attività e approvazioni sul telefono, tramite una connessione privata e cifrata con il Suo PC. Un compito avviato dal telefono viene portato a termine dal computer anche se blocca il telefono.' },
    { id: 'okno', nazov: 'Tutto in un’unica finestra', text: 'Browser con schede e password, file con anteprime di Word, Excel e PDF, terminale, WhatsApp, Teams e Discord: non occorre mai uscire da Jarvis. Ctrl + K trova qualsiasi cosa, Alt + S crea un ritaglio dello schermo.' },
    { id: 'efaktury', nazov: 'Fatture elettroniche pronte per il 2027', text: 'Controllo, visualizzazione ed emissione di fatture elettroniche secondo la norma europea EN 16931 e Peppol BIS 3.0, tutto offline. Una fattura elettronica allegata a un messaggio di posta si controlla con un clic.' },
    { id: 'sukromie', nazov: 'Privacy e sicurezza', text: 'I dati restano sul Suo computer, le password sono cifrate da Windows e l’IA non le riceve mai. Antivirus e VPN con un clic; Incognito invia alle aziende le richieste di cancellazione dei Suoi dati ai sensi del GDPR.' }
  ],

  /* Appky v Jarvisovi zákazníka (podľa Jarvis\public\mini\catalog.json). Nikdy appky, ktoré má len predajca –
     PERSONAL_APPS v Jarvis\src\lib\funkcie.mjs (napr. Generátor licencií); čo sa zámerne nevypisuje, je v README. */
  appky: [
    { kategoria: 'Ogni giorno', polozky: [
      ['Note', 'Note rapide con ricerca, note fissate in alto e modifica con l’IA'],
      ['Meteo', 'Adesso, ora per ora e per i prossimi 7 giorni nella Sua città'],
      ['Orologio', 'Timer, cronometro, sveglia, Pomodoro, promemoria, conti alla rovescia e orologio mondiale'],
      ['Calcolatrice', 'Calcoli con cronologia, IVA, percentuali, unità di misura e valute secondo la BCE'],
      ['Traduttore', 'Traduzione e revisione di testi con la Sua IA, 12 lingue'],
      ['Radio', 'Radio slovacche e internazionali in diretta, con i preferiti a portata di mano'],
      ['Appunti', 'Ciò che ha copiato, di nuovo con un clic; testi fissati'],
      ['Abitudini', 'Abitudini quotidiane con serie di giorni consecutivi e mappa di tutto l’anno'],
      ['Calendario', 'Il mese con festività e onomastici, eventi con promemoria'],
      ['Dittafono', 'Note vocali trascritte in testo direttamente sul computer'],
      ['Soldi', 'Entrate e spese mese per mese, categorie e abbonamenti'],
      ['Azioni', 'Azioni, ETF e criptovalute: grafico, dati dell’azienda, analisti, notizie, portafoglio in euro e avvisi di prezzo'],
      ['Lettore di articoli', 'Articoli senza pubblicità né pop-up, riassunto con l’IA e lettura ad alta voce'],
      ['Esercizio', 'Allenamento a intervalli: Tabata, HIIT, plank; Jarvis annuncia gli esercizi'],
      ['Date e scadenze', 'Ultimo giorno di un termine di legge, giorni lavorativi, festività e monte ore lavorativo'],
      ['Chi a chi quanto', 'Spese condivise in gita o in una casa per le vacanze: chi invia quanto a chi, con il minor numero di pagamenti'],
      ['Cassaforte', 'Password e note su una bacheca a schede, cifrate AES-256, completamente offline'],
      ['Pacchi', 'Pacchi dalla posta da soli – dove sono, il codice di ritiro e il link di tracciamento (Packeta, SPS, GLS, DPD, posta…)'],
      ['Garanzie', 'Scontrini e certificati di garanzia in un unico posto – Jarvis ricorda la fine della garanzia e prepara il reclamo'],
      ['Smistamento della posta', 'Jarvis smista da solo la posta di tutte le caselle, mette da parte newsletter (notifiche solo da mittenti selezionati), avvisa solo per ciò che conta e la mattina e la sera dà un breve riepilogo – non invia né elimina nulla']
    ] },
    { kategoria: 'Lavoro', polozky: [
      ['Commerciante', 'Potenziali clienti dalle caselle di posta, risposte già pronte e promemoria: a Lei basta inviare'],
      ['Clienti · CRM', 'Commesse dal primo interesse al pagamento, persone e aziende con l’ultimo contatto e il passo successivo'],
      ['Database contatti', 'Aziende e persone con i relativi numeri: da posta, Excel e siti web; dal registro slovacco, tramite IČO, amministratori e ricavi'],
      ['Preventivo', 'Preventivo per il cliente con voci e IVA, in PDF con un clic'],
      ['Crediti', 'Chi Le deve quanto e da quanto tempo è scaduto – per cliente, con CSV per Excel'],
      ['Testi per l’azienda', 'Post, risposte alle recensioni, offerte via e-mail e annunci pubblicitari creati con l’IA'],
      ['Calendario dei post', 'Post per LinkedIn, Facebook, Instagram e TikTok in un calendario – l\'IA scrive un mese in una volta, Jarvis ricorda l\'ora'],
      ['Presentazioni', 'Da un argomento una presentazione PowerPoint pronta con logo e colori dell\'azienda – l\'essenziale sulle diapositive, il discorso nelle note'],
      ['Verbale della riunione', 'Registri una telefonata o una riunione: trascrizione con l’indicazione di chi ha parlato e verbale generato dall’IA con le attività'],
      ['Resoconto ore', 'Cronometro per progetti e clienti, ore × tariffa, resoconto per il cliente e CSV'],
      ['Ore conteggiate', 'Turni e timbrature, ore × paga oraria con sabato, domenica e festività, la paga torna – riepilogo per il capo, CSV e calendario'],
      ['Assistenza', 'Ticket dei clienti con numero, stato e tempo di risposta promesso – Lei risponde via e-mail da Posta e Jarvis inserisce da solo la risposta del cliente nel ticket'],
      ['Persone', 'Ferie, malattia e visite mediche con approvazione, diritto alle ferie con le festività SK e CZ, calendario del team e presenze con riepilogo per la contabilità'],
      ['Wiki', 'Wiki aziendale ad albero – procedure, guide e accordi con versioni, preferiti, blocco e cestino'],
      ['Promemoria assistenza', 'Assistenza e revisioni periodiche dei clienti – Jarvis ricorda la data in tempo e prepara un’e-mail per il cliente nelle Bozze'],
      ['Registro dei viaggi', 'Viaggi in auto per l\'azienda, rifornimenti e consumi, rimborsi di viaggio, revisione, vignetta e assicurazione in tempo – esportazione per il commercialista'],
      ['Calcolatore dello stipendio', 'Stipendio netto, costo del lavoro, lavoro autonomo e stipendio o dividendo secondo le regole del 2026'],
      ['Calendario fiscale', 'Scadenze di IVA, acconti d’imposta, contributi e dichiarazione dei redditi secondo la Sua azienda – spostate al giorno lavorativo, con stima dell’IVA e controllo del fatturato per la soglia IVA'],
      ['Firma e-mail', 'Una bella firma e-mail con logo e contatti – la copia in Gmail, Outlook e Posta'],
      ['Strumenti PDF', 'Unire, dividere, ruotare e riordinare le pagine, immagini in PDF'],
      ['Compressore PDF', 'PDF sotto 1 MB – riduce solo le immagini, il testo resta testo, l’originale non cambia'],
      ['Testo dall’immagine', 'Testo da uno screenshot o da un’immagine, offline in Windows'],
      ['Codici QR', 'QR per link, Wi-Fi e contatti, più il QR di pagamento PAY by square'],
      ['Contatti e tabelle', 'CSV ed Excel: via i duplicati, controllo delle e-mail, filtro, suddivisione'],
      ['Screenshot', 'Screenshot con frecce, riquadri, testo e oscuramento dei dati sensibili'],
      ['Registrazione dello schermo', 'Schermo o finestra in video, con audio e microfono'],
      ['Video e audio', 'Video compresso a una dimensione in MB a scelta, parte ritagliata, audio in MP3, GIF'],
      ['Guardiano delle pagine', 'Tiene d’occhio i siti (bandi, prezzi, annunci) e La avvisa quando qualcosa cambia'],
      ['Control Center – monitoraggio dei siti', 'Funziona tutto quello che ha online? Ogni sito con il suo intervallo, incidenti con la durata dell’interruzione, certificati SSL e audit con istantanee'],
      ['Controllo del sito', 'SEO e aspetti tecnici del sito in pochi secondi, con consigli su cosa correggere'],
      ['Panoramica del sito', 'L’intero sito pagina per pagina: link non funzionanti, errori SEO, sitemap.xml'],
      ['Codice SEO per il sito', 'Titolo, descrizione, condivisione, dati dell’azienda per Google e robots.txt, con anteprima in Google'],
      ['Immagini per il web', 'Ridurre e convertire in WebP o JPEG, anche molte immagini alla volta'],
      ['Favicon e icone', 'Da un logo tutte le icone del sito: favicon.ico, Apple, Android, manifest'],
      ['Colori', 'Tonalità, contrasto secondo WCAG, contagocce e palette salvate']
    ] },
    { kategoria: 'Sviluppo', polozky: [
      ['Tester HTML', 'Incolli l’HTML e vede subito il sito su computer, tablet e telefono, con gli errori in rosso'],
      ['Server · WinSCP', 'File sui Suoi server tramite SFTP, FTP e SCP: caricare, scaricare, modificare'],
      ['Sviluppatore', 'JSON, Base64, URL, hash, UUID, JWT, timestamp e regex'],
      ['Testo', 'Contatore, rimozione degli accenti, slug, maiuscole e minuscole, righe'],
      ['Password', 'Password robuste e frasi facili da ricordare, robustezza della password'],
      ['Confronta testi', 'Che cosa è stato aggiunto e che cosa è sparito tra due versioni di un testo'],
      ['Simboli ed emoji', 'Virgolette, trattini, €, ×, frecce ed emoji da cercare per parola']
    ] },
    { kategoria: 'Computer', polozky: [
      ['Disco', 'Che cosa occupa spazio sul disco, cartella per cartella'],
      ['Velocità di internet', 'Ping, download e upload, cronologia delle misurazioni'],
      ['Ping e Wi-Fi', 'Ping verso il router e internet ogni secondo, cadute del Wi-Fi, segnale e canale'],
      ['Rete e DNS', 'DNS, dominio e-mail (SPF, DKIM, DMARC), certificato SSL, ping, porte'],
      ['Informazioni sul computer', 'Processore, scheda grafica, memoria, dischi, batteria e Windows'],
      ['Programmi in Jarvis', 'Git, Node.js e Ollama direttamente in Jarvis, al posto di applicazioni separate'],
      ['Rinomina in blocco', 'Molti file alla volta: rimozione degli accenti, numerazione, trova e sostituisci, annulla'],
      ['File duplicati', 'File identici in base al contenuto: le copie in più vanno nel Cestino, una resta sempre'],
      ['Tempo al PC', 'Quanto tempo in quale programma, giorno per giorno; con un clic nel Resoconto ore'],
      ['Riordinatore', 'Smista la cartella Download in sottocartelle: non cancella nulla, si può annullare']
    ] },
    { kategoria: 'Apprendimento', polozky: [
      ['Vocaboli', 'Flashcard con ripetizione al momento giusto: l’IA le crea a partire da un testo'],
      ['Dattilografia a dieci dita', 'Velocità e precisione di scrittura su testi in slovacco'],
      ['Enciclopedia', 'Wikipedia in slovacco direttamente in Jarvis, con riassunto e lettura ad alta voce'],
      ['Quiz', 'Quiz creato dall’IA su qualsiasi argomento, anche per la maturità, con spiegazione'],
      ['Allenatore per la maturità', 'Domande dai test ufficiali della maturità di slovacco e inglese, ripasso al momento giusto, le risposte brevi le corregge l\'IA'],
      ['Grafico di funzioni', 'Le funzioni come a scuola: grafico, zeri, intersezioni e tabella dei valori'],
      ['Geografia', 'Bandiere e capitali: quiz sull’Europa e sul mondo intero'],
      ['EduPage', 'Orario scolastico con le supplenze da EduPage direttamente in Jarvis'],
      ['Appunti di scuola', 'Appunti per materia come in Word – si salvano da soli sul computer anche senza internet, non si perde nulla']
    ] },
    { kategoria: 'Giochi', polozky: [
      ['2048', 'Unisca i numeri fino ad arrivare a 2048'], ['Sudoku', 'Tre livelli di difficoltà, note, controllo e tempo'],
      ['Gomoku', 'Cinque in fila contro Jarvis'], ['Memory', 'Trovi le coppie; record per dimensione'],
      ['Snake', 'Il classico Snake, che accelera man mano'], ['Caso', 'Dadi, moneta, numero casuale e divisione in squadre'],
      ['Scacchi', 'Scacchi contro Jarvis su tre livelli'], ['Campo minato', 'Trovi le mine; il primo clic è sempre sicuro'],
      ['Blocchi', 'Blocchi che cadono, con ombra e pezzo di riserva'], ['Solitario', 'Klondike con 1 o 3 carte'],
      ['Forza quattro', 'Quattro in fila contro Jarvis o in due'], ['Slovko', 'Il Wordle slovacco, ogni giorno una parola nuova'],
      ['Arkanoid', 'Racchetta, pallina e mattoncini: 6 livelli']
    ] }
  ],

  otazky: [
    ['Posso prima provare Jarvis?', 'Sì. Scarica Jarvis gratis e per 7 giorni lo usa tutto tranne le estensioni a pagamento – senza chiave di licenza, senza carta e senza impegno. Quando sceglie un piano, inserisce la chiave di licenza nello stesso Jarvis e continua. Se non sceglie un piano, Jarvis si blocca dopo 7 giorni, non paga nulla e i Suoi dati restano nel computer. Ogni estensione a pagamento la può poi provare ancora una volta per 7 giorni al completo direttamente in Jarvis.'],
    ['Su quale computer funziona Jarvis?', 'Su Windows 10 o 11 (64 bit). Consigliamo almeno 16 GB di RAM. Per un modello IA offline personale è adatta una scheda grafica NVIDIA con 12 GB di memoria oppure 32 GB di RAM; prima dell’ordine controllo volentieri il Suo computer.'],
    ['Devo avere un abbonamento a ChatGPT o Claude?', 'No. Jarvis usa la Sua chiave API (Claude, ChatGPT, Gemini e altri servizi), che paga direttamente al fornitore in base all’uso, senza alcun ricarico da parte mia. Funziona anche senza chiave, con un modello offline direttamente sul computer. Se in Jarvis si possa usare anche un abbonamento ChatGPT Plus, Claude Pro o Gemini lo stabiliscono le condizioni del rispettivo fornitore, per questo non lo prometto.'],
    ['Che cosa ricevo esattamente con l’installazione?', 'Jarvis installato e configurato per il Suo lavoro: account AI collegati, posta, calendario e WhatsApp, aziende, prezzi e stile delle risposte impostati, importazione dei contatti, 60 minuti di formazione e 14 giorni di assistenza prioritaria. L’installazione è su richiesta e si paga una volta sola – 99 €. Può anche scaricare e installare Jarvis da solo gratuitamente.'],
    ['Perché si paga ogni mese?', 'Il piano mensile è la licenza d’uso di Jarvis più la sua manutenzione: aggiornamenti continui e nuove funzioni, correzioni, un controllo dopo ogni nuova versione e assistenza in base al piano. Con il pagamento annuale paga 12 mesi al prezzo di 10.'],
    ['Cosa succede se smetto di pagare?', 'La licenza è valida fino all’ultimo giorno pagato. Poi ha 14 giorni di tempo per rinnovarla, prima che Jarvis si blocchi. I Suoi dati restano sul Suo computer e può esportarli in qualsiasi momento.'],
    ['Dove sono i miei dati e chi li vede?', 'Tutto si trova sul Suo computer. Le password sono cifrate da Windows e l’IA non le riceve mai. Il testo che scrive va soltanto al servizio di IA che sceglie Lei; con un modello offline resta sul Suo computer. Quando l’IA cerca qualcosa su Internet, le parole cercate le riceve il motore di ricerca DuckDuckGo o Bing. Io, in quanto venditore, non ho accesso ai Suoi dati; in caso di assistenza da remoto vi accedo soltanto durante la connessione che solo Lei autorizza e che può interrompere in qualsiasi momento.'],
    ['Come si svolge l’installazione?', 'Da solo: scarica il programma di installazione, lo avvia e scrive il Suo nome – bastano pochi minuti. Se ordina da me l’installazione, dopo il pagamento concordiamo la data. L’installazione dura di solito 2–3 ore tramite condivisione dello schermo, nei dintorni di Senec e Bratislava anche di persona. Lei deve solo accedere ai Suoi account – le password non le inserisco io.'],
    ['Posso vedere Jarvis prima di ordinare?', 'Sì – lo scarichi e lo provi gratis per 7 giorni. Se vuole, mi scriva e fissiamo anche una breve videochiamata in cui Le mostro Jarvis dal vivo e rispondo alle Sue domande.'],
    ['Funziona anche su Mac o su telefono?', 'Jarvis funziona su Windows. Sul telefono (iPhone e Android) lo ha tramite una connessione privata con il Suo computer, che deve essere acceso. Per Mac per ora non è disponibile.'],
    ['Jarvis fa qualcosa senza il mio consenso?', 'Le letture e le operazioni ordinarie le esegue subito e Le fa sapere. Prima di inviare un’e-mail, pagare, acquistare, eliminare, pubblicare o confermare qualcosa chiede sempre conferma. Non digita mai le password: l’accesso lo effettua Lei.'],
    ['Quanti computer posso avere?', 'In base al piano: Start 1, Business 3 e Pro 5 computer. Il computer di ogni persona del team è compreso nel prezzo dell’estensione Team e non conta nel piano; Jarvis sul telefono non conta affatto. Su un altro computer Jarvis lo installa da solo; se vuole che lo faccia io, l’installazione costa 99 €.'],
    ['Posso cambiare piano?', 'In qualsiasi momento. Un piano superiore è valido dal pagamento della differenza, uno inferiore dal periodo successivo.'],
    ['Come si paga?', 'Con bonifico bancario secondo l’ordine: basta inquadrare il codice QR SEPA con l’app della Sua banca oppure pagare con l’IBAN. Il piano mensile si paga in anticipo per un mese, quello annuale per 12 mesi. Dopo il pagamento Le invio la chiave di licenza via e-mail. Il pagamento con carta verrà aggiunto prossimamente.'],
    ['Posso recedere dal contratto?', 'Il consumatore può recedere da un contratto concluso a distanza entro 14 giorni senza indicarne il motivo. Se all’ordine chiede che io inizi prima, paga solo la parte proporzionale alla prestazione già fornita e, una volta eseguito integralmente il servizio o iniziata la fornitura del contenuto digitale, il diritto di recesso si estingue. I dettagli sono nelle condizioni di vendita.'],
    ['E se qualcosa non funziona?', 'Dopo ogni aggiornamento Jarvis si controlla da solo e annota gli eventuali errori. Mi scriva e risponderò nei tempi previsti dal Suo piano.']
  ]
};
