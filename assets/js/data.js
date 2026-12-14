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
    podmienkyOd: '14. 12. 2026'
  },

  plany: [
    { id: 'start', nazov: 'Štart', mesacne: 15, pc: 1, pre: 'Pre jedného človeka, ktorý chce mať všetko v jednom okne.',
      body: ['Všetky funkcie a 70+ appiek', 'Základ každého rozšírenia v cene – napr. výzva na úhradu s QR, záloha jedným klikom, preverenie firmy, servisné pripomienky', '1 počítač', 'Priebežné aktualizácie a nové funkcie', 'Podpora e-mailom do 2 pracovných dní'] },
    { id: 'biznis', nazov: 'Biznis', mesacne: 29, pc: 3, odporucany: true, pre: 'Pre živnostníka a malú firmu, ktorá žije z pošty a klientov.',
      body: ['Všetko zo Štartu', 'Až 3 počítače', 'Jarvis v mobile – nastavenie v cene', 'Podpora do 1 pracovného dňa', 'Vzdialená pomoc raz mesačne', 'Kontrola a vyladenie raz za štvrťrok'] },
    { id: 'pro', nazov: 'Pro', mesacne: 49, pc: 5, pre: 'Pre firmu, ktorá chce Jarvisa prispôsobiť svojej práci.',
      body: ['Všetko z Biznisu', 'Až 5 počítačov', 'Vlastný offline AI model – nastavenie v cene', '1 hodina práce na mieru každý mesiac', 'Podpora do 4 hodín v pracovné dni aj telefonicky', 'Nové funkcie skôr ako ostatní'] }
  ],
  porovnanie: [
    ['Všetky funkcie a 70+ appiek', true, true, true],
    ['Základ každého rozšírenia (výzva na úhradu s QR, ručné doklady, 10 firemných dokumentov, záloha, QR na recenzie, preverenie firmy, 2 šablóny dokumentov, servisné pripomienky)', true, true, true],
    ['Počet počítačov', '1', '3', '5'],
    ['Aktualizácie a nové funkcie', true, true, true],
    ['Podpora e-mailom', 'do 2 prac. dní', 'do 1 prac. dňa', 'do 4 hodín'],
    ['Telefonická podpora', false, false, true],
    ['Vzdialená pomoc cez zdieľanie obrazovky', false, '1× mesačne', 'podľa potreby'],
    ['Jarvis v mobile (nastavenie)', '59 €', 'v cene', 'v cene'],
    ['Vlastný offline AI model (nastavenie)', '149 €', '149 €', 'v cene'],
    ['Kontrola a vyladenie Jarvisa', false, 'raz za štvrťrok', 'raz mesačne'],
    ['Práca na mieru', false, false, '1 hodina mesačne'],
    ['Nové funkcie skôr (skúšobné verzie)', false, false, true]
  ],
  instalaciaObsahuje: [
    'Inštalácia Jarvisa na váš počítač – vzdialene, v okolí Senca a Bratislavy aj osobne',
    'Pripojenie vašich API kľúčov k AI (napríklad Claude, ChatGPT alebo Gemini)',
    'Pripojenie pošty – všetky vaše schránky, kalendára a WhatsAppu',
    'Nastavenie podľa vašej práce: menu, firmy, ceny, podpis a štýl odpovedí',
    'Import kontaktov z jedného zdroja (Excel, Outlook alebo telefón)',
    '60 minút zaškolenia, kým nebudete vedieť, čo kde je',
    '14 dní prednostnej pomoci po inštalácii',
    'Licencia na prvý počítač'
  ],

  /* Obchod. kategoria: plany | doplnky | sluzby | baliky. cena = jednorazovo; plán má cenu z plany[]. */
  kategorie: [
    { id: 'plany', nazov: 'Inštalácia a plány' },
    { id: 'doplnky', nazov: 'Doplnky' },
    { id: 'rozsirenia', nazov: 'Rozšírenia pre firmy' },
    { id: 'sluzby', nazov: 'Služby' },
    { id: 'baliky', nazov: 'Balíky' }
  ],
  produkty: [
    { id: 'instalacia', kategoria: 'plany', nazov: 'Inštalácia a nastavenie Jarvisa', cena: 99, ikona: 'install',
      kratko: 'Jarvis nainštalovaný a nastavený na vašu prácu. Na želanie – stiahnuť a nainštalovať si ho viete aj sami.',
      popis: 'Jarvisa vám nainštalujem a nastavím tak, aby ste ho od prvého dňa používali na skutočnú prácu – nie na skúšanie. Pripojíme vaše AI účty, poštu aj kalendár, nastavíme firmy, ceny a štýl odpovedí a za hodinu vám ukážem všetko podstatné.',
      obsahuje: 'instalacia', poznamka: 'Platí sa raz. K inštalácii si vyberiete mesačný alebo ročný plán.' },
    { id: 'plan-start', kategoria: 'plany', plan: 'start', nazov: 'Plán Štart', ikona: 'plan',
      kratko: '1 počítač, všetky funkcie, aktualizácie a podpora e-mailom.',
      popis: 'Celý Jarvis so všetkými funkciami pre jedného človeka na jednom počítači. Aktualizácie a nové funkcie prichádzajú samé, na otázky odpovedám e-mailom do 2 pracovných dní.' },
    { id: 'plan-biznis', kategoria: 'plany', plan: 'biznis', nazov: 'Plán Biznis', ikona: 'plan',
      kratko: 'Až 3 počítače, Jarvis v mobile a rýchlejšia podpora.',
      popis: 'Pre živnostníka alebo malú firmu: Jarvis až na troch počítačoch, v mobile (nastavenie v cene), podpora do jedného pracovného dňa, raz mesačne vzdialená pomoc a raz za štvrťrok kontrola, či všetko beží tak, ako má.' },
    { id: 'plan-pro', kategoria: 'plany', plan: 'pro', nazov: 'Plán Pro', ikona: 'plan',
      kratko: 'Až 5 počítačov, offline AI, hodina práce na mieru mesačne.',
      popis: 'Jarvis prispôsobený vašej firme: až päť počítačov, vlastný offline AI model nastavený v cene, každý mesiac hodina práce na mieru (nová funkcia, automatizácia, napojenie) a podpora do 4 hodín v pracovné dni aj telefonicky.' },

    { id: 'dalsi-pc', kategoria: 'doplnky', nazov: 'Jarvis na ďalší počítač', cena: 99, ikona: 'pc', mnozstvo: true,
      kratko: 'Inštalácia a nastavenie na ďalší počítač v rámci vášho plánu.',
      popis: 'Nainštalujem Jarvisa na ďalší počítač vo vašej firme a pripojím k nemu účty daného človeka. Počet počítačov je daný plánom (Štart 1, Biznis 3, Pro 5); keď potrebujete viac, stačí vyšší plán. Počítač každého človeka v Tíme je v cene Tímu a do plánu sa neráta.' },
    { id: 'mobil', kategoria: 'doplnky', nazov: 'Jarvis v mobile', cena: 59, ikona: 'phone', vCene: ['biznis', 'pro'],
      kratko: 'Celý Jarvis v telefóne cez súkromné šifrované spojenie s vaším PC.',
      popis: 'Jarvis v iPhone aj Androide: chat, pošta, úlohy, prehľad dňa, schvaľovanie áno/nie a upozornenia. Spojenie ide cez súkromnú šifrovanú sieť medzi vaším telefónom a počítačom – z internetu ho nikto nevidí. Úloha zadaná z mobilu beží na PC do konca, aj keď telefón zamknete.',
      poznamka: 'V plánoch Biznis a Pro je nastavenie v cene. Počítač musí byť zapnutý.' },
    { id: 'offline-ai', kategoria: 'doplnky', nazov: 'Vlastný offline AI model', cena: 149, ikona: 'chip', vCene: ['pro'],
      kratko: 'AI, ktorá beží iba vo vašom počítači. Čo jej napíšete, v ňom aj ostane.',
      popis: 'Nainštalujem a vyladím jazykový model, ktorý beží priamo na vašej grafickej karte. Jarvis ho použije na citlivé veci (pošta, zmluvy, čísla firmy) a ako zálohu, keď nie je internet alebo predplatné. Na internet idú len slová, ktoré si na webe hľadá. Pred objednávkou vám overím, či to váš počítač zvládne.',
      poznamka: 'Odporúčaná grafika NVIDIA s 12 GB pamäte alebo 32 GB RAM. V pláne Pro v cene.' },
    { id: 'obchodnik', kategoria: 'doplnky', nazov: 'Obchodník na mieru', cena: 149, ikona: 'deal',
      kratko: 'Záujemcovia zo schránok, odpovede vo vašom štýle a pripomienky platieb.',
      popis: 'Nastavím Obchodníka na váš biznis: čo predávate, aké sú ceny, ako odpovedáte a čo je ďalší krok. Jarvis potom každých 15 minút prečíta firemné schránky, záujemcov zapíše do Klientov, pripraví odpoveď na schválenie a pripomenie ponuku bez odpovede aj nezaplatenú prácu.' },
    { id: 'prenos-dat', kategoria: 'doplnky', nazov: 'Prenos kontaktov a dát', cena: 79, ikona: 'import',
      kratko: 'Kontakty a klienti z viacerých zdrojov – Excel, starý CRM, Outlook, telefón.',
      popis: 'Prenesiem vaše kontakty, klientov a poznámky z viacerých zdrojov do Jarvisa, zlúčim duplicity, skontrolujem e-maily a k firmám doplním údaje z registra podľa IČO.' },
    { id: 'hlas', kategoria: 'doplnky', nazov: 'Hlas a diktovanie na mieru', cena: 49, ikona: 'mic',
      kratko: 'Mikrofón, vlastný slovník mien a výrazov, klávesové skratky.',
      popis: 'Nastavím diktovanie tak, aby rozumelo vašej práci: slovník mien klientov, produktov a odborných výrazov, klávesy na diktovanie do akéhokoľvek okna a preklad do angličtiny. Prepis beží offline na vašom počítači.' },
    { id: 'automatizacia', kategoria: 'doplnky', nazov: 'Automatizácia na mieru', cena: 149, ikona: 'auto', mnozstvo: true,
      kratko: 'Jedna opakovaná práca, ktorú Jarvis spraví sám – napr. faktúry z pošty do Excelu.',
      popis: 'Vyberieme jednu vec, ktorú robíte stále dookola, a Jarvis ju bude robiť sám v nastavený čas: faktúry z pošty do tabuľky, ranný prehľad pošty a úloh, kontrola webu a e-shopu, týždenný súhrn tržieb. Pred odoslaním či platbou sa vždy spýta.' },
    { id: 'odoo', kategoria: 'doplnky', nazov: 'Prepojenie s Odoo', cena: 290, ikona: 'link',
      kratko: 'Jarvis číta a zapisuje do vášho Odoo – zákazky, kontakty, faktúry.',
      popis: 'Prepojím Jarvisa s vaším Odoo cez API: vyhľadá zákazku alebo faktúru, zapíše nový kontakt či úlohu a pripraví prehľad. Základné prepojenie pokrýva do 5 druhov záznamov; väčší rozsah dohodneme vopred.' },
    { id: 'prepojenie', kategoria: 'doplnky', nazov: 'Prepojenie s vaším systémom', cena: 190, ikona: 'link',
      kratko: 'Pohoda, Money S3, SuperFaktúra, PrestaShop, Shopify, Google Workspace alebo Microsoft 365.',
      popis: 'Prepojím Jarvisa so systémom, ktorý vo firme už používate – účtovný program (Pohoda, Money S3), fakturácia (SuperFaktúra), e-shop (PrestaShop, Shopify – pre WooCommerce a Shoptet je rozšírenie Prepojenie s e-shopom) alebo Google Workspace či Microsoft 365. Jarvis z neho číta a zapisuje doň. Cena platí pre základné prepojenie jedného systému; väčší rozsah dohodneme vopred.' },
    { id: 'postupy', kategoria: 'doplnky', nazov: 'Firemné postupy', cena: 149, ikona: 'auto',
      kratko: '5 postupov typu „keď príde reklamácia, sprav toto“ – Jarvis ich dodrží krok po kroku.',
      popis: 'Spolu spíšeme päť vecí, ktoré sa vo vašej firme robia vždy rovnako (reklamácia, nový zákazník, objednávka materiálu, ponuka, uzávierka mesiaca), a nastavím ich ako postupy v Jarvisovi. Keď poviete „prišla reklamácia“, Jarvis postupuje presne podľa vás.' },
    { id: 'vzhlad', kategoria: 'doplnky', nazov: 'Firemný vzhľad', cena: 99, ikona: 'palette',
      kratko: 'Logo, farby a názov vašej firmy v Jarvisovi.',
      popis: 'Jarvis vo farbách vašej firmy, s vaším logom a názvom („Jarvis · Kaviareň Sova“), pozdravom pre zamestnancov a firemným podpisom v odpovediach.' },

    /* Rozšírenia pre firmy: mesačne ku plánu, platia spolu s licenciou (v kľúči pole m). pripravujeme = zatiaľ sa nedá kúpiť.
       zaklad = čo z rozšírenia má každý plán zadarmo (Jarvis 3.117: ľahká verzia v každom Jarvisovi, rozšírenie pridá zvyšok). */
    { id: 'modul-reporty', modul: 'reporty', kategoria: 'rozsirenia', nazov: 'Prehľad pre majiteľa', mesacne: 5, ikona: 'chart', snimka: 'modul_prehlad',
      zaklad: 'karta Tento týždeň v Biznise s tržbami, nezaplatenými faktúrami a novými záujemcami a pri každej zákazke tržby a odpracované hodiny.',
      kratko: 'Každý pondelok súhrn firmy a ziskovosť každej zákazky – čo zarobila po nákladoch.',
      popis: 'Každý pondelok ráno dostanete súhrn firmy: tržby a výdavky oproti minulému týždňu a mesiacu, noví záujemcovia, ponuky v hre, čo čaká na zaplatenie a ktoré úlohy sú po termíne. Na konci mesiaca uzávierka v PDF, ktorú pošlete spoločníkovi alebo účtovníčke. K tomu Kedy dôjdu peniaze: stav účtu o 30, 60 a 90 dní podľa splatnosti faktúr, dokladov, pravidelných platieb a zmlúv a upozornenie, keby mal klesnúť pod nulu. Ziskovosť zákaziek: pri každej zákazke tržby z faktúr, odpracované hodiny z Výkazu práce, materiál zo skladu a doklady a náklady, ktoré k nej priradíte – zisk, marža a zárobok na hodinu, aby ste videli, ktoré zákazky sa oplatia.' },
    { id: 'modul-hovory', modul: 'hovory', kategoria: 'rozsirenia', nazov: 'Hovory a porady do CRM', mesacne: 9, ikona: 'phonecall', snimka: 'modul_hovory_navrh',
      zaklad: 'Zápis zo stretnutia – nahrávka, prepis a zhrnutie.',
      kratko: 'Nahratý hovor alebo porada → prepis, zhrnutie a úlohy rovno ku klientovi.',
      popis: 'Nahrajte hovor so zákazníkom alebo poradu a Jarvis z nej spraví prepis s tým, kto čo povedal, krátke zhrnutie a úlohy. Všetko zapíše ku správnemu klientovi a úlohy dá do nástenky. Prepis beží offline vo vašom počítači.' },
    { id: 'modul-faktury', modul: 'faktury', kategoria: 'rozsirenia', nazov: 'Faktúry a upomienky', mesacne: 9, ikona: 'invoice', snimka: 'modul_faktury',
      zaklad: 'výzva na úhradu s QR kódom PAY by square a textom pre zákazníka.',
      kratko: 'Faktúra s QR aj platbou kartou, e-faktúry cez Peppol, ponuka s tlačidlom Prijať a úhrady spárované samy.',
      popis: 'Faktúru s QR kódom na zaplatenie vystavíte priamo z karty zákazníka – s číslovaním, PDF a hneď aj ako e-faktúru Peppol na povinnú e-fakturáciu od roku 2027. Pošlete ju e-mailom jedným klikom, zapíše sa do Biznisu a Jarvis stráži splatnosť: 3 a 14 dní po nej pripraví upomienku, ktorú len skontrolujete a odošlete. E-faktúry cez Peppol: s účtom u digitálneho poštára (štandard SAPI-SK) Jarvis faktúru odošle priamo do systému odberateľa a e-faktúry od dodávateľov si sám preberie do Dokladov. Platba kartou: s vaším účtom Stripe dostane každá faktúra v e-maile aj odkaz na zaplatenie kartou a po zaplatení sa sama označí ako uhradená. Úhrady z banky: výpis z internet bankingu (XML alebo CSV, pri Fio banke aj automaticky) spáruje s faktúrami a dokladmi podľa variabilného symbolu a sumy – a e-mailové notifikácie banky o prijatej platbe spáruje sám každú pol hodinu (len overené správy od banky). Ponuka s tlačidlom Prijať: cenovú ponuku pošlete ako odkaz, zákazník ju prijme jedným klikom a v Klientoch sa založí zákazka, ak chcete, aj so zálohovou faktúrou. Opakované faktúry (hosting, servisná zmluva, nájom) sa vystavia samy každý mesiac, štvrťrok alebo rok, zaplatenú zálohovú faktúru jedným klikom vyúčtujete a k faktúre vystavíte dobropis. Za mesiac pripraví export pre účtovníčku do POHODY alebo Money S3. Funguje pre platiteľov DPH aj neplatiteľov.' },
    { id: 'modul-doklady', modul: 'doklady', kategoria: 'rozsirenia', nazov: 'Doklady z pošty', mesacne: 9, ikona: 'mail', snimka: 'modul_doklady',
      zaklad: 'doklad pridaný ručne (PDF alebo fotka) – Jarvis vypíše dodávateľa, sumu a splatnosť a zapíše ho do Biznisu.',
      kratko: 'Faktúry a bločky z pošty aj z mobilu do tabuľky pre účtovníčku.',
      popis: 'Jarvis raz denne nájde v pošte došlé faktúry a e-faktúry, prečíta aj odfotený bloček a vypíše dodávateľa, sumu, DPH, splatnosť, IBAN a variabilný symbol. Vy údaje len skontrolujete a jedným klikom zapíšete do výdavkov; čo treba zaplatiť, uhradíte cez QR kód v mobile. Na konci mesiaca pripraví balík pre účtovníčku – tabuľku pre Excel a všetky doklady v jednom ZIP súbore alebo súbor na import do POHODY či Money S3. Splatné doklady zaplatíte naraz hromadným príkazom SEPA, ktorý len nahráte do internet bankingu.' },
    { id: 'modul-znalosti', modul: 'znalosti', kategoria: 'rozsirenia', nazov: 'Firemné znalosti', mesacne: 9, ikona: 'book',
      zaklad: 'do 10 dokumentov a otázky na ne v appke Firemné znalosti.',
      kratko: 'Jarvis sa naučí vaše cenníky, postupy a zmluvy a odpovedá z nich.',
      popis: 'Dáte Jarvisovi firemné dokumenty – cenníky, postupy, zmluvy, odpovede na časté otázky – a on z nich odpovedá aj s odkazom na zdroj. Nový človek vo firme sa pýta Jarvisa namiesto vás a odpovede sú vždy podľa platného cenníka.' },
    { id: 'modul-sukromie', modul: 'sukromie', kategoria: 'rozsirenia', nazov: 'Súkromný režim', mesacne: 9, ikona: 'lock',
      zaklad: 'záloha všetkých dát Jarvisa jedným klikom do priečinka, na USB alebo NAS.',
      kratko: 'Pošta a klienti len cez offline AI, denník a zálohy na firemný disk.',
      popis: 'Pre firmy s citlivými údajmi: pošta, klienti a zmluvy idú iba do AI modelu vo vašom počítači, nikdy do cloudu. Keď si táto AI chce niečo vyhľadať na internete, najprv sa opýta a ukáže presné slová, ktoré by odišli. Denník ukáže, kto čo robil, a dáta sa každý deň zálohujú zašifrované na firemný disk alebo NAS. Vyžaduje offline AI model.' },
    { id: 'modul-recenzie', modul: 'recenzie', kategoria: 'rozsirenia', nazov: 'Recenzie a reputácia', mesacne: 5, ikona: 'star',
      zaklad: 'odkaz a QR kód na Google recenziu, recenzie pridané ručne, návrh odpovede na ne a prosba o recenziu e-mailom.',
      kratko: 'Stráženie Google recenzií a odpovede vo vašom štýle, NFC karty na nové recenzie.',
      popis: 'Jarvis sleduje nové recenzie vašej firmy na Googli, ozve sa pri zlej a pripraví odpoveď vo vašom štýle. Pár dní po zaplatení faktúry pripraví zákazníkovi prosbu o recenziu do Konceptov – každému najviac raz za rok. K tomu NFC karty ťukni na pult – zákazník priloží mobil a hneď píše recenziu.' },
    /* Jarvis 3.118: druhá várka – Preverenie firmy, Dokumenty zo šablón, Hromadné maily, Tendre a dotácie; Sklad hotový */
    { id: 'modul-preverenie', modul: 'preverenie', kategoria: 'rozsirenia', nazov: 'Preverenie firmy', mesacne: 5, ikona: 'shield',
      zaklad: 'preverenie jednej firmy naplno podľa IČO alebo názvu – 21 zdrojov od obchodného registra po sankčné zoznamy, semafor a skóre s dôvodmi.',
      kratko: 'Týždenné stráženie klientov a dodávateľov, celý zoznam IČO naraz a firmy jednej osoby so semaforom.',
      popis: 'Pred obchodom zadáte IČO alebo názov firmy a Jarvis prejde 21 zdrojov – od obchodného registra a účtovných závierok cez dlžníkov Finančnej správy, Sociálnej poisťovne a zdravotných poisťovní Dôvera a Union až po konkurzy, záložné práva a sankčné zoznamy. Upozorní aj na platiteľov DPH s dôvodom na zrušenie registrácie, za ktorých DPH by ste ručili, a výsledok zhrnie do semafora a skóre od 0 do 100 s dôvodmi. S rozšírením každý týždeň sám znova preverí všetkých klientov a dodávateľov a ozve sa, keď sa niektorý objaví medzi dlžníkmi alebo v konkurze. Navyše preverí celý zoznam IČO naraz, do 200 firiem: ku každej semafor, skóre a dôvody a výsledok ako tabuľka do Excelu. Jedným klikom preverí aj firmy, v ktorých osoba podľa obchodného registra pôsobí, do 25 naraz.' },
    { id: 'modul-sablony', modul: 'sablony', kategoria: 'rozsirenia', nazov: 'Dokumenty zo šablón', mesacne: 5, ikona: 'invoice',
      zaklad: 'dve vlastné Word šablóny vyplnené z Klientov a registra firiem – Word aj PDF.',
      kratko: 'Zmluvy, protokoly a objednávky z vašich Word šablón jedným klikom.',
      popis: 'Do svojho dokumentu Word napíšete polia ako {{firma}}, {{ico}} alebo {{adresa}} a Jarvis ho vyplní z karty klienta, z registra firiem a z vašich firemných údajov – hotový Word aj PDF. Rozšírenie pridá ľubovoľný počet šablón a jeden dokument pre viacerých klientov naraz.' },
    { id: 'modul-hromadne', modul: 'hromadne', kategoria: 'rozsirenia', nazov: 'Hromadné maily klientom', mesacne: 9, ikona: 'mail',
      kratko: 'Jeden mail vybraným klientom s ich menom – do Konceptov alebo pomaly zo schránky.',
      popis: 'Napíšete jeden mail (aj s pomocou AI) a Jarvis ho pripraví každému vybranému klientovi s jeho menom a firmou – do Konceptov na kontrolu, alebo ho pomaly rozošle z vašej schránky, aby ju nikto neoznačil za spam. Pod každý mail pridá odhlásenie a odpoveď „odhlásiť“ spracuje sám.' },
    { id: 'modul-tendre', modul: 'tendre', kategoria: 'rozsirenia', nazov: 'Tendre a dotácie', mesacne: 9, ikona: 'deal',
      kratko: 'Každé ráno nové verejné obstarávania a výzvy na dotácie podľa toho, čo robíte.',
      popis: 'Napíšete, čo vaša firma robí, a Jarvis každé ráno prejde nové zákazky slovenských zadávateľov vo vestníku EÚ (TED) a nové výzvy na dotácie (Eurofondy, MIRRI, SBA). Čo sa hodí, ukáže s termínom a hodnotou a dá vám vedieť.' },
    { id: 'modul-sklad', modul: 'sklad', kategoria: 'rozsirenia', nazov: 'Sklad a objednávky', mesacne: 9, ikona: 'pack',
      kratko: 'Jednoduchý sklad, upozornenie na minimálne zásoby a objednávka jedným klikom.',
      popis: 'Jednoduchý sklad bez zložitého systému: tovar a materiál, príjem, výdaj a inventúra s históriou, minimálne zásoby a upozornenie, keď niečo dochádza. Objednávku dodávateľovi pripraví Jarvis ako e-mail, ktorý len odošlete, a po dodaní tovar jedným klikom naskladní. Zoznam z Excelu nahráte naraz.' },
    /* Jarvis 3.119: GDPR pre firmu a Prepojenie s e-shopom */
    { id: 'modul-gdpr', modul: 'gdpr', kategoria: 'rozsirenia', nazov: 'GDPR pre firmu', mesacne: 5, ikona: 'lock',
      zaklad: 'informácie pre zákazníkov o spracúvaní osobných údajov a súhlas so spracúvaním – vyplnené údajmi vašej firmy v PDF.',
      kratko: 'Záznamy o spracúvaní, žiadosti ľudí so stráženou lehotou, súhlasy a porušenia.',
      popis: 'Všetko, čo malá firma potrebuje ku GDPR, na jednom mieste: záznamy o spracúvaní osobných údajov podľa vzorov (zákazníci, zamestnanci, newsletter, kamery), žiadosti ľudí o ich údaje so stráženou mesačnou lehotou a odpoveďou do Konceptov, register súhlasov, porušenia ochrany údajov so 72 hodinami na oznámenie a dokumenty s údajmi vašej firmy – informácie pre zákazníkov, súhlas, zmluva so sprostredkovateľom a poučenie zamestnanca.' },
    { id: 'modul-eshop', modul: 'eshop', kategoria: 'rozsirenia', nazov: 'Prepojenie s e-shopom', mesacne: 9, ikona: 'cart',
      kratko: 'Objednávky z WooCommerce alebo Shoptetu samy do klientov, faktúr a skladu.',
      popis: 'Jarvis sa každých 30 minút pozrie do vášho e-shopu na WooCommerce alebo Shoptete a nové objednávky spracuje sám: zákazníka zapíše do Klientov, vystaví faktúru (ak ju nevystavuje už e-shop), tovar odpíše zo skladu podľa kódu a tržbu zapíše do Biznisu. Kľúč stačí len na čítanie – do e-shopu Jarvis nič nezapisuje.' },
    /* Jarvis 3.120: Tím a Rezervácie online hotové (Jarvis Brána na stiahnut.apoliak.sk), nové Zmluvy a poistky a AI asistent na web */
    { id: 'modul-tim', modul: 'tim', kategoria: 'rozsirenia', nazov: 'Tím', mesacne: 5, zaCloveka: true, mnozstvo: true, ikona: 'team',
      kratko: 'Spoloční klienti, úlohy a poznámky pre všetkých vo firme.',
      popis: 'Klienti, úlohy a poznámky spoločné pre celú firmu: kto má ktorú zákazku na starosti, čo je hotové a čo po termíne. Kolegov pozvete pozvánkou, každý má svoju rolu a vidí len to, čo mu povolíte, a zmena na jednom počítači sa do pol minúty ukáže na ostatných; keď dvaja zmenia to isté, platí novšia zmena. Zdieľa sa len to, čo je pre tím – Klienti, nástenka Tím v Úlohách a poznámky označené pre tím, súkromné poznámky ostávajú vaše. Údaje idú cez server Jarvisa zašifrované kľúčmi, ktoré má len váš tím – server ich prečítať nevie a kto z tímu odíde, nové zmeny už neuvidí. Platí sa za každého človeka v tíme. Počítač každého človeka v tíme je v cene Tímu a do počtu počítačov vášho plánu sa neráta.' },
    { id: 'modul-rezervacie', modul: 'rezervacie', kategoria: 'rozsirenia', nazov: 'Rezervácie online', mesacne: 15, ikona: 'plan',
      kratko: 'Rezervačný systém pre vašich zákazníkov – termíny v kalendári Jarvisa, čakačka, štatistiky.',
      popis: 'Vaši zákazníci si termín rezervujú sami na vašej rezervačnej stránke (salón, servis, poradňa, kurzy) – vyberú službu, človeka alebo miestnosť, deň a čas z voľných termínov vášho Kalendára. Termín sa sám zapíše do Kalendára Jarvisa a zákazník do Klientov, zákazníkovi príde potvrdenie e-mailom z vašej schránky a pred termínom pripomienka; presunúť alebo zrušiť ho môže sám odkazom z potvrdenia. Keď je plno, zapíše sa do čakačky a dostane e-mail, keď sa termín uvoľní. Pri službe nastavíte prestávku pred ňou a po nej, v Jarvisovi vidíte deň po ľuďoch, kto prišiel a kto nie, históriu každého klienta a štatistiky tržieb. Po návšteve Jarvis zákazníka poprosí o recenziu na Googli. Stránka je v 10 jazykoch, vo farbe vašej firmy a funguje, aj keď je váš počítač vypnutý. Odkaz na ňu dáte na web, Google profil alebo Instagram.' },
    { id: 'modul-zmluvy', modul: 'zmluvy', kategoria: 'rozsirenia', nazov: 'Zmluvy a poistky', mesacne: 5, ikona: 'contract',
      zaklad: '5 zmlúv a poistiek s termínom výpovede a upozornením.',
      kratko: 'Nájom, poistky, energie a leasing s termínmi výpovede – Jarvis sa ozve včas.',
      popis: 'Všetky zmluvy firmy na jednom mieste – nájom, poistky, energie, leasing, telefóny a služby. Jarvis vie, dokedy platia, kedy sa samy predĺžia a dokedy treba poslať výpoveď, a ozve sa s predstihom, týždeň a deň vopred. Výpoveď pripraví ako list v PDF, zo zmluvy v PDF sám vypíše zmluvnú stranu, sumu a termíny a pravidelné platby započíta do prehľadu Kedy dôjdu peniaze. Rozšírenie pridá neobmedzený počet zmlúv, čítanie zmlúv cez AI a výpoveď v PDF.' },
    { id: 'modul-asistent', modul: 'asistent', kategoria: 'rozsirenia', nazov: 'AI asistent na web', mesacne: 15, ikona: 'chat',
      zaklad: 'okienko na vašom webe s kontaktným formulárom – dopyty idú rovno do Klientov.',
      kratko: 'Okienko na vašom webe, ktoré zákazníkom odpovedá z vašich cenníkov a podkladov.',
      popis: 'Na svoj web vložíte jeden riadok kódu (WordPress, Wix, Shoptet aj vlastný web) a vpravo dole sa objaví okienko vo farbe vašej firmy. Návštevníkom odpovedá váš Jarvis – len z toho, čo mu povolíte: služby, ceny, otváracie hodiny a vybrané dokumenty z Firemných znalostí. Keď si nevie rady alebo je počítač vypnutý, ponúkne kontaktný formulár a dopyt príde rovno do Klientov. Odpovede idú cez váš vlastný API kľúč alebo offline model, každú otázku a odpoveď vidíte v Jarvisovi.' },

    /* Jarvis 3.151 (Alex 13. 11. 2026: „tie letenky to bude za nejaký príplatok … dobre naceň“): 50 € ročne ako Going Premium;
       3.179.84: ceny všetkých aeroliniek z Aviasales Data API cez Bránu – Ryanair, Wizz Air, Google a Invia automatické sťahovanie
       v predávanom Jarvisovi zakazujú; ubytovanie a zájazdy sú odkazy, počasie z NASA POWER */
    { id: 'modul-letenky', modul: 'letenky', kategoria: 'rozsirenia', nazov: 'Letenky + oddych', mesacne: 5, ikona: 'plane',
      zaklad: 'najlacnejšie spiatočné letenky všetkých aeroliniek z jedného letiska – desať najlacnejších destinácií.',
      kratko: 'Lacné letenky všetkých aeroliniek zo štyroch letísk naraz, ďalšie termíny, počasie a strážca cien.',
      popis: 'Zadáte obdobie, koľko nocí chcete ostať a najvyššiu cenu – Jarvis prehľadá ceny všetkých aeroliniek z Bratislavy, Viedne, Košíc aj Budapešti a ukáže najlacnejšie spiatočné letenky s časmi odletu aj ďalšie aerolinky na tej istej trase. Ceny pochádzajú z vyhľadávaní na Aviasales za posledné dva dni, preto sa môžu zmeniť – presnú cenu a kúpu vám ukáže Aviasales. Pri každej destinácii ďalšie termíny, počasie v tom mesiaci, fotka miesta a odkaz na ubytovanie presne na dni letu; zájazdy s letom, hotelom a stravou vám Jarvis otvorí na Invia.sk. Strážca cien pozrie vaše hľadanie každé 3 hodiny a ozve sa upozornením, keď sa objaví lacnejší let. Základ v každom Jarvisovi: jedno letisko a desať najlacnejších destinácií.' },

    /* Jarvis 3.179.83 (Alex 11.–12. 12. 2026: „… a že by ten offline model vedel spravovať socialne siete daným firmám“, „nech to
       zarába“): Klipy na siete a zverejňovanie na siete každej firmy – 15 € ako Rezervácie online; AI strih ostáva v každom Jarvise */
    { id: 'modul-siete', modul: 'siete', kategoria: 'rozsirenia', nazov: 'Sociálne siete', mesacne: 15, ikona: 'chart',
      zaklad: 'Strih videa podľa textu – zmazaná veta zmizne z videa, preč „ehm“ a ticho, titulky slovo po slove vo farbách firmy a formát pre každú sieť',
      kratko: 'Facebook, Instagram, LinkedIn a YouTube každej firmy zvlášť – schválené príspevky Jarvis zverejní sám v ich čas',
      popis: 'Z dlhého videa krátke klipy s titulkami a príspevky, ktoré Jarvis sám zverejní na Facebooku, Instagrame, LinkedIne a YouTube každej firme zvlášť – plán a texty navrhne offline model alebo pripojená AI služba. V Štatistikách uvidíte pri zverejnených príspevkoch reakcie, označenia Páči sa mi, komentáre, zdieľania a zhliadnutia priamo z Facebooku, Instagramu a YouTube – každú sieť zvlášť, tak ako ich sieť dáva; LinkedIn ich bez svojho schválenia nedáva.',
      poznamka: 'Na pripojenie sietí potrebujete vlastné bezplatné aplikácie vývojára Meta a LinkedIn (tá vyžaduje firemnú stránku na LinkedIne) a Google nastavený v Jarvisovi – návod je v Jarvisovi. Facebook: stránka, ktorú spravujete; Instagram: profesionálny účet prepojený so stránkou; LinkedIn: zatiaľ len osobný profil, prihlásenie platí 60 dní; TikTok zatiaľ nie. Príspevok vyjde, keď Jarvis v jeho čas beží.' },

    { id: 'appka', kategoria: 'sluzby', nazov: 'Appka na mieru v Jarvisovi', cena: 490, ikona: 'app',
      kratko: 'Malá appka presne pre váš biznis – evidencia, kalkulačka, formulár.',
      popis: 'Naprogramujem appku, ktorá vo vašom biznise chýba, a pridám ju do Jarvisa: evidencia (napr. zákaziek, áut, revízií), kalkulačka cien, objednávkový formulár či prehľad. Cena platí pre malú appku; väčšiu dohodneme vopred.' },
    { id: 'hodina', kategoria: 'sluzby', nazov: 'Hodina práce na mieru', cena: 45, ikona: 'clock', mnozstvo: true,
      kratko: 'Úprava, nová funkcia, napojenie alebo pomoc – účtuje sa po hodinách.',
      popis: 'Hodina mojej práce na vašom Jarvisovi: úprava správania, nová funkcia, napojenie na službu, ktorú používate, alebo pomoc s čímkoľvek okolo Jarvisa.' },
    { id: 'balik-5h', kategoria: 'sluzby', nazov: 'Balík 5 hodín práce', cena: 199, ikona: 'clock',
      kratko: '5 hodín práce na mieru výhodnejšie, platnosť 6 mesiacov.',
      popis: 'Päť hodín práce na mieru, ktoré čerpáte postupne počas 6 mesiacov. Oproti jednotlivým hodinám ušetríte 26 €.' },
    { id: 'skolenie', kategoria: 'sluzby', nazov: 'Zaškolenie tímu online', cena: 89, ikona: 'team',
      kratko: '90 minút pre ľudí vo vašej firme, do 6 účastníkov.',
      popis: 'Online zaškolenie pre váš tím: ako sa Jarvisa pýtať, ako pracovať s poštou, úlohami a klientmi a čo robiť, keď niečo nejde. Do 6 účastníkov, 90 minút, so záznamom.' },
    { id: 'prenos-pc', kategoria: 'sluzby', nazov: 'Prenos Jarvisa na nový počítač', cena: 79, ikona: 'move',
      kratko: 'Nový počítač, rovnaký Jarvis – so všetkými dátami a prihláseniami.',
      popis: 'Kupujete nový počítač? Prenesiem Jarvisa aj so všetkými dátami, históriou a nastaveniami, pripojím účty a skontrolujem, že všetko funguje ako predtým.' },
    /* 4. 12. 2026 skrytá (návrh na zárobok, Alex: „Áno, TOP 5“): sľub „do 2 hodín“ sa pri hodine Alexovho času týždenne
       a maturite nedá dodržať – v obchode sa neukazuje, kým ju Alex znova nezapne (kategoria 'sluzby') */
    { id: 'expres', kategoria: 'skryte', nazov: 'Expresná pomoc do 2 hodín', cena: 39, ikona: 'bolt',
      kratko: 'Keď niečo horí: ozvem sa do 2 hodín v pracovný deň.',
      popis: 'Jednorazová pomoc, keď to nepočká: ozvem sa do 2 hodín v pracovný deň medzi 8:00 a 18:00 a vec vyriešime cez zdieľanie obrazovky.' },

    { id: 'balik-zivnostnik', kategoria: 'baliky', nazov: 'Jarvis pre živnostníka', cena: 498, ikona: 'pack', balik: { plan: 'biznis', mesiacov: 12 },
      kratko: 'Inštalácia, plán Biznis na 12 mesiacov, Obchodník na mieru a zaškolenie.',
      popis: 'Všetko, čo živnostník potrebuje na prvý rok: inštalácia a nastavenie, plán Biznis na 12 mesiacov (až 3 počítače, Jarvis v mobile), Obchodník nastavený na váš biznis a online zaškolenie.',
      vBaliku: ['Inštalácia a nastavenie Jarvisa', 'Plán Biznis na 12 mesiacov', 'Jarvis v mobile', 'Obchodník na mieru', 'Zaškolenie online (90 min)'] },
    { id: 'balik-firma', kategoria: 'baliky', nazov: 'Jarvis pre firmu', cena: 789, ikona: 'pack', balik: { plan: 'pro', mesiacov: 12 },
      kratko: 'Inštalácia, plán Pro na 12 mesiacov, 2 ďalšie počítače, prenos dát a zaškolenie tímu.',
      popis: 'Jarvis pre celú malú firmu na prvý rok: inštalácia, plán Pro na 12 mesiacov (offline AI a hodina práce na mieru každý mesiac), Jarvis na ďalšie dva počítače, prenos kontaktov a dát a zaškolenie tímu.',
      vBaliku: ['Inštalácia a nastavenie Jarvisa', 'Plán Pro na 12 mesiacov', 'Jarvis na 2 ďalšie počítače', 'Vlastný offline AI model', 'Prenos kontaktov a dát', 'Zaškolenie tímu online (90 min)'] },

    { id: 'predlzenie', kategoria: 'skryte', nazov: 'Predĺženie licencie', ikona: 'plan',
      kratko: 'Predplatné Jarvisa na ďalšie obdobie.', popis: 'Predĺženie vašej licencie Jarvisa o ďalšie obdobie podľa plánu.' }
  ],

  /* Odvetvové balíky rozšírení (stránka Pre firmy): moduly + nastavenie pre odbor lacnejšie ako samostatne. */
  odvetvia: [
    { id: 'uctovnictvo', nazov: 'Účtovná kancelária', ikona: 'invoice', mesacne: 19, moduly: ['doklady', 'faktury', 'znalosti'], navyse: 'Termíny DPH, preddavkov a odvodov v Daňovom kalendári',
      text: 'Doklady klientov z pošty rovno do tabuliek, faktúry s upomienkami a odpovede podľa vašich postupov.' },
    { id: 'remeslo', nazov: 'Remeselník a stavebná firma', ikona: 'deal', mesacne: 15, moduly: ['faktury', 'hovory'], navyse: 'Fotky zo stavby z mobilu ku zákazke',
      text: 'Ponuka, zákazka, fotky zo stavby, výkaz hodín a faktúra – všetko pri jednom zákazníkovi.' },
    { id: 'eshop', nazov: 'E-shop', ikona: 'cart', mesacne: 25, moduly: ['eshop', 'faktury', 'recenzie', 'doklady'], navyse: 'Nastavenie prepojenia so Shoptetom alebo WooCommerce v cene',
      text: 'Objednávky z e-shopu, odpovede zákazníkom vo vašom štýle, recenzie a doklady pre účtovníčku.' },
    { id: 'salon', nazov: 'Salón a služby', ikona: 'plan', mesacne: 15, moduly: ['rezervacie', 'recenzie'], navyse: 'Pripomienky termínov klientom',
      text: 'Zákazníci si rezervujú sami, Jarvis im pripomenie termín a po návšteve požiada o recenziu.' },
    { id: 'gastro', nazov: 'Gastro', ikona: 'pack', mesacne: 15, moduly: ['sklad', 'reporty', 'recenzie'], navyse: 'Objednávky dodávateľom e-mailom',
      text: 'Sklad surovín s upozornením, objednávky dodávateľom, týždenný prehľad tržieb a recenzie hostí.' }
  ],

  /* Hlavné časti Jarvisa (stránka Funkcie a úvod). */
  casti: [
    { id: 'ai', nazov: 'AI chat so všetkými vašimi AI', text: 'ChatGPT, Claude aj Gemini cez váš API kľúč v jednom okne, k tomu offline model. Jarvis sám vyberie model a hĺbku odpovede. Až 6 úloh naraz v rôznych chatoch.' },
    { id: 'agent', nazov: 'Robí prácu na počítači', text: 'Číta a vytvára PDF, Word a Excel, spája a vypĺňa dokumenty, pracuje v prehliadači s vašimi prihláseniami a ovláda okná programov. Pred odoslaním, platbou, nákupom alebo zmazaním sa vždy spýta. Heslá nikdy nepíše.' },
    { id: 'posta', nazov: 'Pošta s plným prístupom', text: 'Gmail aj firemné schránky na jednom mieste. „Pozri mi maily“ a máte zhrnutie s odkazmi, pri správe návrh odpovede, ktorý odošlete dvoma klikmi. Nepodstatné a nedoručiteľné maily upratanie jedným tlačidlom.' },
    { id: 'obchodnik', nazov: 'Obchodník', text: 'Každých 15 minút prečíta firemné schránky, záujemcov zapíše do Klientov, pripraví odpoveď vo vašom štýle a pripomenie ponuku bez odpovede aj nezaplatenú prácu. Nič neodíde samo.' },
    { id: 'biznis', nazov: 'Biznis a klienti', text: 'Tržby a výdavky po mesiacoch, mesačný cieľ, čo čaká na zaplatenie, stav vašich webov a certifikátov. Klienti od záujmu po zaplatenie, cenové ponuky ako PDF a databáza firiem z registra podľa IČO.' },
    { id: 'ulohy', nazov: 'Úlohy, kalendár a pripomienky', text: 'Vlastná nástenka ako Trello s termínmi, štítkami a opakovaním, pridanie úlohy vetou „zajtra o 9 zavolať dodávateľovi“. Kalendár so sviatkami a meninami, budík, časovač a pripomienky.' },
    { id: 'hlas', nazov: 'Hlas a zápisy zo stretnutí', text: 'Podržte kláves a diktujte do ľubovoľného okna – prepis beží offline na vašej grafickej karte. Nahrajte poradu alebo hovor a dostanete prepis s tým, kto hovoril, a zápis s úlohami.' },
    { id: 'automatizacia', nazov: 'Automatizácia', text: 'Naplánujte prácu, ktorú Jarvis spraví sám: každé ráno prehľad pošty, v piatok faktúry z pošty do Excelu, každé 4 hodiny kontrola webu. Keď treba váš súhlas, pošle upozornenie a počká.' },
    { id: 'mobil', nazov: 'Jarvis v mobile', text: 'Chat, pošta, úlohy a schvaľovanie v telefóne cez súkromné šifrované spojenie s vaším PC. Úloha z mobilu beží na počítači do konca, aj keď telefón zamknete.' },
    { id: 'okno', nazov: 'Všetko v jednom okne', text: 'Prehliadač s kartami a heslami, súbory s náhľadmi Wordu, Excelu a PDF, terminál, WhatsApp, Teams a Discord – z Jarvisa netreba odchádzať. Ctrl + K nájde čokoľvek, Alt + S spraví výstrižok obrazovky.' },
    { id: 'efaktury', nazov: 'E-faktúry pripravené na rok 2027', text: 'Kontrola, zobrazenie a vystavenie e-faktúr podľa európskej normy EN 16931 a Peppol BIS 3.0, celé offline. E-faktúru z prílohy v pošte skontrolujete jedným klikom.' },
    { id: 'sukromie', nazov: 'Súkromie a bezpečnosť', text: 'Dáta sú vo vašom počítači, heslá šifruje Windows a AI ich nikdy nedostane. Antivírus a VPN jedným klikom, Inkognito pošle firmám žiadosti o výmaz vašich údajov podľa GDPR.' }
  ],

  /* Appky v Jarvisovi zákazníka (podľa Jarvis\public\mini\catalog.json). Nikdy appky, ktoré má len predajca –
     PERSONAL_APPS v Jarvis\src\lib\funkcie.mjs (napr. Generátor licencií); čo sa zámerne nevypisuje, je v README. */
  appky: [
    { kategoria: 'Každý deň', polozky: [
      ['Poznámky', 'Rýchle poznámky s hľadaním, pripnutím a úpravou cez AI'],
      ['Počasie', 'Teraz, na hodiny a na 7 dní pre vaše mesto'],
      ['Hodiny', 'Časovač, stopky, budík, Pomodoro, pripomienky, odpočty a svetový čas'],
      ['Kalkulačka', 'Výpočty s históriou, DPH, percentá, jednotky a meny podľa ECB'],
      ['Prekladač', 'Preklad a úprava textu cez vašu AI, 12 jazykov'],
      ['Rádio', 'Slovenské aj svetové rádiá naživo, obľúbené po ruke'],
      ['Schránka', 'Čo ste kopírovali – znova jedným klikom, pripnuté texty'],
      ['Návyky', 'Denné návyky so sériami a mapou celého roka'],
      ['Kalendár', 'Mesiac so sviatkami a meninami, udalosti s pripomienkou'],
      ['Diktafón', 'Hlasové poznámky prepísané na text priamo v počítači'],
      ['Peniaze', 'Príjmy a výdavky po mesiacoch, kategórie a predplatné'],
      ['Akcie', 'Akcie, ETF a krypto – graf, čísla firmy, analytici, správy, portfólio v eurách a upozornenia na cenu'],
      ['Čítačka článkov', 'Článok bez reklám a vyskakovačiek, AI zhrnutie a čítanie nahlas'],
      ['Cvičenie', 'Intervalový tréning – Tabata, HIIT, plank, Jarvis hlási cviky'],
      ['Dátumy a lehoty', 'Posledný deň lehoty podľa zákona, pracovné dni, sviatky a fond pracovného času'],
      ['Kto komu koľko', 'Spoločné výdavky na výlete či chate – kto komu pošle koľko, najmenej platbami'],
      ['Trezor', 'Heslá a poznámky na nástenke s kartami, šifrované AES-256, úplne offline'],
      ['Zásielky', 'Balíky z pošty samé – kde sú, kód na vyzdvihnutie a odkaz na sledovanie (Packeta, SPS, GLS, DPD, pošta…)'],
      ['Záruky', 'Bločky a záručné listy na jednom mieste – Jarvis pripomenie koniec záruky a pripraví reklamáciu'],
      ['Triedenie pošty', 'Jarvis sám triedi poštu zo všetkých schránok, newslettre odloží (notifikácie len od vybraných odosielateľov), upozorní len na dôležité a ráno a večer dá krátky prehľad – nič neodošle ani nezmaže']
    ] },
    { kategoria: 'Práca', polozky: [
      ['Obchodník', 'Záujemcovia zo schránok, pripravené odpovede a pripomienky – vy len odošlete'],
      ['Klienti · CRM', 'Zákazky od záujmu po zaplatenie, ľudia a firmy s posledným kontaktom a ďalším krokom'],
      ['Databáza kontaktov', 'Firmy a ľudia s číslami – z pošty, Excelu a webov, z registra podľa IČO konatelia a tržby'],
      ['Cenová ponuka', 'Ponuka pre klienta s položkami a DPH ako PDF jedným klikom'],
      ['Pohľadávky', 'Kto vám koľko dlží a ako dlho po splatnosti – podľa zákazníka, s CSV pre Excel'],
      ['Texty pre firmu', 'Príspevky, odpovede na recenzie, ponuky e-mailom a reklamy cez AI'],
      ['Kalendár príspevkov', 'Príspevky na LinkedIn, Facebook, Instagram a TikTok v kalendári – AI napíše mesiac naraz, Jarvis pripomenie čas'],
      ['Prezentácie', 'Z témy hotová prezentácia v PowerPointe s logom a farbami firmy – na snímkach podstata, reč v poznámkach'],
      ['Zápis zo stretnutia', 'Nahrajte hovor alebo poradu – prepis s tým, kto hovoril, a AI zápis s úlohami'],
      ['Výkaz práce', 'Stopky na projekty a klientov, hodiny × sadzba, výkaz pre klienta a CSV'],
      ['Odrátané hodiny', 'Šichty a pichačky, hodiny × hodinovka so sobotou, nedeľou a sviatkami, sedí výplata – výpis pre šéfa, CSV a kalendár'],
      ['Podpora', 'Tikety zákazníkov s číslom, stavom a sľúbeným časom odpovede – odpovedáte e-mailom z Pošty a odpoveď zákazníka si Jarvis vezme do tiketu sám'],
      ['Ľudia', 'Dovolenky, PN a lekár so schválením, nárok na dovolenku so sviatkami SK a CZ, tímový kalendár a dochádzka s výkazom pre účtovníčku'],
      ['Wiki', 'Firemná wiki v strome – postupy, návody a dohody s verziami, obľúbenými, zámkom a košom'],
      ['Servisné pripomienky', 'Pravidelný servis a revízie zákazníkov – Jarvis včas pripomenie termín a pripraví zákazníkovi mail do Konceptov'],
      ['Kniha jázd', 'Jazdy autom pre firmu, tankovanie a spotreba, cestovné náhrady, STK, známka a PZP včas – export pre účtovníčku'],
      ['Mzdová kalkulačka', 'Čistá mzda, cena práce, živnosť a mzda či dividenda podľa pravidiel na rok 2026'],
      ['Daňový kalendár', 'Termíny DPH, preddavkov, odvodov a daňového priznania podľa vašej firmy – posunuté na pracovný deň, s odhadom DPH a strážením obratu pre DPH'],
      ['Podpis do mailu', 'Pekný podpis do e-mailu s logom a kontaktmi – skopírujete ho do Gmailu, Outlooku aj Pošty'],
      ['PDF nástroje', 'Spojiť, rozdeliť, otočiť a preusporiadať strany, obrázky do PDF'],
      ['Zmenšovač PDF', 'PDF pod 1 MB – zmenší len obrázky, text ostane textom, originál sa nemení'],
      ['Text z obrázka', 'Text zo snímky obrazovky alebo obrázka, offline vo Windows'],
      ['QR kódy', 'QR na odkaz, Wi-Fi, kontakt a QR platbu PAY by square'],
      ['Kontakty a tabuľky', 'CSV a Excel: duplicity preč, kontrola e-mailov, filter, rozdelenie'],
      ['Snímky obrazovky', 'Snímka so šípkami, rámčekmi, textom a zakrytím citlivých vecí'],
      ['Nahrávanie obrazovky', 'Obrazovka alebo okno so zvukom a mikrofónom do videa'],
      ['Video a zvuk', 'Video pod zvolené MB, vystrihnutá časť, zvuk do MP3, GIF'],
      ['Strážca stránok', 'Sleduje weby (výzvy, ceny, inzeráty) a ozve sa, keď sa na nich niečo zmení'],
      ['Control Center – stráženie webov', 'Beží všetko, čo máte online? Každý web na vlastnom intervale, incidenty s dĺžkou výpadku, SSL certifikáty a audit so snímkami'],
      ['Kontrola webu', 'SEO a technika webu za pár sekúnd – s radami, čo opraviť'],
      ['Prehľad webu', 'Celý web stránku po stránke – nefunkčné odkazy, SEO chyby, sitemap.xml'],
      ['SEO kód pre web', 'Titulok, popis, zdieľanie, firma pre Google a robots.txt – s náhľadom v Google'],
      ['Obrázky pre web', 'Zmenšiť a previesť do WebP alebo JPEG, aj veľa naraz'],
      ['Favicon a ikony', 'Z loga všetky ikony webu – favicon.ico, Apple, Android, manifest'],
      ['Farby', 'Odtiene, kontrast podľa WCAG, kvapkadlo a uložené palety']
    ] },
    { kategoria: 'Vývoj', polozky: [
      ['HTML tester', 'Vložte HTML a hneď vidíte web na počítači, tablete aj mobile, s chybami na červeno'],
      ['Servery · WinSCP', 'Súbory na vašich serveroch cez SFTP, FTP aj SCP – nahrať, stiahnuť, upraviť'],
      ['Vývojár', 'JSON, Base64, URL, hash, UUID, JWT, čas a regex'],
      ['Text', 'Počítadlo, bez diakritiky, slug, veľké a malé písmená, riadky'],
      ['Heslá', 'Silné heslá a ľahko zapamätateľné frázy, sila hesla'],
      ['Porovnať texty', 'Čo pribudlo a čo zmizlo medzi dvoma verziami textu'],
      ['Symboly a emoji', 'Úvodzovky, pomlčky, €, ×, šípky a emoji podľa slova']
    ] },
    { kategoria: 'Počítač', polozky: [
      ['Disk', 'Čo zaberá miesto na disku, priečinok po priečinku'],
      ['Rýchlosť internetu', 'Ping, sťahovanie a odosielanie, história meraní'],
      ['Ping a Wi-Fi', 'Ping na router a do internetu každú sekundu, výpadky Wi-Fi, signál a kanál'],
      ['Sieť a DNS', 'DNS, e-mailová doména (SPF, DKIM, DMARC), SSL certifikát, ping, porty'],
      ['O počítači', 'Procesor, grafika, pamäť, disky, batéria a Windows'],
      ['Programy v Jarvisovi', 'Git, Node.js a Ollama priamo v Jarvisovi namiesto samostatných aplikácií'],
      ['Hromadné premenovanie', 'Veľa súborov naraz – bez diakritiky, číslovanie, nájsť a nahradiť, vrátiť späť'],
      ['Duplicitné súbory', 'Rovnaké súbory podľa obsahu – kópie navyše do Koša, jedna vždy ostane'],
      ['Čas pri PC', 'Koľko času v ktorom programe – po dňoch, jedným klikom do Výkazu práce'],
      ['Upratovač', 'Roztriedi Stiahnuté do priečinkov – nič nemaže, dá sa vrátiť']
    ] },
    { kategoria: 'Učenie', polozky: [
      ['Slovíčka', 'Kartičky s opakovaním v pravý čas – AI ich vyrobí z textu'],
      ['Písanie všetkými desiatimi', 'Rýchlosť a presnosť písania na slovenských textoch'],
      ['Encyklopédia', 'Wikipédia po slovensky priamo v Jarvisovi, zhrnutie a čítanie nahlas'],
      ['Kvíz', 'AI kvíz na hocijakú tému – aj na maturitu, s vysvetlením'],
      ['Maturita tréner', 'Otázky z oficiálnych testov maturity zo SJL a ANJ, opakovanie v pravý čas, krátke odpovede opraví AI'],
      ['Graf funkcií', 'Funkcie ako v škole – graf, nulové body, priesečníky a tabuľka hodnôt'],
      ['Zemepis', 'Vlajky a hlavné mestá – kvíz pre Európu aj celý svet'],
      ['EduPage', 'Školský rozvrh so suplovaním z EduPage priamo v Jarvisovi'],
      ['Poznámky zo školy', 'Učivo podľa predmetov ako vo Worde – ukladá sa samo do počítača aj bez internetu, nič sa nestratí']
    ] },
    { kategoria: 'Hry', polozky: [
      ['2048', 'Spájajte čísla až do 2048'], ['Sudoku', 'Tri obtiažnosti, poznámky, kontrola a čas'],
      ['Piškvorky', 'Päť v rade proti Jarvisovi'], ['Pexeso', 'Nájdite páry, rekordy podľa veľkosti'],
      ['Had', 'Klasický had, zrýchľuje sa'], ['Náhoda', 'Kocky, minca, číslo a rozdelenie do tímov'],
      ['Šach', 'Šach proti Jarvisovi v troch úrovniach'], ['Míny', 'Hľadanie mín, prvý klik je vždy bezpečný'],
      ['Kocky', 'Padajúce kocky s tieňom a odložením'], ['Solitér', 'Klondike s 1 alebo 3 kartami'],
      ['Štvorka', 'Štyri v rade proti Jarvisovi alebo vo dvojici'], ['Slovko', 'Slovenské Wordle, každý deň nové slovo'],
      ['Arkanoid', 'Pálka, loptička a tehly – 6 levelov']
    ] }
  ],

  otazky: [
    ['Môžem si Jarvisa najprv vyskúšať?', 'Áno. Jarvisa si stiahnete zadarmo a 7 dní používate celého okrem platených rozšírení – bez licenčného kľúča, bez karty a bez záväzku. Keď si vyberiete plán, licenčný kľúč vložíte do toho istého Jarvisa a pokračujete ďalej. Keď si plán nevyberiete, Jarvis sa po 7 dňoch uzamkne, nič neplatíte a vaše dáta ostanú v počítači. Každé platené rozšírenie si potom ešte raz vyskúšate 7 dní naplno priamo v Jarvisovi.'],
    ['Na akom počítači Jarvis beží?', 'Na Windows 10 alebo 11 (64-bit). Odporúčame aspoň 16 GB RAM. Pre vlastný offline AI model je vhodná grafika NVIDIA s 12 GB pamäte alebo 32 GB RAM – pred objednávkou vám počítač rád skontrolujem.'],
    ['Musím mať predplatné ChatGPT alebo Claude?', 'Nie. Jarvis použije váš vlastný API kľúč (Claude, ChatGPT, Gemini a ďalšie služby), ktorý platíte priamo poskytovateľovi podľa použitia, bez mojej prirážky. Ide aj bez kľúča, s offline modelom priamo v počítači. Či sa dá v Jarvisovi použiť aj predplatné ChatGPT Plus, Claude Pro alebo Gemini, určujú podmienky ich poskytovateľa, preto ho nesľubujem.'],
    ['Čo presne dostanem za inštaláciu?', 'Jarvisa nainštalovaného a nastaveného na vašu prácu: pripojené AI účty, poštu, kalendár a WhatsApp, nastavené firmy, ceny a štýl odpovedí, import kontaktov, 60 minút zaškolenia a 14 dní prednostnej pomoci. Inštalácia je na želanie a platí sa raz – 99 €. Stiahnuť a nainštalovať si Jarvisa viete aj sami zadarmo.'],
    ['Prečo sa platí mesačne?', 'Mesačný plán je licencia na používanie Jarvisa a starostlivosť oň: priebežné aktualizácie a nové funkcie, opravy, kontrola po každej novej verzii a podpora podľa plánu. Ročne zaplatíte 12 mesiacov za cenu 10.'],
    ['Čo keď prestanem platiť?', 'Licencia platí do posledného zaplateného dňa. Potom máte 14 dní na obnovenie, kým sa Jarvis uzamkne. Vaše dáta ostávajú vo vašom počítači a môžete si ich kedykoľvek vyexportovať.'],
    ['Kde sú moje dáta a kto ich vidí?', 'Všetko je vo vašom počítači. Heslá šifruje Windows a AI ich nikdy nedostane. Text, ktorý napíšete, ide iba AI službe, ktorú zvolíte – pri offline modeli ostáva vo vašom počítači. Keď si AI niečo hľadá na internete, hľadané slová dostane vyhľadávač DuckDuckGo alebo Bing. Ja ako predajca k vašim dátam prístup nemám; pri vzdialenej pomoci len počas pripojenia, ktoré sami povolíte a kedykoľvek ukončíte.'],
    ['Ako prebieha inštalácia?', 'Sami: stiahnete inštalátor, spustíte ho a napíšete svoje meno – trvá to pár minút. Ak si objednáte inštaláciu u mňa, po zaplatení sa dohodneme na termíne. Inštalácia trvá zvyčajne 2 – 3 hodiny cez zdieľanie obrazovky, v okolí Senca a Bratislavy aj osobne. Vy pri tom len prihlásite svoje účty – heslá nezadávam ja.'],
    ['Môžem Jarvisa vidieť pred objednávkou?', 'Áno – stiahnite si ho a 7 dní ho skúšajte zadarmo. Ak chcete, napíšte mi a dohodneme aj krátky videohovor, na ktorom vám Jarvisa ukážem naživo a odpoviem na otázky.'],
    ['Funguje aj na Macu alebo v mobile?', 'Jarvis beží na Windows. V mobile (iPhone aj Android) ho máte cez súkromné spojenie s vaším počítačom – ten musí byť zapnutý. Na Mac zatiaľ nie je.'],
    ['Robí Jarvis niečo bez môjho súhlasu?', 'Čítanie a bežné veci robí hneď a dá vedieť. Pred odoslaním mailu, platbou, nákupom, zmazaním, zverejnením alebo potvrdením niečoho sa vždy spýta. Heslá nikdy nepíše – prihlasujete sa sami.'],
    ['Koľko počítačov môžem mať?', 'Podľa plánu: Štart 1, Biznis 3 a Pro 5 počítačov. Počítač každého človeka v Tíme je v cene Tímu a do plánu sa neráta; Jarvis v mobile sa neráta vôbec. Na ďalší počítač si Jarvisa nainštalujete sami; ak to mám urobiť ja, inštalácia stojí 99 €.'],
    ['Môžem zmeniť plán?', 'Kedykoľvek. Vyšší plán platí od zaplatenia rozdielu, nižší od ďalšieho obdobia.'],
    ['Ako sa platí?', 'Prevodom na účet podľa objednávky – pri slovenských bankách stačí naskenovať QR kód. Mesačný plán sa platí vopred na mesiac, ročný na 12 mesiacov. Po zaplatení vám pošlem licenčný kľúč e-mailom. Platba kartou pribudne.'],
    ['Môžem od zmluvy odstúpiť?', 'Spotrebiteľ môže od zmluvy uzavretej na diaľku odstúpiť do 14 dní bez udania dôvodu. Ak pri objednávke požiada, aby som začal skôr, zaplatí len pomernú časť za už poskytnuté plnenie a po úplnom poskytnutí služby alebo začatí dodávania digitálneho obsahu právo na odstúpenie zaniká. Podrobnosti sú v obchodných podmienkach.'],
    ['Čo keď sa niečo pokazí?', 'Jarvis sa po každej aktualizácii sám skontroluje a chybu zapíše. Napíšte mi a ozvem sa v čase podľa vášho plánu.']
  ]
};
