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
    { id: 'start', nazov: 'Start', mesacne: 15, pc: 1, pre: 'For one person who wants everything in one window.',
      body: ['All features and 70+ apps', 'The basics of every extension included – e.g. a payment request with a QR code, one-click backup, company checks, service reminders', '1 computer', 'Ongoing updates and new features', 'E-mail support within 2 working days'] },
    { id: 'biznis', nazov: 'Business', mesacne: 29, pc: 3, odporucany: true, pre: 'For sole traders and small businesses that run on e-mail and clients.',
      body: ['Everything in Start', 'Up to 3 computers', 'Jarvis on your phone – setup included', 'Support within 1 working day', 'Remote help once a month', 'Check-up and fine-tuning once a quarter'] },
    { id: 'pro', nazov: 'Pro', mesacne: 49, pc: 5, pre: 'For a company that wants Jarvis tailored to its work.',
      body: ['Everything in Business', 'Up to 5 computers', 'Your own offline AI model – setup included', '1 hour of custom work every month', 'Support within 4 hours on working days, including by phone', 'New features before everyone else'] }
  ],
  porovnanie: [
    ['All features and 70+ apps', true, true, true],
    ['The basics of every extension (payment request with QR, documents added by hand, 10 company documents, backup, QR for reviews, company check, 2 document templates, service reminders)', true, true, true],
    ['Number of computers', '1', '3', '5'],
    ['Updates and new features', true, true, true],
    ['E-mail support', 'within 2 working days', 'within 1 working day', 'within 4 hours'],
    ['Phone support', false, false, true],
    ['Remote help via screen sharing', false, '1× a month', 'as needed'],
    ['Jarvis on your phone (setup)', '59 €', 'included', 'included'],
    ['Your own offline AI model (setup)', '149 €', '149 €', 'included'],
    ['Jarvis check-up and fine-tuning', false, 'once a quarter', 'once a month'],
    ['Custom work', false, false, '1 hour a month'],
    ['New features earlier (preview versions)', false, false, true]
  ],
  instalaciaObsahuje: [
    'Installing Jarvis on your computer – remotely, or in person around Senec and Bratislava',
    'Connecting your AI API keys (for example Claude, ChatGPT or Gemini)',
    'Connecting your mail – all your mailboxes, your calendar and WhatsApp',
    'Setting Jarvis up around your work: menu, companies, prices, signature and reply style',
    'Importing contacts from one source (Excel, Outlook or your phone)',
    '60 minutes of training until you know where everything is',
    '14 days of priority help after installation',
    'Licence for your first computer'
  ],

  /* Obchod. kategoria: plany | doplnky | sluzby | baliky. cena = jednorazovo; plán má cenu z plany[]. */
  kategorie: [
    { id: 'plany', nazov: 'Installation and plans' },
    { id: 'doplnky', nazov: 'Add-ons' },
    { id: 'rozsirenia', nazov: 'Business extensions' },
    { id: 'sluzby', nazov: 'Services' },
    { id: 'baliky', nazov: 'Bundles' }
  ],
  produkty: [
    { id: 'instalacia', kategoria: 'plany', nazov: 'Jarvis installation and setup', cena: 99, ikona: 'install',
      kratko: 'Jarvis installed and set up for your work. On request – you can also download and install it yourself.',
      popis: 'I install Jarvis and set it up so that you use it for real work from day one – not just to try it out. We connect your AI accounts, mail and calendar, set up your companies, prices and reply style, and within an hour I show you everything that matters.',
      obsahuje: 'instalacia', poznamka: 'You pay once. Along with the installation you choose a monthly or yearly plan.' },
    { id: 'plan-start', kategoria: 'plany', plan: 'start', nazov: 'Start plan', ikona: 'plan',
      kratko: '1 computer, all features, updates and e-mail support.',
      popis: 'The whole of Jarvis with all its features, for one person on one computer. Updates and new features arrive by themselves, and I answer questions by e-mail within 2 working days.' },
    { id: 'plan-biznis', kategoria: 'plany', plan: 'biznis', nazov: 'Business plan', ikona: 'plan',
      kratko: 'Up to 3 computers, Jarvis on your phone and faster support.',
      popis: 'For a sole trader or a small company: Jarvis on up to three computers, on your phone (setup included), support within one working day, remote help once a month and a quarterly check that everything is running as it should.' },
    { id: 'plan-pro', kategoria: 'plany', plan: 'pro', nazov: 'Pro plan', ikona: 'plan',
      kratko: 'Up to 5 computers, offline AI, one hour of custom work a month.',
      popis: 'Jarvis tailored to your company: up to five computers, your own offline AI model with setup included, one hour of custom work every month (a new feature, automation, integration) and support within 4 hours on working days, including by phone.' },

    { id: 'dalsi-pc', kategoria: 'doplnky', nazov: 'Jarvis on another computer', cena: 99, ikona: 'pc', mnozstvo: true,
      kratko: 'Installation and setup on another computer within your plan.',
      popis: 'I install Jarvis on another computer in your company and connect that person’s accounts to it. The number of computers is set by your plan (Start 1, Business 3, Pro 5); when you need more, a higher plan is all it takes. The computer of each person in the team is included in the price of the Team extension and does not count towards the plan.' },
    { id: 'mobil', kategoria: 'doplnky', nazov: 'Jarvis on your phone', cena: 59, ikona: 'phone', vCene: ['biznis', 'pro'],
      kratko: 'The whole of Jarvis on your phone, over a private encrypted connection to your PC.',
      popis: 'Jarvis on iPhone and Android: chat, mail, tasks, an overview of your day, yes/no approvals and notifications. The connection runs over a private encrypted network between your phone and your computer – nobody can see it from the internet. A task started from your phone runs on the PC to the end, even if you lock the phone.',
      poznamka: 'In the Business and Pro plans, setup is included. The computer must be switched on.' },
    { id: 'offline-ai', kategoria: 'doplnky', nazov: 'Your own offline AI model', cena: 149, ikona: 'chip', vCene: ['pro'],
      kratko: 'AI that runs only on your own computer. What you write to it stays there.',
      popis: 'I install and fine-tune a language model that runs right on your graphics card. Jarvis uses it for sensitive matters (mail, contracts, company figures) and as a fallback when there is no internet or subscription. Only the words it looks up on the web go to the internet. Before you order, I’ll check whether your computer can handle it.',
      poznamka: 'Recommended: an NVIDIA graphics card with 12 GB of memory, or 32 GB of RAM. Included in the Pro plan.' },
    { id: 'obchodnik', kategoria: 'doplnky', nazov: 'Custom Salesman', cena: 149, ikona: 'deal',
      kratko: 'Leads from your mailboxes, replies in your style and payment reminders.',
      popis: 'I set up Salesman for your business: what you sell, what your prices are, how you reply and what the next step is. Jarvis then reads your business mailboxes every 15 minutes, adds leads to Clients, prepares a reply for your approval and reminds you of unanswered quotes and unpaid work.' },
    { id: 'prenos-dat', kategoria: 'doplnky', nazov: 'Contact and data transfer', cena: 79, ikona: 'import',
      kratko: 'Contacts and clients from several sources – Excel, an old CRM, Outlook, your phone.',
      popis: 'I move your contacts, clients and notes from several sources into Jarvis, merge duplicates, check e-mail addresses and add data from the business register to companies by company ID (IČO).' },
    { id: 'hlas', kategoria: 'doplnky', nazov: 'Custom voice and dictation', cena: 49, ikona: 'mic',
      kratko: 'Microphone, your own dictionary of names and terms, keyboard shortcuts.',
      popis: 'I set up dictation so that it understands your work: a dictionary of your clients’ names, products and specialist terms, keys for dictating into any window, and translation into English. Transcription runs offline on your computer.' },
    { id: 'automatizacia', kategoria: 'doplnky', nazov: 'Custom automation', cena: 149, ikona: 'auto', mnozstvo: true,
      kratko: 'One repetitive job that Jarvis does on its own – e.g. invoices from your mail into Excel.',
      popis: 'We pick one thing you do over and over, and Jarvis will do it by itself at the set time: invoices from your mail into a spreadsheet, a morning summary of mail and tasks, a check of your website and online shop, a weekly summary of revenue. It always asks before sending or paying.' },
    { id: 'odoo', kategoria: 'doplnky', nazov: 'Odoo integration', cena: 290, ikona: 'link',
      kratko: 'Jarvis reads from and writes to your Odoo – orders, contacts, invoices.',
      popis: 'I connect Jarvis to your Odoo through the API: it looks up an order or an invoice, records a new contact or task and prepares an overview. The basic integration covers up to 5 types of records; a larger scope we’ll agree in advance.' },
    { id: 'prepojenie', kategoria: 'doplnky', nazov: 'Integration with your system', cena: 190, ikona: 'link',
      kratko: 'Pohoda, Money S3, SuperFaktúra, PrestaShop, Shopify, Google Workspace or Microsoft 365.',
      popis: 'I connect Jarvis with the system your company already uses – an accounting program (Pohoda, Money S3), invoicing (SuperFaktúra), an e-shop (PrestaShop, Shopify – for WooCommerce and Shoptet there is the E-shop connection extension) or Google Workspace or Microsoft 365. Jarvis reads from it and writes to it. The price covers a basic connection of one system; a larger scope is agreed in advance.' },
    { id: 'postupy', kategoria: 'doplnky', nazov: 'Company procedures', cena: 149, ikona: 'auto',
      kratko: '5 procedures of the “when a complaint comes in, do this” kind – Jarvis follows them step by step.',
      popis: 'Together we write down five things that are always done the same way in your company (a complaint, a new customer, a materials order, a quote, the month-end close), and I set them up as procedures in Jarvis. When you say “a complaint has come in”, Jarvis follows your own process exactly.' },
    { id: 'vzhlad', kategoria: 'doplnky', nazov: 'Company branding', cena: 99, ikona: 'palette',
      kratko: 'Your company’s logo, colours and name in Jarvis.',
      popis: 'Jarvis in your company’s colours, with your logo and name (“Jarvis · Sova Cafe”), a greeting for your employees and a company signature in replies.' },

    /* Rozšírenia pre firmy: mesačne ku plánu, platia spolu s licenciou (v kľúči pole m). pripravujeme = zatiaľ sa nedá kúpiť.
       zaklad = čo z rozšírenia má každý plán zadarmo (Jarvis 3.117: ľahká verzia v každom Jarvisovi, rozšírenie pridá zvyšok). */
    { id: 'modul-reporty', modul: 'reporty', kategoria: 'rozsirenia', nazov: 'Owner overview', mesacne: 5, ikona: 'chart', snimka: 'modul_prehlad',
      zaklad: 'the This week card in Business with sales, unpaid invoices and new leads, and for every job its sales and hours worked.',
      kratko: 'A summary of your company every Monday and the profitability of every job – what it earned after costs.',
      popis: 'Every Monday morning you get a summary of your company: revenue and expenses compared with last week and last month, new leads, quotes in play, what is waiting to be paid and which tasks are overdue. At the end of the month a closing report as a PDF, which you can send to your partner or your accountant. Plus When the money runs out: the account balance in 30, 60 and 90 days by the due dates of invoices, documents, regular payments and contracts, and a warning if it would drop below zero. Job profitability: for every job, the revenue from invoices, hours worked from the Timesheet, material from stock and the documents and costs you assign to it – profit, margin and earnings per hour, so you can see which jobs pay off.' },
    { id: 'modul-hovory', modul: 'hovory', kategoria: 'rozsirenia', nazov: 'Calls and meetings to CRM', mesacne: 9, ikona: 'phonecall', snimka: 'modul_hovory_navrh',
      zaklad: 'Meeting minutes – recording, transcript and summary.',
      kratko: 'A recorded call or meeting → transcript, summary and tasks straight to the client.',
      popis: 'Record a call with a customer or a meeting, and Jarvis turns it into a transcript showing who said what, a short summary and tasks. It files everything under the right client and puts the tasks on your board. Transcription runs offline on your computer.' },
    { id: 'modul-faktury', modul: 'faktury', kategoria: 'rozsirenia', nazov: 'Invoices and reminders', mesacne: 9, ikona: 'invoice', snimka: 'modul_faktury',
      zaklad: 'a payment request with a PAY by square QR code and a text for the customer.',
      kratko: 'Invoices with a QR code and card payment, e-invoices via Peppol, quotes with an Accept button and payments matched automatically.',
      popis: 'You issue an invoice with a QR code for payment right from the customer’s card – with numbering, a PDF and also as a Peppol e-invoice for the mandatory e-invoicing from 2027. You send it by e-mail in one click, it is recorded in Business and Jarvis watches the due date: 3 and 14 days after it, it prepares a reminder that you just check and send. E-invoices via Peppol: with an account at a digital postman (a Peppol access point using the Slovak SAPI-SK standard), Jarvis sends the invoice straight into the customer’s system and takes over e-invoices from your suppliers into Documents by itself. Card payment: with your own Stripe account, every invoice e-mail also carries a link to pay by card, and once paid, the invoice marks itself as paid. Bank payments: the statement from internet banking (XML or CSV, automatically with Fio banka) is matched with invoices and documents by the variable symbol and the amount – and the bank’s e-mail notifications of incoming payments are matched automatically every half hour (only verified messages from the bank). Quote with an Accept button: you send a quote as a link, the customer accepts it in one click and a job is created in Clients, with an advance invoice if you like. Recurring invoices (hosting, a service contract, rent) are issued by themselves every month, quarter or year, you settle a paid advance invoice in one click and issue a credit note to an invoice. For each month it prepares an export for your accountant to POHODA or Money S3. It works for VAT payers and non-payers alike.' },
    { id: 'modul-doklady', modul: 'doklady', kategoria: 'rozsirenia', nazov: 'Documents from mail', mesacne: 9, ikona: 'mail', snimka: 'modul_doklady',
      zaklad: 'a document added by hand (PDF or photo) – Jarvis reads the supplier, the amount and the due date and records it in Business.',
      kratko: 'Invoices and receipts from your mail and your phone, into a spreadsheet for your accountant.',
      popis: 'Once a day Jarvis finds received invoices and e-invoices in your mail, reads even a photographed receipt and writes out the supplier, the amount, VAT, the due date, the IBAN and the variable symbol. You just check the details and record them as expenses in one click; what needs paying you pay with the QR code on your phone. At the end of the month it prepares a package for your accountant – a table for Excel and all documents in one ZIP file, or a file to import into POHODA or Money S3. Documents that are due you pay all at once with a SEPA bulk payment that you just upload to internet banking.' },
    { id: 'modul-znalosti', modul: 'znalosti', kategoria: 'rozsirenia', nazov: 'Company knowledge', mesacne: 9, ikona: 'book',
      zaklad: 'up to 10 documents and questions about them in the Company knowledge app.',
      kratko: 'Jarvis learns your price lists, procedures and contracts and answers from them.',
      popis: 'You give Jarvis your company documents – price lists, procedures, contracts, answers to frequently asked questions – and it answers from them, with a link to the source. A new person in the company asks Jarvis instead of you, and the answers always follow the current price list.' },
    { id: 'modul-sukromie', modul: 'sukromie', kategoria: 'rozsirenia', nazov: 'Private mode', mesacne: 9, ikona: 'lock',
      zaklad: 'a backup of all Jarvis data with one click into a folder, onto a USB stick or a NAS.',
      kratko: 'Mail and clients only through offline AI, a log and backups to a company drive.',
      popis: 'For companies with sensitive data: mail, clients and contracts go only to the AI model on your computer, never to the cloud. When this AI wants to look something up on the internet, it asks first and shows the exact words that would leave. The Log shows who did what, and your data is backed up encrypted every day to a company drive or NAS. Requires the offline AI model.' },
    { id: 'modul-recenzie', modul: 'recenzie', kategoria: 'rozsirenia', nazov: 'Reviews and reputation', mesacne: 5, ikona: 'star',
      zaklad: 'the link and QR code for a Google review, reviews added by hand, a suggested reply to them and a review request by e-mail.',
      kratko: 'Google review monitoring and replies in your style, NFC cards for new reviews.',
      popis: 'Jarvis watches new reviews of your company on Google, speaks up about a bad one and prepares a reply in your style. A few days after an invoice is paid it prepares a review request for the customer in Drafts – for each at most once a year. Plus the ťukni NFC cards for the counter – the customer taps the phone and writes a review right away.' },
    /* Jarvis 3.118: druhá várka – Preverenie firmy, Dokumenty zo šablón, Hromadné maily, Tendre a dotácie; Sklad hotový */
    { id: 'modul-preverenie', modul: 'preverenie', kategoria: 'rozsirenia', nazov: 'Company check', mesacne: 5, ikona: 'shield',
      zaklad: 'one company checked in full by its company ID or name – 21 sources from the business register to sanctions lists, a traffic light and a score with reasons.',
      kratko: 'Weekly watch of your clients and suppliers, a whole list of company IDs at once and the companies of one person with a traffic light.',
      popis: 'Before a deal you enter the company ID or the name of the company and Jarvis goes through 21 sources – from the business register and financial statements through the debtors of the tax office, the Social Insurance Agency and the health insurers Dôvera and Union to bankruptcies, liens and sanctions lists. It also warns you about VAT payers with a reason to cancel their registration, whose VAT you would be liable for, and sums up the result in a traffic light and a score from 0 to 100 with reasons. With the extension it checks all your clients and suppliers again every week by itself and lets you know when one appears among debtors or in bankruptcy. It also checks a whole list of company IDs at once, up to 200 companies: a traffic light, a score and the reasons for each, and the result as a table for Excel. With one click it also checks the companies in which a person acts according to the business register, up to 25 at once.' },
    { id: 'modul-sablony', modul: 'sablony', kategoria: 'rozsirenia', nazov: 'Documents from templates', mesacne: 5, ikona: 'invoice',
      zaklad: 'two of your own Word templates filled from Clients and the register of companies – Word and PDF.',
      kratko: 'Contracts, protocols and orders from your Word templates in one click.',
      popis: 'In your Word document you write fields such as {{firma}}, {{ico}} or {{adresa}} and Jarvis fills it in from the client’s card, the register of companies and your company details – a finished Word file and PDF. The extension adds any number of templates and one document for several clients at once.' },
    { id: 'modul-hromadne', modul: 'hromadne', kategoria: 'rozsirenia', nazov: 'Bulk e-mails to clients', mesacne: 9, ikona: 'mail',
      kratko: 'One e-mail to the clients you choose, each with their name – into Drafts or slowly from your mailbox.',
      popis: 'You write one e-mail (with the help of AI if you like) and Jarvis prepares it for every chosen client with their name and company – into Drafts for checking, or sends it slowly from your mailbox so that nobody marks it as spam. It adds an unsubscribe line under every e-mail and handles the reply “unsubscribe” by itself.' },
    { id: 'modul-tendre', modul: 'tendre', kategoria: 'rozsirenia', nazov: 'Tenders and grants', mesacne: 9, ikona: 'deal',
      kratko: 'Every morning new public tenders and calls for grants that match what you do.',
      popis: 'You write what your company does and every morning Jarvis goes through the new tenders of Slovak buyers in the EU journal (TED) and the new calls for grants (Eurofondy, MIRRI, SBA). What fits, it shows with the deadline and the value and lets you know.' },
    { id: 'modul-sklad', modul: 'sklad', kategoria: 'rozsirenia', nazov: 'Stock and orders', mesacne: 9, ikona: 'pack',
      kratko: 'Simple stock-keeping, low-stock alerts and ordering in one click.',
      popis: 'Simple stock-keeping without a complicated system: goods and materials, receipts, issues and stock counts with a history, minimum stock levels and an alert when something is running low. Jarvis prepares the order to your supplier as an e-mail that you just send, and after delivery it puts the goods into stock in one click. You upload a list from Excel at once.' },
    /* Jarvis 3.119: GDPR pre firmu a Prepojenie s e-shopom */
    { id: 'modul-gdpr', modul: 'gdpr', kategoria: 'rozsirenia', nazov: 'GDPR for business', mesacne: 5, ikona: 'lock',
      zaklad: 'information for customers about the processing of personal data and a consent to processing – filled in with your company’s details as a PDF.',
      kratko: 'Records of processing, people’s requests with the deadline watched, consents and breaches.',
      popis: 'Everything a small company needs for GDPR in one place: records of processing of personal data from templates (customers, employees, newsletter, cameras), people’s requests about their data with the one-month deadline watched and the answer in Drafts, a register of consents, data breaches with the 72 hours to report them and documents with your company’s details – information for customers, consent, a processor agreement and an employee instruction.' },
    { id: 'modul-eshop', modul: 'eshop', kategoria: 'rozsirenia', nazov: 'E-shop connection', mesacne: 9, ikona: 'cart',
      kratko: 'Orders from WooCommerce or Shoptet go by themselves into clients, invoices and stock.',
      popis: 'Every 30 minutes Jarvis looks into your e-shop on WooCommerce or Shoptet and processes the new orders by itself: it records the customer in Clients, issues the invoice (if the e-shop does not already), takes the goods out of stock by their code and records the sale in Business. A read-only key is enough – Jarvis writes nothing into the e-shop.' },
    /* Jarvis 3.120: Tím a Rezervácie online hotové (Jarvis Brána na stiahnut.apoliak.sk), nové Zmluvy a poistky a AI asistent na web */
    { id: 'modul-tim', modul: 'tim', kategoria: 'rozsirenia', nazov: 'Team', mesacne: 5, zaCloveka: true, mnozstvo: true, ikona: 'team',
      kratko: 'Shared clients, tasks and notes for everyone in the company.',
      popis: 'Clients, tasks and notes shared by the whole company: who is in charge of which job, what is done and what is overdue. You invite colleagues with an invitation, each has their own role and sees only what you allow, and a change on one computer shows up on the others within half a minute; when two people change the same thing, the newer change wins. Only what is meant for the team is shared – Clients, the Team board in Tasks and notes marked for the team; private notes stay yours. The data travel through the Jarvis server encrypted with keys only your team has – the server cannot read them, and whoever leaves the team no longer sees new changes. You pay for each person in the team. The computer of each person in the team is included in the price of the Team extension and does not count towards the number of computers in your plan.' },
    { id: 'modul-rezervacie', modul: 'rezervacie', kategoria: 'rozsirenia', nazov: 'Online bookings', mesacne: 15, ikona: 'plan',
      kratko: 'A booking system for your customers – appointments in the Jarvis calendar, a waiting list, statistics.',
      popis: 'Your customers book an appointment themselves on your booking page (salon, service, consultancy, courses) – they choose the service, the person or room, the day and time from the free slots in your Calendar. The appointment is entered into the Jarvis Calendar and the customer into Clients by itself, the customer gets a confirmation by e-mail from your mailbox and a reminder before the appointment, and can move or cancel it with the link in the confirmation. When everything is full, they join the waiting list and get an e-mail when a slot frees up. For each service you set a break before and after it; in Jarvis you see the day by person, who came and who did not, each client’s history and revenue statistics. After the visit, Jarvis asks the customer for a review on Google. The page is in 10 languages, in your company’s colour, and works even when your computer is off. You can put the link on your website, your Google profile or Instagram.' },
    { id: 'modul-zmluvy', modul: 'zmluvy', kategoria: 'rozsirenia', nazov: 'Contracts and insurance', mesacne: 5, ikona: 'contract',
      zaklad: '5 contracts and insurance policies with their notice deadline and a reminder.',
      kratko: 'Rent, insurance, energy and leasing with notice deadlines – Jarvis reminds you in good time.',
      popis: 'All of your company’s contracts in one place – rent, insurance, energy, leasing, phones and services. Jarvis knows how long they run, when they renew by themselves and by when the notice has to be sent, and reminds you ahead of time, a week and a day before. It prepares the notice as a letter in PDF, reads the other party, the amount and the dates from a contract in PDF by itself and counts the regular payments into the When the money runs out overview. The extension adds an unlimited number of contracts, reading contracts with AI and the notice in PDF.' },
    { id: 'modul-asistent', modul: 'asistent', kategoria: 'rozsirenia', nazov: 'AI assistant for your website', mesacne: 15, ikona: 'chat',
      zaklad: 'a chat window on your website with a contact form – enquiries go straight into Clients.',
      kratko: 'A chat window on your website that answers customers from your price lists and documents.',
      popis: 'You insert one line of code into your website (WordPress, Wix, Shoptet or your own site) and a chat window in your company’s colour appears in the bottom right corner. Visitors are answered by your Jarvis – only from what you allow it: services, prices, opening hours and selected documents from Company knowledge. When it does not know the answer or your computer is off, it offers a contact form and the enquiry goes straight into Clients. Answers go through your own API key or an offline model, and you see every question and answer in Jarvis.' },

    /* Jarvis 3.151 (Alex 13. 11. 2026: „tie letenky to bude za nejaký príplatok … dobre naceň“): 50 € ročne ako Going Premium;
       3.179.84: ceny všetkých aeroliniek z Aviasales Data API cez Bránu – Ryanair, Wizz Air, Google a Invia automatické sťahovanie
       v predávanom Jarvisovi zakazujú; ubytovanie a zájazdy sú odkazy, počasie z NASA POWER */
    { id: 'modul-letenky', modul: 'letenky', kategoria: 'rozsirenia', nazov: 'Flights + getaways', mesacne: 5, ikona: 'plane',
      zaklad: 'the cheapest return flights of all airlines from one airport – the ten cheapest destinations.',
      kratko: 'Cheap flights of all airlines from four airports at once, more dates, the weather and a price watcher.',
      popis: 'You enter the period, how many nights you want to stay and the highest price – Jarvis goes through the fares of all airlines from Bratislava, Vienna, Košice and Budapest and shows the cheapest return flights with departure times as well as the other airlines on the same route. The prices come from searches on Aviasales over the last two days, so they may change – Aviasales shows you the exact price and lets you buy. For every destination there are more dates, the weather in that month, a photo of the place and a link to accommodation for exactly the days of the flight; Jarvis opens package holidays with flight, hotel and meals for you on Invia.sk. The price watcher checks your search every 3 hours and lets you know with a notification when a cheaper flight appears. Included in every Jarvis: one airport and the ten cheapest destinations.' },

    /* Jarvis 3.179.83 (Alex 11.–12. 12. 2026: „… a že by ten offline model vedel spravovať socialne siete daným firmám“, „nech to
       zarába“): Klipy na siete a zverejňovanie na siete každej firmy – 15 € ako Rezervácie online; AI strih ostáva v každom Jarvise */
    { id: 'modul-siete', modul: 'siete', kategoria: 'rozsirenia', nazov: 'Social media', mesacne: 15, ikona: 'chart',
      zaklad: 'Video editing by its text – a deleted sentence disappears from the video, “um” and silence are removed, subtitles word by word in the company’s colors and a format for each network',
      kratko: 'Facebook, Instagram, LinkedIn and YouTube of each company separately – Jarvis publishes approved posts by itself at their scheduled time',
      popis: 'Short subtitled clips from a long video, and posts that Jarvis publishes by itself on Facebook, Instagram, LinkedIn and YouTube for each company separately – the offline model or a connected AI service proposes the plan and the texts. In Statistics you see the reactions, likes, comments, shares and views of published posts straight from Facebook, Instagram and YouTube – each network separately, as the network gives them; LinkedIn does not give them without its approval.',
      poznamka: 'To connect the networks you need your own free developer apps from Meta and LinkedIn (the LinkedIn one requires a company page on LinkedIn) and Google set up in Jarvis – the guide is in Jarvis. Facebook: a page you manage; Instagram: a professional account linked to the page; LinkedIn: for now only a personal profile, the sign-in lasts 60 days; TikTok not yet. A post goes out when Jarvis is running at its scheduled time.' },

    { id: 'appka', kategoria: 'sluzby', nazov: 'Custom app in Jarvis', cena: 490, ikona: 'app',
      kratko: 'A small app made exactly for your business – a register, a calculator, a form.',
      popis: 'I’ll program the app that is missing in your business and add it to Jarvis: a register (e.g. of jobs, cars, inspections), a price calculator, an order form or an overview. The price is for a small app; a larger one we’ll agree in advance.' },
    { id: 'hodina', kategoria: 'sluzby', nazov: 'One hour of custom work', cena: 45, ikona: 'clock', mnozstvo: true,
      kratko: 'A change, a new feature, an integration or help – billed by the hour.',
      popis: 'One hour of my work on your Jarvis: adjusting its behaviour, a new feature, a connection to a service you use, or help with anything around Jarvis.' },
    { id: 'balik-5h', kategoria: 'sluzby', nazov: '5-hour work bundle', cena: 199, ikona: 'clock',
      kratko: '5 hours of custom work at a better price, valid for 6 months.',
      popis: 'Five hours of custom work that you draw on gradually over 6 months. Compared with buying single hours, you save 26 €.' },
    { id: 'skolenie', kategoria: 'sluzby', nazov: 'Online team training', cena: 89, ikona: 'team',
      kratko: '90 minutes for the people in your company, up to 6 participants.',
      popis: 'Online training for your team: how to ask Jarvis, how to work with mail, tasks and clients, and what to do when something doesn’t work. Up to 6 participants, 90 minutes, with a recording.' },
    { id: 'prenos-pc', kategoria: 'sluzby', nazov: 'Jarvis transfer to a new computer', cena: 79, ikona: 'move',
      kratko: 'A new computer, the same Jarvis – with all your data and logins.',
      popis: 'Buying a new computer? I’ll move Jarvis along with all its data, history and settings, connect your accounts and check that everything works as before.' },
    /* 4. 12. 2026 skrytá (návrh na zárobok, Alex: „Áno, TOP 5“): sľub „do 2 hodín“ sa pri hodine Alexovho času týždenne
       a maturite nedá dodržať – v obchode sa neukazuje, kým ju Alex znova nezapne (kategoria 'sluzby') */
    { id: 'expres', kategoria: 'skryte', nazov: 'Express help within 2 hours', cena: 39, ikona: 'bolt',
      kratko: 'When it’s urgent: I’ll get back to you within 2 hours on a working day.',
      popis: 'One-off help for when it can’t wait: I’ll get back to you within 2 hours on a working day between 8:00 and 18:00, and we’ll sort it out over screen sharing.' },

    { id: 'balik-zivnostnik', kategoria: 'baliky', nazov: 'Jarvis for sole traders', cena: 498, ikona: 'pack', balik: { plan: 'biznis', mesiacov: 12 },
      kratko: 'Installation, the Business plan for 12 months, a Custom Salesman and training.',
      popis: 'Everything a sole trader needs for the first year: installation and setup, the Business plan for 12 months (up to 3 computers, Jarvis on your phone), a Salesman set up for your business and online training.',
      vBaliku: ['Jarvis installation and setup', 'Business plan for 12 months', 'Jarvis on your phone', 'Custom Salesman', 'Online training (90 min)'] },
    { id: 'balik-firma', kategoria: 'baliky', nazov: 'Jarvis for companies', cena: 789, ikona: 'pack', balik: { plan: 'pro', mesiacov: 12 },
      kratko: 'Installation, the Pro plan for 12 months, 2 more computers, data transfer and team training.',
      popis: 'Jarvis for a whole small company for the first year: installation, the Pro plan for 12 months (offline AI and one hour of custom work every month), Jarvis on two more computers, contact and data transfer, and team training.',
      vBaliku: ['Jarvis installation and setup', 'Pro plan for 12 months', 'Jarvis on 2 more computers', 'Your own offline AI model', 'Contact and data transfer', 'Online team training (90 min)'] },

    { id: 'predlzenie', kategoria: 'skryte', nazov: 'Licence renewal', ikona: 'plan',
      kratko: 'Jarvis subscription for the next period.', popis: 'Extension of your Jarvis licence for another period, according to your plan.' }
  ],

  /* Odvetvové balíky rozšírení (stránka Pre firmy): moduly + nastavenie pre odbor lacnejšie ako samostatne. */
  odvetvia: [
    { id: 'uctovnictvo', nazov: 'Accounting firm', ikona: 'invoice', mesacne: 19, moduly: ['doklady', 'faktury', 'znalosti'], navyse: 'VAT, tax advance and contribution deadlines in the Tax calendar',
      text: 'Client documents from mail straight into spreadsheets, invoices with reminders and replies that follow your procedures.' },
    { id: 'remeslo', nazov: 'Tradesperson and construction firm', ikona: 'deal', mesacne: 15, moduly: ['faktury', 'hovory'], navyse: 'Site photos from your phone attached to a job',
      text: 'A quote, a job, site photos, a timesheet and an invoice – all together under one customer.' },
    { id: 'eshop', nazov: 'E-shop', ikona: 'cart', mesacne: 25, moduly: ['eshop', 'faktury', 'recenzie', 'doklady'], navyse: 'Setting up the Shoptet or WooCommerce connection included',
      text: 'Orders from your online shop, replies to customers in your style, reviews and documents for your accountant.' },
    { id: 'salon', nazov: 'Salon and services', ikona: 'plan', mesacne: 15, moduly: ['rezervacie', 'recenzie'], navyse: 'Appointment reminders for clients',
      text: 'Customers book by themselves, Jarvis reminds them of their appointment and asks for a review after the visit.' },
    { id: 'gastro', nazov: 'Hospitality', ikona: 'pack', mesacne: 15, moduly: ['sklad', 'reporty', 'recenzie'], navyse: 'Orders to suppliers by e-mail',
      text: 'Ingredient stock with alerts, orders to suppliers, a weekly revenue overview and guest reviews.' }
  ],

  /* Hlavné časti Jarvisa (stránka Funkcie a úvod). */
  casti: [
    { id: 'ai', nazov: 'AI chat with all your AIs', text: 'ChatGPT, Claude and Gemini through your own API key in a single window, plus an offline model. Jarvis chooses the model and the depth of the answer by itself. Up to 6 tasks at once in different chats.' },
    { id: 'agent', nazov: 'Does the work on your computer', text: 'Reads and creates PDF, Word and Excel files, merges and fills in documents, works in the browser with your logins and operates program windows. It always asks before sending, paying, buying or deleting anything. It never types passwords.' },
    { id: 'posta', nazov: 'Mail with full access', text: 'Gmail and your business mailboxes in one place. Say “check my mail” and you get a summary with links; for every message there is a draft reply that you send in two clicks. Unimportant and undeliverable e-mails are cleared away with one button.' },
    { id: 'obchodnik', nazov: 'Salesman', text: 'Every 15 minutes it reads your business mailboxes, adds leads to Clients, prepares a reply in your style and reminds you of unanswered quotes and unpaid work. Nothing is sent on its own.' },
    { id: 'biznis', nazov: 'Business and clients', text: 'Revenue and expenses by month, a monthly goal, what is waiting to be paid, and the status of your websites and certificates. Clients from first interest to payment, price quotes as PDF and a database of companies from the business register by company ID (IČO).' },
    { id: 'ulohy', nazov: 'Tasks, calendar and reminders', text: 'Your own Trello-style board with due dates, labels and repeating tasks. Add a task with one sentence: “call the supplier tomorrow at 9”. A calendar with public holidays and name days, an alarm clock, a timer and reminders.' },
    { id: 'hlas', nazov: 'Voice and meeting minutes', text: 'Hold a key and dictate into any window – transcription runs offline on your graphics card. Record a meeting or a call and you get a transcript showing who spoke, plus minutes with tasks.' },
    { id: 'automatizacia', nazov: 'Automation', text: 'Schedule work that Jarvis does on its own: a mail summary every morning, invoices from your mail into Excel on Fridays, a website check every 4 hours. When it needs your approval, it sends a notification and waits.' },
    { id: 'mobil', nazov: 'Jarvis on your phone', text: 'Chat, mail, tasks and approvals on your phone over a private encrypted connection to your PC. A task started from your phone runs to the end on your computer, even if you lock the phone.' },
    { id: 'okno', nazov: 'Everything in one window', text: 'A browser with tabs and passwords, files with previews of Word, Excel and PDF, a terminal, WhatsApp, Teams and Discord – there is no need to leave Jarvis. Ctrl + K finds anything, Alt + S takes a screen snip.' },
    { id: 'efaktury', nazov: 'E-invoices ready for 2027', text: 'Checking, viewing and issuing e-invoices to the European standard EN 16931 and Peppol BIS 3.0, all offline. You can check an e-invoice from a mail attachment with one click.' },
    { id: 'sukromie', nazov: 'Privacy and security', text: 'Your data stays on your computer, Windows encrypts your passwords and the AI never receives them. Antivirus and VPN in one click; Incognito sends companies requests to erase your data under the GDPR.' }
  ],

  /* Appky v Jarvisovi zákazníka (podľa Jarvis\public\mini\catalog.json). Nikdy appky, ktoré má len predajca –
     PERSONAL_APPS v Jarvis\src\lib\funkcie.mjs (napr. Generátor licencií); čo sa zámerne nevypisuje, je v README. */
  appky: [
    { kategoria: 'Everyday', polozky: [
      ['Notes', 'Quick notes with search, pinning and AI-powered editing'],
      ['Weather', 'Right now, hour by hour and for the next 7 days in your town'],
      ['Clock', 'Timer, stopwatch, alarm clock, Pomodoro, reminders, countdowns and world time'],
      ['Calculator', 'Calculations with history, VAT, percentages, units and currencies at ECB rates'],
      ['Translator', 'Translate and edit text with your AI, 12 languages'],
      ['Radio', 'Slovak and international radio stations live, favourites close at hand'],
      ['Clipboard', 'Everything you’ve copied, back again in one click – plus pinned texts'],
      ['Habits', 'Daily habits with streaks and a map of the whole year'],
      ['Calendar', 'Month view with public holidays and name days, events with reminders'],
      ['Voice recorder', 'Voice notes transcribed to text right on your computer'],
      ['Money', 'Income and expenses by month, categories and subscriptions'],
      ['Stocks', 'Stocks, ETFs and crypto – chart, company figures, analysts, news, a portfolio in euros and price alerts'],
      ['Article reader', 'An article without ads or pop-ups, an AI summary and read-aloud'],
      ['Exercise', 'Interval training – Tabata, HIIT, plank; Jarvis calls out the exercises'],
      ['Dates and deadlines', 'The last day of a legal deadline, working days, public holidays and available working hours'],
      ['Who owes whom', 'Shared expenses on a trip or at a cottage – who sends how much to whom, with the fewest payments'],
      ['Vault', 'Passwords and notes on a board of cards, AES-256 encrypted, fully offline'],
      ['Parcels', 'Parcels from your mail by themselves – where they are, the pick-up code and the tracking link (Packeta, SPS, GLS, DPD, post…)'],
      ['Warranties', 'Receipts and warranty cards in one place – Jarvis reminds you before the warranty ends and drafts the complaint'],
      ['Mail sorting', 'Jarvis sorts the mail of all your mailboxes by itself, puts newsletters away (notifications only from selected senders), alerts you only to what matters and gives a short overview in the morning and evening – it sends and deletes nothing']
    ] },
    { kategoria: 'Work', polozky: [
      ['Salesman', 'Leads from your mailboxes, prepared replies and reminders – you just hit send'],
      ['Clients · CRM', 'Jobs from first interest to payment, people and companies with the last contact and the next step'],
      ['Contact database', 'Companies and people with their figures – from mail, Excel and websites; directors and revenue from the business register by company ID (IČO)'],
      ['Price quote', 'A quote for your client with line items and VAT, as a PDF in one click'],
      ['Receivables', 'Who owes you how much and how long past the due date – by customer, with a CSV for Excel'],
      ['Texts for the company', 'Posts, replies to reviews, e-mail offers and ads written with AI'],
      ['Post calendar', 'Posts for LinkedIn, Facebook, Instagram and TikTok in a calendar – the AI writes a month at once, Jarvis reminds you of the time'],
      ['Presentations', 'A finished PowerPoint presentation from a topic with the company logo and colors – the gist on the slides, the talk in the notes'],
      ['Meeting minutes', 'Record a call or a meeting – a transcript showing who spoke, plus AI-written minutes with tasks'],
      ['Timesheet', 'A stopwatch for projects and clients, hours × rate, a timesheet for your client and CSV'],
      ['Hours counted off', 'Shifts and the time clock, hours × hourly rate with Saturdays, Sundays and holidays, does the pay add up – a statement for the boss, CSV and calendar'],
      ['Support', 'Customer tickets with a number, a status and a promised response time – you reply by e-mail from Mail and Jarvis files the customer\'s reply into the ticket by itself'],
      ['People', 'Leave, sick leave and doctor visits with approval, leave entitlement with SK and CZ public holidays, a team calendar and attendance with a report for the accountant'],
      ['Wiki', 'A company wiki in a tree – procedures, guides and agreements with versions, favourites, locking and a bin'],
      ['Service reminders', 'Regular service and inspections of customers – Jarvis reminds the date in time and prepares an e-mail for the customer in Drafts'],
      ['Trip log', 'Company car trips, refuelling and consumption, travel allowances, vehicle inspection, vignette and insurance on time – export for the accountant'],
      ['Payroll calculator', 'Net salary, labour cost, self-employment and salary or dividend under the 2026 rules'],
      ['Tax calendar', 'Deadlines for VAT, tax advances, contributions and the tax return tailored to your company – moved to a working day, with a VAT estimate and a watch on the VAT registration threshold'],
      ['E-mail signature', 'A nice e-mail signature with your logo and contacts – copy it into Gmail, Outlook or Mail'],
      ['PDF tools', 'Merge, split, rotate and rearrange pages, images to PDF'],
      ['PDF compressor', 'PDF under 1 MB – shrinks only the pictures, text stays text, the original is not changed'],
      ['Text from an image', 'Text from a screenshot or an image, offline in Windows'],
      ['QR codes', 'QR codes for a link, Wi-Fi, a contact and a PAY by square QR payment'],
      ['Contacts and tables', 'CSV and Excel: remove duplicates, check e-mails, filter, split'],
      ['Screenshots', 'A screenshot with arrows, frames, text and sensitive details covered up'],
      ['Screen recording', 'Record your screen or a window to video, with sound and microphone'],
      ['Video and audio', 'Video under a chosen size in MB, a trimmed section, audio to MP3, GIF'],
      ['Page watcher', 'Watches websites (calls for proposals, prices, listings) and lets you know when something changes on them'],
      ['Control Center – website monitoring', 'Is everything you have online up and running? Every website on its own interval, incidents with outage duration, SSL certificates and an audit with snapshots'],
      ['Website check', 'SEO and technical checks for your website in a few seconds – with tips on what to fix'],
      ['Website overview', 'Your whole website page by page – broken links, SEO errors, sitemap.xml'],
      ['SEO code for the website', 'Title, description, sharing, company details for Google and robots.txt – with a preview in Google'],
      ['Images for the web', 'Shrink and convert to WebP or JPEG, many at once'],
      ['Favicon and icons', 'All website icons from your logo – favicon.ico, Apple, Android, manifest'],
      ['Colours', 'Shades, WCAG contrast, an eyedropper and saved palettes']
    ] },
    { kategoria: 'Development', polozky: [
      ['HTML tester', 'Paste in HTML and instantly see the page on desktop, tablet and mobile, with errors in red'],
      ['Servers · WinSCP', 'Files on your servers over SFTP, FTP and SCP – upload, download, edit'],
      ['Developer', 'JSON, Base64, URL, hash, UUID, JWT, time and regex'],
      ['Text', 'Counter, remove diacritics, slug, upper and lower case, lines'],
      ['Passwords', 'Strong passwords and easy-to-remember phrases, password strength'],
      ['Compare texts', 'What was added and what disappeared between two versions of a text'],
      ['Symbols and emoji', 'Quotation marks, dashes, €, ×, arrows and emoji, searchable by word']
    ] },
    { kategoria: 'Computer', polozky: [
      ['Disk', 'What takes up space on your disk, folder by folder'],
      ['Internet speed', 'Ping, download and upload, measurement history'],
      ['Ping and Wi-Fi', 'Ping to the router and the internet every second, Wi-Fi drops, signal and channel'],
      ['Network and DNS', 'DNS, e-mail domain (SPF, DKIM, DMARC), SSL certificate, ping, ports'],
      ['About the computer', 'Processor, graphics, memory, disks, battery and Windows'],
      ['Programs in Jarvis', 'Git, Node.js and Ollama right inside Jarvis instead of separate applications'],
      ['Bulk rename', 'Many files at once – remove diacritics, numbering, find and replace, undo'],
      ['Duplicate files', 'Identical files found by content – extra copies go to the Recycle Bin, one always stays'],
      ['Time at the PC', 'How much time in which program – by day, into your Timesheet in one click'],
      ['Cleaner', 'Sorts your Downloads into folders – deletes nothing, can be undone']
    ] },
    { kategoria: 'Learning', polozky: [
      ['Vocabulary', 'Flashcards with spaced repetition – the AI makes them from any text'],
      ['Touch typing', 'Typing speed and accuracy on Slovak texts'],
      ['Encyclopedia', 'Wikipedia in Slovak right inside Jarvis, with a summary and read-aloud'],
      ['Quiz', 'An AI quiz on any topic – including the maturita school-leaving exam – with explanations'],
      ['Exam trainer', 'Questions from the official Slovak school-leaving exam tests in Slovak and English, repetition at the right time, short answers graded by AI'],
      ['Function graph', 'Functions like at school – a graph, zeros, intersections and a table of values'],
      ['Geography', 'Flags and capitals – a quiz for Europe and the whole world'],
      ['EduPage', 'School timetable with substitutions from EduPage right in Jarvis'],
      ['School notes', 'Notes by subject, like in Word – saved by itself on this computer, even without internet, nothing gets lost']
    ] },
    { kategoria: 'Games', polozky: [
      ['2048', 'Merge numbers all the way up to 2048'], ['Sudoku', 'Three difficulty levels, notes, checking and a timer'],
      ['Gomoku', 'Five in a row against Jarvis'], ['Memory', 'Find the pairs, with records for each board size'],
      ['Snake', 'The classic snake game, getting faster as you go'], ['Random', 'Dice, a coin, a number and splitting into teams'],
      ['Chess', 'Chess against Jarvis on three levels'], ['Minesweeper', 'Mine hunting – your first click is always safe'],
      ['Blocks', 'Falling blocks with a shadow and a hold slot'], ['Solitaire', 'Klondike with 1 or 3 cards'],
      ['Connect Four', 'Four in a row against Jarvis or for two players'], ['Slovko', 'Slovak Wordle, a new word every day'],
      ['Arkanoid', 'Paddle, ball and bricks – 6 levels']
    ] }
  ],

  otazky: [
    ['Can I try Jarvis first?', 'Yes. You download Jarvis for free and use all of it except the paid extensions for 7 days – no licence key, no card and no commitment. When you choose a plan, you enter the licence key in the same Jarvis and carry on. If you do not choose a plan, Jarvis locks after 7 days, you pay nothing and your data stay on your computer. You can then also try each paid extension once for 7 days in full, right in Jarvis.'],
    ['What kind of computer does Jarvis run on?', 'On Windows 10 or 11 (64-bit). We recommend at least 16 GB of RAM. For your own offline AI model, an NVIDIA graphics card with 12 GB of memory or 32 GB of RAM is suitable – I’m happy to check your computer before you order.'],
    ['Do I need a ChatGPT or Claude subscription?', 'No. Jarvis uses your own API key (Claude, ChatGPT, Gemini and other services), which you pay directly to the provider for what you use, with no mark-up from me. It also works without a key, with an offline model right on your computer. Whether a ChatGPT Plus, Claude Pro or Gemini subscription can also be used in Jarvis is decided by its provider’s terms, so I don’t promise it.'],
    ['What exactly do I get for the installation?', 'Jarvis installed and set up for your work: connected AI accounts, e-mail, calendar and WhatsApp, your companies, prices and reply style set up, contacts imported, 60 minutes of training and 14 days of priority help. Installation is optional and paid once – 99 €. You can also download and install Jarvis yourself for free.'],
    ['Why is there a monthly payment?', 'The monthly plan is a licence to use Jarvis plus ongoing care for it: continuous updates and new features, fixes, a check after every new version, and support according to your plan. Pay yearly and you get 12 months for the price of 10.'],
    ['What if I stop paying?', 'Your licence is valid until the last day you have paid for. After that you have 14 days to renew before Jarvis locks. Your data stays on your computer and you can export it at any time.'],
    ['Where is my data and who can see it?', 'Everything is on your computer. Windows encrypts your passwords and the AI never receives them. The text you write goes only to the AI service you choose – with an offline model it stays on your computer. When the AI looks something up on the internet, the search engine DuckDuckGo or Bing receives the search words. As the seller, I have no access to your data; during remote help, only for the duration of a connection that you allow yourself and can end at any time.'],
    ['How does the installation work?', 'On your own: download the installer, run it and type your name – it takes a few minutes. If you order installation from me, we agree on a date after payment. Installation usually takes 2–3 hours via screen sharing, in the Senec and Bratislava area also in person. You only sign in to your accounts – I do not enter passwords.'],
    ['Can I see Jarvis before I order?', 'Yes – download it and try it free for 7 days. If you like, write to me and we can also arrange a short video call in which I show you Jarvis live and answer your questions.'],
    ['Does it work on a Mac or on a phone?', 'Jarvis runs on Windows. On your phone (iPhone or Android) you use it through a private connection to your computer – which has to be switched on. There is no Mac version yet.'],
    ['Does Jarvis do anything without my consent?', 'It reads and handles routine things right away and lets you know. Before sending an e-mail, paying, buying, deleting, publishing or confirming anything, it always asks. It never types passwords – you sign in yourself.'],
    ['How many computers can I have?', 'Depending on the plan: Start 1, Business 3 and Pro 5 computers. The computer of each person in the team is included in the price of the Team extension and does not count towards the plan; Jarvis on your phone does not count at all. You install Jarvis on another computer yourself; if you want me to do it, installation costs 99 €.'],
    ['Can I change my plan?', 'At any time. A higher plan applies from when you pay the difference, a lower one from the next period.'],
    ['How do I pay?', 'By bank transfer to the account given in the order – scan the SEPA QR code in your banking app or pay using the IBAN. A monthly plan is paid in advance for a month, a yearly one for 12 months. After payment I will send you the licence key by e-mail. Card payment is coming.'],
    ['Can I withdraw from the contract?', 'A consumer may withdraw from a contract concluded at a distance within 14 days without giving a reason. If, when ordering, they ask me to start earlier, they pay only the proportionate part for what has already been provided, and once the service has been fully provided or the supply of digital content has begun, the right of withdrawal ends. Details are in the terms and conditions.'],
    ['What if something goes wrong?', 'After every update Jarvis checks itself and logs any error. Write to me and I’ll reply within the time set by your plan.']
  ]
};
