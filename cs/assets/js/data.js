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
    { id: 'start', nazov: 'Start', mesacne: 15, pc: 1, pre: 'Pro jednoho člověka, který chce mít všechno v jednom okně.',
      body: ['Všechny funkce a 70+ aplikací', 'Základ každého rozšíření v ceně – např. výzva k úhradě s QR, záloha jedním klikem, prověření firmy, servisní připomínky', '1 počítač', 'Průběžné aktualizace a nové funkce', 'Podpora e-mailem do 2 pracovních dnů'] },
    { id: 'biznis', nazov: 'Business', mesacne: 29, pc: 3, odporucany: true, pre: 'Pro živnostníka a malou firmu, která žije poštou a klienty.',
      body: ['Vše ze Startu', 'Až 3 počítače', 'Jarvis v mobilu – nastavení v ceně', 'Podpora do 1 pracovního dne', 'Vzdálená pomoc jednou měsíčně', 'Kontrola a doladění jednou za čtvrtletí'] },
    { id: 'pro', nazov: 'Pro', mesacne: 49, pc: 5, pre: 'Pro firmu, která chce Jarvise přizpůsobit své práci.',
      body: ['Vše z Businessu', 'Až 5 počítačů', 'Vlastní offline AI model – nastavení v ceně', '1 hodina práce na míru každý měsíc', 'Podpora do 4 hodin v pracovní dny i telefonicky', 'Nové funkce dříve než ostatní'] }
  ],
  porovnanie: [
    ['Všechny funkce a 70+ aplikací', true, true, true],
    ['Základ každého rozšíření (výzva k úhradě s QR, ruční doklady, 10 firemních dokumentů, záloha, QR na recenze, prověření firmy, 2 šablony dokumentů, servisní připomínky)', true, true, true],
    ['Počet počítačů', '1', '3', '5'],
    ['Aktualizace a nové funkce', true, true, true],
    ['Podpora e-mailem', 'do 2 prac. dnů', 'do 1 prac. dne', 'do 4 hodin'],
    ['Telefonická podpora', false, false, true],
    ['Vzdálená pomoc přes sdílení obrazovky', false, '1× měsíčně', 'podle potřeby'],
    ['Jarvis v mobilu (nastavení)', '59 €', 'v ceně', 'v ceně'],
    ['Vlastní offline AI model (nastavení)', '149 €', '149 €', 'v ceně'],
    ['Kontrola a doladění Jarvise', false, 'jednou za čtvrtletí', 'jednou měsíčně'],
    ['Práce na míru', false, false, '1 hodina měsíčně'],
    ['Nové funkce dříve (testovací verze)', false, false, true]
  ],
  instalaciaObsahuje: [
    'Instalace Jarvise na váš počítač – na dálku, v Senci, Bratislavě a okolí i osobně',
    'Připojení vašich API klíčů k AI (například Claude, ChatGPT nebo Gemini)',
    'Připojení pošty (všech vašich schránek), kalendáře a WhatsAppu',
    'Nastavení podle vaší práce: menu, firmy, ceny, podpis a styl odpovědí',
    'Import kontaktů z jednoho zdroje (Excel, Outlook nebo telefon)',
    '60 minut zaškolení, dokud nebudete vědět, co kde je',
    '14 dní přednostní pomoci po instalaci',
    'Licence na první počítač'
  ],

  /* Obchod. kategoria: plany | doplnky | sluzby | baliky. cena = jednorazovo; plán má cenu z plany[]. */
  kategorie: [
    { id: 'plany', nazov: 'Instalace a plány' },
    { id: 'doplnky', nazov: 'Doplňky' },
    { id: 'rozsirenia', nazov: 'Rozšíření pro firmy' },
    { id: 'sluzby', nazov: 'Služby' },
    { id: 'baliky', nazov: 'Balíčky' }
  ],
  produkty: [
    { id: 'instalacia', kategoria: 'plany', nazov: 'Instalace a nastavení Jarvise', cena: 99, ikona: 'install',
      kratko: 'Jarvis nainstalovaný a nastavený na vaši práci. Na přání – stáhnout a nainstalovat si ho můžete i sami.',
      popis: 'Jarvise vám nainstaluji a nastavím tak, abyste ho od prvního dne používali na skutečnou práci – ne na zkoušení. Připojíme vaše AI účty, poštu i kalendář, nastavíme firmy, ceny a styl odpovědí a za hodinu vám ukážu všechno podstatné.',
      obsahuje: 'instalacia', poznamka: 'Platí se jednou. K instalaci si vyberete měsíční nebo roční plán.' },
    { id: 'plan-start', kategoria: 'plany', plan: 'start', nazov: 'Plán Start', ikona: 'plan',
      kratko: '1 počítač, všechny funkce, aktualizace a podpora e-mailem.',
      popis: 'Celý Jarvis se všemi funkcemi pro jednoho člověka na jednom počítači. Aktualizace a nové funkce přicházejí samy, na dotazy odpovídám e-mailem do 2 pracovních dnů.' },
    { id: 'plan-biznis', kategoria: 'plany', plan: 'biznis', nazov: 'Plán Business', ikona: 'plan',
      kratko: 'Až 3 počítače, Jarvis v mobilu a rychlejší podpora.',
      popis: 'Pro živnostníka nebo malou firmu: Jarvis až na třech počítačích, v mobilu (nastavení v ceně), podpora do jednoho pracovního dne, jednou měsíčně vzdálená pomoc a jednou za čtvrtletí kontrola, zda vše běží, jak má.' },
    { id: 'plan-pro', kategoria: 'plany', plan: 'pro', nazov: 'Plán Pro', ikona: 'plan',
      kratko: 'Až 5 počítačů, offline AI, hodina práce na míru měsíčně.',
      popis: 'Jarvis přizpůsobený vaší firmě: až pět počítačů, vlastní offline AI model nastavený v ceně, každý měsíc hodina práce na míru (nová funkce, automatizace, napojení) a podpora do 4 hodin v pracovní dny i telefonicky.' },

    { id: 'dalsi-pc', kategoria: 'doplnky', nazov: 'Jarvis na další počítač', cena: 99, ikona: 'pc', mnozstvo: true,
      kratko: 'Instalace a nastavení na další počítač v rámci vašeho plánu.',
      popis: 'Nainstaluji Jarvise na další počítač ve vaší firmě a připojím k němu účty dotyčného člověka. Počet počítačů je dán plánem (Start 1, Business 3, Pro 5); když potřebujete víc, stačí vyšší plán. Počítač každého člověka v Týmu je v ceně Týmu a do plánu se nepočítá.' },
    { id: 'mobil', kategoria: 'doplnky', nazov: 'Jarvis v mobilu', cena: 59, ikona: 'phone', vCene: ['biznis', 'pro'],
      kratko: 'Celý Jarvis v telefonu přes soukromé šifrované spojení s vaším PC.',
      popis: 'Jarvis v iPhonu i v Androidu: chat, pošta, úkoly, přehled dne, schvalování ano/ne a upozornění. Spojení vede přes soukromou šifrovanou síť mezi vaším telefonem a počítačem – z internetu ho nikdo nevidí. Úkol zadaný z mobilu poběží na PC až do konce, i když telefon zamknete.',
      poznamka: 'V plánech Business a Pro je nastavení v ceně. Počítač musí být zapnutý.' },
    { id: 'offline-ai', kategoria: 'doplnky', nazov: 'Vlastní offline AI model', cena: 149, ikona: 'chip', vCene: ['pro'],
      kratko: 'AI, která běží jen na vašem počítači. Co jí napíšete, na něm také zůstane.',
      popis: 'Nainstaluji a doladím jazykový model, který běží přímo na vaší grafické kartě. Jarvis ho použije na citlivé věci (pošta, smlouvy, čísla firmy) a jako zálohu, když není internet nebo předplatné. Na internet jdou jen slova, která si na webu hledá. Před objednávkou vám ověřím, zda to váš počítač zvládne.',
      poznamka: 'Doporučená grafika NVIDIA s 12 GB paměti nebo 32 GB RAM. V plánu Pro v ceně.' },
    { id: 'obchodnik', kategoria: 'doplnky', nazov: 'Obchodník na míru', cena: 149, ikona: 'deal',
      kratko: 'Zájemci ze schránek, odpovědi ve vašem stylu a připomínky plateb.',
      popis: 'Nastavím Obchodníka na váš byznys: co prodáváte, jaké jsou ceny, jak odpovídáte a co je další krok. Jarvis pak každých 15 minut přečte firemní schránky, zájemce zapíše do Klientů, připraví odpověď ke schválení a připomene nabídku bez odpovědi i nezaplacenou práci.' },
    { id: 'prenos-dat', kategoria: 'doplnky', nazov: 'Přenos kontaktů a dat', cena: 79, ikona: 'import',
      kratko: 'Kontakty a klienti z více zdrojů – Excel, starý CRM, Outlook, telefon.',
      popis: 'Přenesu vaše kontakty, klienty a poznámky z více zdrojů do Jarvise, sloučím duplicity, zkontroluji e-maily a k firmám doplním údaje z registru podle IČO.' },
    { id: 'hlas', kategoria: 'doplnky', nazov: 'Hlas a diktování na míru', cena: 49, ikona: 'mic',
      kratko: 'Mikrofon, vlastní slovník jmen a výrazů, klávesové zkratky.',
      popis: 'Nastavím diktování tak, aby rozumělo vaší práci: slovník jmen klientů, produktů a odborných výrazů, klávesy pro diktování do jakéhokoli okna a překlad do angličtiny. Přepis běží offline na vašem počítači.' },
    { id: 'automatizacia', kategoria: 'doplnky', nazov: 'Automatizace na míru', cena: 149, ikona: 'auto', mnozstvo: true,
      kratko: 'Jedna opakující se práce, kterou Jarvis udělá sám – např. faktury z pošty do Excelu.',
      popis: 'Vybereme jednu věc, kterou děláte pořád dokola, a Jarvis ji bude dělat sám v nastavený čas: faktury z pošty do tabulky, ranní přehled pošty a úkolů, kontrola webu a e-shopu, týdenní souhrn tržeb. Před odesláním či platbou se vždy zeptá.' },
    { id: 'odoo', kategoria: 'doplnky', nazov: 'Propojení s Odoo', cena: 290, ikona: 'link',
      kratko: 'Jarvis čte z vašeho Odoo a zapisuje do něj – zakázky, kontakty, faktury.',
      popis: 'Propojím Jarvise s vaším Odoo přes API: vyhledá zakázku nebo fakturu, zapíše nový kontakt či úkol a připraví přehled. Základní propojení pokrývá až 5 druhů záznamů; větší rozsah domluvíme předem.' },
    { id: 'prepojenie', kategoria: 'doplnky', nazov: 'Propojení s vaším systémem', cena: 190, ikona: 'link',
      kratko: 'Pohoda, Money S3, SuperFaktúra, PrestaShop, Shopify, Google Workspace nebo Microsoft 365.',
      popis: 'Propojím Jarvise se systémem, který ve firmě už používáte – účetní program (Pohoda, Money S3), fakturace (SuperFaktúra), e-shop (PrestaShop, Shopify – pro WooCommerce a Shoptet je rozšíření Propojení s e-shopem) nebo Google Workspace či Microsoft 365. Jarvis z něj čte a zapisuje do něj. Cena platí pro základní propojení jednoho systému; větší rozsah dohodneme předem.' },
    { id: 'postupy', kategoria: 'doplnky', nazov: 'Firemní postupy', cena: 149, ikona: 'auto',
      kratko: '5 postupů typu „když přijde reklamace, udělej toto“ – Jarvis je dodrží krok za krokem.',
      popis: 'Společně sepíšeme pět věcí, které se ve vaší firmě dělají vždy stejně (reklamace, nový zákazník, objednávka materiálu, nabídka, měsíční uzávěrka), a nastavím je jako postupy v Jarvisu. Když řeknete „přišla reklamace“, Jarvis postupuje přesně podle vás.' },
    { id: 'vzhlad', kategoria: 'doplnky', nazov: 'Firemní vzhled', cena: 99, ikona: 'palette',
      kratko: 'Logo, barvy a název vaší firmy v Jarvisu.',
      popis: 'Jarvis v barvách vaší firmy, s vaším logem a názvem („Jarvis · Kavárna Sova“), pozdravem pro zaměstnance a firemním podpisem v odpovědích.' },

    /* Rozšírenia pre firmy: mesačne ku plánu, platia spolu s licenciou (v kľúči pole m). pripravujeme = zatiaľ sa nedá kúpiť.
       zaklad = čo z rozšírenia má každý plán zadarmo (Jarvis 3.117: ľahká verzia v každom Jarvisovi, rozšírenie pridá zvyšok). */
    { id: 'modul-reporty', modul: 'reporty', kategoria: 'rozsirenia', nazov: 'Přehled pro majitele', mesacne: 5, ikona: 'chart', snimka: 'modul_prehlad',
      zaklad: 'karta Tento týden v Byznysu s tržbami, nezaplacenými fakturami a novými zájemci a u každé zakázky tržby a odpracované hodiny.',
      kratko: 'Každé pondělí souhrn firmy a ziskovost každé zakázky – co vydělala po nákladech.',
      popis: 'Každé pondělí ráno dostanete souhrn firmy: tržby a výdaje oproti minulému týdnu a měsíci, noví zájemci, nabídky ve hře, co čeká na zaplacení a které úkoly jsou po termínu. Na konci měsíce uzávěrka v PDF, kterou pošlete společníkovi nebo účetní. K tomu Kdy dojdou peníze: stav účtu za 30, 60 a 90 dní podle splatnosti faktur, dokladů, pravidelných plateb a smluv a upozornění, kdyby měl klesnout pod nulu. Ziskovost zakázek: u každé zakázky tržby z faktur, odpracované hodiny z Výkazu práce, materiál ze skladu a doklady a náklady, které k ní přiřadíte – zisk, marže a výdělek na hodinu, abyste viděli, které zakázky se vyplatí.' },
    { id: 'modul-hovory', modul: 'hovory', kategoria: 'rozsirenia', nazov: 'Hovory a porady do CRM', mesacne: 9, ikona: 'phonecall', snimka: 'modul_hovory_navrh',
      zaklad: 'Zápis ze schůzky – nahrávka, přepis a shrnutí.',
      kratko: 'Nahraný hovor nebo porada → přepis, shrnutí a úkoly rovnou ke klientovi.',
      popis: 'Nahrajte hovor se zákazníkem nebo poradu a Jarvis z ní udělá přepis s označením, kdo co řekl, krátké shrnutí a úkoly. Všechno zapíše ke správnému klientovi a úkoly dá na nástěnku. Přepis běží offline ve vašem počítači.' },
    { id: 'modul-faktury', modul: 'faktury', kategoria: 'rozsirenia', nazov: 'Faktury a upomínky', mesacne: 9, ikona: 'invoice', snimka: 'modul_faktury',
      zaklad: 'výzva k úhradě s QR kódem PAY by square a textem pro zákazníka.',
      kratko: 'Faktura s QR i platbou kartou, e-faktury přes Peppol, nabídka s tlačítkem Přijmout a úhrady spárované samy.',
      popis: 'Fakturu s QR kódem k zaplacení vystavíte přímo z karty zákazníka – s číslováním, PDF a hned i jako e-fakturu Peppol na povinnou e-fakturaci od roku 2027. Pošlete ji e-mailem jedním klikem, zapíše se do Byznysu a Jarvis hlídá splatnost: 3 a 14 dní po ní připraví upomínku, kterou jen zkontrolujete a odešlete. E-faktury přes Peppol: s účtem u digitálního pošťáka (přístupový bod Peppol se slovenským standardem SAPI-SK) Jarvis fakturu odešle přímo do systému odběratele a e-faktury od dodavatelů si sám převezme do Dokladů. Platba kartou: s vaším účtem Stripe dostane každá faktura v e-mailu i odkaz na zaplacení kartou a po zaplacení se sama označí jako uhrazená. Úhrady z banky: výpis z internetového bankovnictví (XML nebo CSV, u Fio banky i automaticky) spáruje s fakturami a doklady podle variabilního symbolu a částky – a e-mailová oznámení banky o přijaté platbě spáruje sám každou půlhodinu (jen ověřené zprávy od banky). Nabídka s tlačítkem Přijmout: cenovou nabídku pošlete jako odkaz, zákazník ji přijme jedním klikem a v Klientech se založí zakázka, pokud chcete, i se zálohovou fakturou. Opakované faktury (hosting, servisní smlouva, nájem) se vystaví samy každý měsíc, čtvrtletí nebo rok, zaplacenou zálohovou fakturu jedním klikem vyúčtujete a k faktuře vystavíte dobropis. Za měsíc připraví export pro účetní do POHODY nebo Money S3. Funguje pro plátce DPH i neplátce.' },
    { id: 'modul-doklady', modul: 'doklady', kategoria: 'rozsirenia', nazov: 'Doklady z pošty', mesacne: 9, ikona: 'mail', snimka: 'modul_doklady',
      zaklad: 'doklad přidaný ručně (PDF nebo fotka) – Jarvis vypíše dodavatele, částku a splatnost a zapíše ho do Byznysu.',
      kratko: 'Faktury a účtenky z pošty i z mobilu do tabulky pro účetní.',
      popis: 'Jarvis jednou denně najde v poště došlé faktury a e-faktury, přečte i vyfocenou účtenku a vypíše dodavatele, částku, DPH, splatnost, IBAN a variabilní symbol. Vy údaje jen zkontrolujete a jedním klikem zapíšete do výdajů; co je třeba zaplatit, uhradíte přes QR kód v mobilu. Na konci měsíce připraví balík pro účetní – tabulku pro Excel a všechny doklady v jednom souboru ZIP nebo soubor k importu do POHODY či Money S3. Splatné doklady zaplatíte najednou hromadným příkazem SEPA, který jen nahrajete do internetového bankovnictví.' },
    { id: 'modul-znalosti', modul: 'znalosti', kategoria: 'rozsirenia', nazov: 'Firemní znalosti', mesacne: 9, ikona: 'book',
      zaklad: 'až 10 dokumentů a otázky na ně v appce Firemní znalosti.',
      kratko: 'Jarvis se naučí vaše ceníky, postupy a smlouvy a odpovídá podle nich.',
      popis: 'Dáte Jarvisovi firemní dokumenty – ceníky, postupy, smlouvy, odpovědi na časté otázky – a on podle nich odpovídá, a to i s odkazem na zdroj. Nový člověk ve firmě se ptá Jarvise místo vás a odpovědi jsou vždy podle platného ceníku.' },
    { id: 'modul-sukromie', modul: 'sukromie', kategoria: 'rozsirenia', nazov: 'Soukromý režim', mesacne: 9, ikona: 'lock',
      zaklad: 'záloha všech dat Jarvise jedním klikem do složky, na USB nebo NAS.',
      kratko: 'Pošta a klienti jen přes offline AI, deník a zálohy na firemní disk.',
      popis: 'Pro firmy s citlivými údaji: pošta, klienti a smlouvy jdou jen do AI modelu ve vašem počítači, nikdy do cloudu. Když si tato AI chce něco vyhledat na internetu, nejdřív se zeptá a ukáže přesná slova, která by odešla. Deník ukáže, kdo co dělal, a data se každý den zálohují zašifrovaně na firemní disk nebo NAS. Vyžaduje offline AI model.' },
    { id: 'modul-recenzie', modul: 'recenzie', kategoria: 'rozsirenia', nazov: 'Recenze a reputace', mesacne: 5, ikona: 'star',
      zaklad: 'odkaz a QR kód na recenzi na Googlu, recenze přidané ručně, návrh odpovědi na ně a prosba o recenzi e-mailem.',
      kratko: 'Hlídání Google recenzí a odpovědi ve vašem stylu, NFC karty pro nové recenze.',
      popis: 'Jarvis sleduje nové recenze vaší firmy na Googlu, ozve se u špatné a připraví odpověď ve vašem stylu. Pár dní po zaplacení faktury připraví zákazníkovi prosbu o recenzi do Konceptů – každému nejvýše jednou za rok. K tomu NFC karty ťukni na pult – zákazník přiloží mobil a hned píše recenzi.' },
    /* Jarvis 3.118: druhá várka – Preverenie firmy, Dokumenty zo šablón, Hromadné maily, Tendre a dotácie; Sklad hotový */
    { id: 'modul-preverenie', modul: 'preverenie', kategoria: 'rozsirenia', nazov: 'Prověření firmy', mesacne: 5, ikona: 'shield',
      zaklad: 'prověření jedné firmy naplno podle IČO nebo názvu – 21 zdrojů od obchodního rejstříku po sankční seznamy, semafor a skóre s důvody.',
      kratko: 'Týdenní hlídání klientů a dodavatelů, celý seznam IČO najednou a firmy jedné osoby se semaforem.',
      popis: 'Před obchodem zadáte IČO nebo název firmy a Jarvis projde 21 zdrojů – od obchodního rejstříku a účetních závěrek přes dlužníky Finanční správy, Sociální pojišťovny a zdravotních pojišťoven Dôvera a Union až po konkurzy, zástavní práva a sankční seznamy. Upozorní i na plátce DPH s důvodem ke zrušení registrace, za jejichž DPH byste ručili, a výsledek shrne do semaforu a skóre od 0 do 100 s důvody. S rozšířením každý týden sám znovu prověří všechny klienty a dodavatele a ozve se, když se některý objeví mezi dlužníky nebo v konkurzu. Navíc prověří celý seznam IČO najednou, až 200 firem: u každé semafor, skóre a důvody a výsledek jako tabulka do Excelu. Jedním klikem prověří i firmy, ve kterých osoba podle obchodního rejstříku působí, až 25 najednou.' },
    { id: 'modul-sablony', modul: 'sablony', kategoria: 'rozsirenia', nazov: 'Dokumenty ze šablon', mesacne: 5, ikona: 'invoice',
      zaklad: 'dvě vlastní šablony Wordu vyplněné z Klientů a registru firem – Word i PDF.',
      kratko: 'Smlouvy, protokoly a objednávky z vašich šablon Wordu jedním klikem.',
      popis: 'Do svého dokumentu Word napíšete pole jako {{firma}}, {{ico}} nebo {{adresa}} a Jarvis ho vyplní z karty klienta, z registru firem a z vašich firemních údajů – hotový Word i PDF. Rozšíření přidá libovolný počet šablon a jeden dokument pro více klientů najednou.' },
    { id: 'modul-hromadne', modul: 'hromadne', kategoria: 'rozsirenia', nazov: 'Hromadné e-maily klientům', mesacne: 9, ikona: 'mail',
      kratko: 'Jeden e-mail vybraným klientům s jejich jménem – do Konceptů nebo pomalu ze schránky.',
      popis: 'Napíšete jeden e-mail (i s pomocí AI) a Jarvis ho připraví každému vybranému klientovi s jeho jménem a firmou – do Konceptů ke kontrole, nebo ho pomalu rozešle z vaší schránky, aby ji nikdo neoznačil za spam. Pod každý e-mail přidá odhlášení a odpověď „odhlásit“ zpracuje sám.' },
    { id: 'modul-tendre', modul: 'tendre', kategoria: 'rozsirenia', nazov: 'Tendry a dotace', mesacne: 9, ikona: 'deal',
      kratko: 'Každé ráno nové veřejné zakázky a výzvy na dotace podle toho, co děláte.',
      popis: 'Napíšete, co vaše firma dělá, a Jarvis každé ráno projde nové zakázky slovenských zadavatelů ve věstníku EU (TED) a nové výzvy na dotace (Eurofondy, MIRRI, SBA). Co se hodí, ukáže s termínem a hodnotou a dá vám vědět.' },
    { id: 'modul-sklad', modul: 'sklad', kategoria: 'rozsirenia', nazov: 'Sklad a objednávky', mesacne: 9, ikona: 'pack',
      kratko: 'Jednoduchý sklad, upozornění na minimální zásoby a objednávka jedním klikem.',
      popis: 'Jednoduchý sklad bez složitého systému: zboží a materiál, příjem, výdej a inventura s historií, minimální zásoby a upozornění, když něco dochází. Objednávku dodavateli připraví Jarvis jako e-mail, který jen odešlete, a po dodání zboží jedním klikem naskladní. Seznam z Excelu nahrajete najednou.' },
    /* Jarvis 3.119: GDPR pre firmu a Prepojenie s e-shopom */
    { id: 'modul-gdpr', modul: 'gdpr', kategoria: 'rozsirenia', nazov: 'GDPR pro firmu', mesacne: 5, ikona: 'lock',
      zaklad: 'informace pro zákazníky o zpracování osobních údajů a souhlas se zpracováním – vyplněné údaji vaší firmy v PDF.',
      kratko: 'Záznamy o zpracování, žádosti lidí s hlídanou lhůtou, souhlasy a porušení.',
      popis: 'Vše, co malá firma potřebuje k GDPR, na jednom místě: záznamy o zpracování osobních údajů podle vzorů (zákazníci, zaměstnanci, newsletter, kamery), žádosti lidí o jejich údaje s hlídanou měsíční lhůtou a odpovědí do Konceptů, registr souhlasů, porušení ochrany údajů se 72 hodinami na oznámení a dokumenty s údaji vaší firmy – informace pro zákazníky, souhlas, smlouva se zpracovatelem a poučení zaměstnance.' },
    { id: 'modul-eshop', modul: 'eshop', kategoria: 'rozsirenia', nazov: 'Propojení s e-shopem', mesacne: 9, ikona: 'cart',
      kratko: 'Objednávky z WooCommerce nebo Shoptetu samy do klientů, faktur a skladu.',
      popis: 'Jarvis se každých 30 minut podívá do vašeho e-shopu na WooCommerce nebo Shoptetu a nové objednávky zpracuje sám: zákazníka zapíše do Klientů, vystaví fakturu (pokud ji nevystavuje už e-shop), zboží odepíše ze skladu podle kódu a tržbu zapíše do Byznysu. Klíč stačí jen na čtení – do e-shopu Jarvis nic nezapisuje.' },
    /* Jarvis 3.120: Tím a Rezervácie online hotové (Jarvis Brána na stiahnut.apoliak.sk), nové Zmluvy a poistky a AI asistent na web */
    { id: 'modul-tim', modul: 'tim', kategoria: 'rozsirenia', nazov: 'Tým', mesacne: 5, zaCloveka: true, mnozstvo: true, ikona: 'team',
      kratko: 'Společní klienti, úkoly a poznámky pro všechny ve firmě.',
      popis: 'Klienti, úkoly a poznámky společné pro celou firmu: kdo má kterou zakázku na starosti, co je hotové a co po termínu. Kolegy pozvete pozvánkou, každý má svou roli a vidí jen to, co mu povolíte, a změna na jednom počítači se do půl minuty ukáže na ostatních; když dva změní totéž, platí novější změna. Sdílí se jen to, co je pro tým – Klienti, nástěnka Tým v Úkolech a poznámky označené pro tým, soukromé poznámky zůstávají vaše. Údaje jdou přes server Jarvise zašifrované klíči, které má jen váš tým – server je přečíst neumí a kdo z týmu odejde, nové změny už neuvidí. Platí se za každého člověka v týmu. Počítač každého člověka v týmu je v ceně Týmu a do počtu počítačů vašeho plánu se nepočítá.' },
    { id: 'modul-rezervacie', modul: 'rezervacie', kategoria: 'rozsirenia', nazov: 'Online rezervace', mesacne: 15, ikona: 'plan',
      kratko: 'Rezervační systém pro vaše zákazníky – termíny v kalendáři Jarvise, čekací listina, statistiky.',
      popis: 'Vaši zákazníci si termín rezervují sami na vaší rezervační stránce (salon, servis, poradna, kurzy) – vyberou službu, člověka nebo místnost, den a čas z volných termínů vašeho Kalendáře. Termín se sám zapíše do Kalendáře Jarvise a zákazník do Klientů, zákazníkovi přijde potvrzení e-mailem z vaší schránky a před termínem připomínka; přesunout nebo zrušit ho může sám odkazem z potvrzení. Když je plno, zapíše se na čekací listinu a dostane e-mail, až se termín uvolní. U služby nastavíte přestávku před ní a po ní, v Jarvisovi vidíte den po lidech, kdo přišel a kdo ne, historii každého klienta a statistiky tržeb. Po návštěvě Jarvis zákazníka požádá o recenzi na Googlu. Stránka je v 10 jazycích, v barvě vaší firmy a funguje, i když je váš počítač vypnutý. Odkaz na ni dáte na web, Google profil nebo Instagram.' },
    { id: 'modul-zmluvy', modul: 'zmluvy', kategoria: 'rozsirenia', nazov: 'Smlouvy a pojistky', mesacne: 5, ikona: 'contract',
      zaklad: '5 smluv a pojistek s termínem výpovědi a upozorněním.',
      kratko: 'Nájem, pojistky, energie a leasing s termíny výpovědi – Jarvis se ozve včas.',
      popis: 'Všechny smlouvy firmy na jednom místě – nájem, pojistky, energie, leasing, telefony a služby. Jarvis ví, dokdy platí, kdy se samy prodlouží a dokdy je třeba poslat výpověď, a ozve se s předstihem, týden a den předem. Výpověď připraví jako dopis v PDF, ze smlouvy v PDF sám vypíše smluvní stranu, částku a termíny a pravidelné platby započítá do přehledu Kdy dojdou peníze. Rozšíření přidá neomezený počet smluv, čtení smluv pomocí AI a výpověď v PDF.' },
    { id: 'modul-asistent', modul: 'asistent', kategoria: 'rozsirenia', nazov: 'AI asistent na web', mesacne: 15, ikona: 'chat',
      zaklad: 'okénko na vašem webu s kontaktním formulářem – poptávky jdou rovnou do Klientů.',
      kratko: 'Okénko na vašem webu, které zákazníkům odpovídá z vašich ceníků a podkladů.',
      popis: 'Na svůj web vložíte jeden řádek kódu (WordPress, Wix, Shoptet i vlastní web) a vpravo dole se objeví okénko v barvě vaší firmy. Návštěvníkům odpovídá váš Jarvis – jen z toho, co mu povolíte: služby, ceny, otevírací doba a vybrané dokumenty z Firemních znalostí. Když si neví rady nebo je počítač vypnutý, nabídne kontaktní formulář a poptávka přijde rovnou do Klientů. Odpovědi jdou přes váš vlastní API klíč nebo offline model, každý dotaz a odpověď vidíte v Jarvisu.' },

    /* Jarvis 3.151 (Alex 13. 11. 2026: „tie letenky to bude za nejaký príplatok … dobre naceň“): 50 € ročne ako Going Premium;
       3.179.84: ceny všetkých aeroliniek z Aviasales Data API cez Bránu – Ryanair, Wizz Air, Google a Invia automatické sťahovanie
       v predávanom Jarvisovi zakazujú; ubytovanie a zájazdy sú odkazy, počasie z NASA POWER */
    { id: 'modul-letenky', modul: 'letenky', kategoria: 'rozsirenia', nazov: 'Letenky + odpočinek', mesacne: 5, ikona: 'plane',
      zaklad: 'nejlevnější zpáteční letenky všech leteckých společností z jednoho letiště – deset nejlevnějších destinací.',
      kratko: 'Levné letenky všech leteckých společností ze čtyř letišť najednou, další termíny, počasí a hlídač cen.',
      popis: 'Zadáte období, kolik nocí chcete zůstat a nejvyšší cenu – Jarvis projde ceny všech leteckých společností z Bratislavy, Vídně, Košic i Budapešti a ukáže nejlevnější zpáteční letenky s časy odletu i další letecké společnosti na stejné trase. Ceny pocházejí z vyhledávání na Aviasales za poslední dva dny, proto se mohou změnit – přesnou cenu a nákup vám ukáže Aviasales. U každé destinace další termíny, počasí v daném měsíci, fotka místa a odkaz na ubytování přesně na dny letu; zájezdy s letem, hotelem a stravou vám Jarvis otevře na Invia.sk. Hlídač cen projde vaše hledání každé 3 hodiny a ozve se upozorněním, když se objeví levnější let. Základ v každém Jarvisu: jedno letiště a deset nejlevnějších destinací.' },

    /* Jarvis 3.179.83 (Alex 11.–12. 12. 2026: „… a že by ten offline model vedel spravovať socialne siete daným firmám“, „nech to
       zarába“): Klipy na siete a zverejňovanie na siete každej firmy – 15 € ako Rezervácie online; AI strih ostáva v každom Jarvise */
    { id: 'modul-siete', modul: 'siete', kategoria: 'rozsirenia', nazov: 'Sociální sítě', mesacne: 15, ikona: 'chart',
      zaklad: 'Střih videa podle textu – smazaná věta zmizí z videa, pryč „ehm“ a ticho, titulky slovo po slově v barvách firmy a formát pro každou síť',
      kratko: 'Facebook, Instagram, LinkedIn a YouTube každé firmy zvlášť – schválené příspěvky Jarvis zveřejní sám v jejich čas',
      popis: 'Z dlouhého videa krátké klipy s titulky a příspěvky, které Jarvis sám zveřejní na Facebooku, Instagramu, LinkedInu a YouTube každé firmě zvlášť – plán a texty navrhne offline model nebo připojená AI služba. Ve Statistikách uvidíte u zveřejněných příspěvků reakce, označení To se mi líbí, komentáře, sdílení a zhlédnutí přímo z Facebooku, Instagramu a YouTube – každou síť zvlášť, tak jak je síť dává; LinkedIn je bez svého schválení nedává.',
      poznamka: 'Pro připojení sítí potřebujete vlastní bezplatné vývojářské aplikace Meta a LinkedIn (ta vyžaduje firemní stránku na LinkedInu) a Google nastavený v Jarvisu – návod je v Jarvisu. Facebook: stránka, kterou spravujete; Instagram: profesionální účet propojený se stránkou; LinkedIn: zatím jen osobní profil, přihlášení platí 60 dní; TikTok zatím ne. Příspěvek vyjde, když Jarvis v jeho čas běží.' },

    { id: 'appka', kategoria: 'sluzby', nazov: 'Aplikace na míru v Jarvisu', cena: 490, ikona: 'app',
      kratko: 'Malá aplikace přesně pro váš byznys – evidence, kalkulačka, formulář.',
      popis: 'Naprogramuji aplikaci, která ve vašem byznysu chybí, a přidám ji do Jarvise: evidence (např. zakázek, aut, revizí), kalkulačka cen, objednávkový formulář či přehled. Cena platí pro malou aplikaci; větší domluvíme předem.' },
    { id: 'hodina', kategoria: 'sluzby', nazov: 'Hodina práce na míru', cena: 45, ikona: 'clock', mnozstvo: true,
      kratko: 'Úprava, nová funkce, napojení nebo pomoc – účtuje se po hodinách.',
      popis: 'Hodina mé práce na vašem Jarvisovi: úprava chování, nová funkce, napojení na službu, kterou používáte, nebo pomoc s čímkoli kolem Jarvise.' },
    { id: 'balik-5h', kategoria: 'sluzby', nazov: 'Balíček 5 hodin práce', cena: 199, ikona: 'clock',
      kratko: '5 hodin práce na míru výhodněji, platnost 6 měsíců.',
      popis: 'Pět hodin práce na míru, které čerpáte postupně během 6 měsíců. Oproti jednotlivým hodinám ušetříte 26 €.' },
    { id: 'skolenie', kategoria: 'sluzby', nazov: 'Online zaškolení týmu', cena: 89, ikona: 'team',
      kratko: '90 minut pro lidi ve vaší firmě, do 6 účastníků.',
      popis: 'Online zaškolení pro váš tým: jak se Jarvise ptát, jak pracovat s poštou, úkoly a klienty a co dělat, když něco nejde. Do 6 účastníků, 90 minut, se záznamem.' },
    { id: 'prenos-pc', kategoria: 'sluzby', nazov: 'Přenos Jarvise na nový počítač', cena: 79, ikona: 'move',
      kratko: 'Nový počítač, stejný Jarvis – se všemi daty a přihlášeními.',
      popis: 'Kupujete nový počítač? Přenesu Jarvise i se všemi daty, historií a nastaveními, připojím účty a zkontroluji, že vše funguje jako dřív.' },
    /* 4. 12. 2026 skrytá (návrh na zárobok, Alex: „Áno, TOP 5“): sľub „do 2 hodín“ sa pri hodine Alexovho času týždenne
       a maturite nedá dodržať – v obchode sa neukazuje, kým ju Alex znova nezapne (kategoria 'sluzby') */
    { id: 'expres', kategoria: 'skryte', nazov: 'Expresní pomoc do 2 hodin', cena: 39, ikona: 'bolt',
      kratko: 'Když něco hoří: ozvu se do 2 hodin v pracovní den.',
      popis: 'Jednorázová pomoc, když to nepočká: ozvu se do 2 hodin v pracovní den mezi 8:00 a 18:00 a věc vyřešíme přes sdílení obrazovky.' },

    { id: 'balik-zivnostnik', kategoria: 'baliky', nazov: 'Jarvis pro živnostníka', cena: 498, ikona: 'pack', balik: { plan: 'biznis', mesiacov: 12 },
      kratko: 'Instalace, plán Business na 12 měsíců, Obchodník na míru a zaškolení.',
      popis: 'Vše, co živnostník potřebuje na první rok: instalace a nastavení, plán Business na 12 měsíců (až 3 počítače, Jarvis v mobilu), Obchodník nastavený na váš byznys a online zaškolení.',
      vBaliku: ['Instalace a nastavení Jarvise', 'Plán Business na 12 měsíců', 'Jarvis v mobilu', 'Obchodník na míru', 'Online zaškolení (90 min)'] },
    { id: 'balik-firma', kategoria: 'baliky', nazov: 'Jarvis pro firmu', cena: 789, ikona: 'pack', balik: { plan: 'pro', mesiacov: 12 },
      kratko: 'Instalace, plán Pro na 12 měsíců, 2 další počítače, přenos dat a zaškolení týmu.',
      popis: 'Jarvis pro celou malou firmu na první rok: instalace, plán Pro na 12 měsíců (offline AI a hodina práce na míru každý měsíc), Jarvis na další dva počítače, přenos kontaktů a dat a zaškolení týmu.',
      vBaliku: ['Instalace a nastavení Jarvise', 'Plán Pro na 12 měsíců', 'Jarvis na 2 další počítače', 'Vlastní offline AI model', 'Přenos kontaktů a dat', 'Online zaškolení týmu (90 min)'] },

    { id: 'predlzenie', kategoria: 'skryte', nazov: 'Prodloužení licence', ikona: 'plan',
      kratko: 'Předplatné Jarvise na další období.', popis: 'Prodloužení vaší licence Jarvise o další období podle plánu.' }
  ],

  /* Odvetvové balíky rozšírení (stránka Pre firmy): moduly + nastavenie pre odbor lacnejšie ako samostatne. */
  odvetvia: [
    { id: 'uctovnictvo', nazov: 'Účetní kancelář', ikona: 'invoice', mesacne: 19, moduly: ['doklady', 'faktury', 'znalosti'], navyse: 'Termíny DPH, záloh a odvodů v Daňovém kalendáři',
      text: 'Doklady klientů z pošty rovnou do tabulek, faktury s upomínkami a odpovědi podle vašich postupů.' },
    { id: 'remeslo', nazov: 'Řemeslník a stavební firma', ikona: 'deal', mesacne: 15, moduly: ['faktury', 'hovory'], navyse: 'Fotky ze stavby z mobilu k zakázce',
      text: 'Nabídka, zakázka, fotky ze stavby, výkaz hodin a faktura – vše u jednoho zákazníka.' },
    { id: 'eshop', nazov: 'E-shop', ikona: 'cart', mesacne: 25, moduly: ['eshop', 'faktury', 'recenzie', 'doklady'], navyse: 'Nastavení propojení se Shoptetem nebo WooCommerce v ceně',
      text: 'Objednávky z e-shopu, odpovědi zákazníkům ve vašem stylu, recenze a doklady pro účetní.' },
    { id: 'salon', nazov: 'Salon a služby', ikona: 'plan', mesacne: 15, moduly: ['rezervacie', 'recenzie'], navyse: 'Připomínky termínů klientům',
      text: 'Zákazníci si rezervují sami, Jarvis jim připomene termín a po návštěvě požádá o recenzi.' },
    { id: 'gastro', nazov: 'Gastro', ikona: 'pack', mesacne: 15, moduly: ['sklad', 'reporty', 'recenzie'], navyse: 'Objednávky dodavatelům e-mailem',
      text: 'Sklad surovin s upozorněním, objednávky dodavatelům, týdenní přehled tržeb a recenze hostů.' }
  ],

  /* Hlavné časti Jarvisa (stránka Funkcie a úvod). */
  casti: [
    { id: 'ai', nazov: 'AI chat se všemi vašimi AI', text: 'ChatGPT, Claude i Gemini přes váš API klíč v jednom okně, k tomu offline model. Jarvis sám zvolí model i hloubku odpovědi. Až 6 úkolů najednou v různých chatech.' },
    { id: 'agent', nazov: 'Dělá práci na počítači', text: 'Čte a vytváří PDF, Word a Excel, spojuje a vyplňuje dokumenty, pracuje v prohlížeči s vašimi přihlášeními a ovládá okna programů. Před odesláním, platbou, nákupem nebo smazáním se vždy zeptá. Hesla nikdy nepíše.' },
    { id: 'posta', nazov: 'Pošta s plným přístupem', text: 'Gmail i firemní schránky na jednom místě. „Projdi mi maily“ a máte shrnutí s odkazy, ke zprávě návrh odpovědi, který odešlete dvěma kliky. Nepodstatné a nedoručitelné e-maily uklidíte jedním tlačítkem.' },
    { id: 'obchodnik', nazov: 'Obchodník', text: 'Každých 15 minut přečte firemní schránky, zájemce zapíše do Klientů, připraví odpověď ve vašem stylu a připomene nabídku bez odpovědi i nezaplacenou práci. Nic neodejde samo.' },
    { id: 'biznis', nazov: 'Byznys a klienti', text: 'Tržby a výdaje po měsících, měsíční cíl, co čeká na zaplacení, stav vašich webů a certifikátů. Klienti od zájmu po zaplacení, cenové nabídky jako PDF a databáze firem z registru podle IČO.' },
    { id: 'ulohy', nazov: 'Úkoly, kalendář a připomínky', text: 'Vlastní nástěnka jako Trello s termíny, štítky a opakováním, přidání úkolu větou „zítra v 9 zavolat dodavateli“. Kalendář se svátky a jmeninami, budík, časovač a připomínky.' },
    { id: 'hlas', nazov: 'Hlas a zápisy ze schůzek', text: 'Podržte klávesu a diktujte do libovolného okna – přepis běží offline na vaší grafické kartě. Nahrajte poradu nebo hovor a dostanete přepis s označením, kdo mluvil, a zápis s úkoly.' },
    { id: 'automatizacia', nazov: 'Automatizace', text: 'Naplánujte práci, kterou Jarvis udělá sám: každé ráno přehled pošty, v pátek faktury z pošty do Excelu, každé 4 hodiny kontrola webu. Když je potřeba váš souhlas, pošle upozornění a počká.' },
    { id: 'mobil', nazov: 'Jarvis v mobilu', text: 'Chat, pošta, úkoly a schvalování v telefonu přes soukromé šifrované spojení s vaším PC. Úkol z mobilu poběží na počítači až do konce, i když telefon zamknete.' },
    { id: 'okno', nazov: 'Všechno v jednom okně', text: 'Prohlížeč s kartami a hesly, soubory s náhledy Wordu, Excelu a PDF, terminál, WhatsApp, Teams a Discord – z Jarvise nemusíte odcházet. Ctrl + K najde cokoli, Alt + S pořídí výstřižek obrazovky.' },
    { id: 'efaktury', nazov: 'E-faktury připravené na rok 2027', text: 'Kontrola, zobrazení a vystavení e-faktur podle evropské normy EN 16931 a Peppol BIS 3.0, celé offline. E-fakturu z přílohy v poště zkontrolujete jedním klikem.' },
    { id: 'sukromie', nazov: 'Soukromí a bezpečnost', text: 'Data jsou ve vašem počítači, hesla šifruje Windows a AI je nikdy nedostane. Antivir a VPN jedním klikem, Inkognito pošle firmám žádosti o výmaz vašich údajů podle GDPR.' }
  ],

  /* Appky v Jarvisovi zákazníka (podľa Jarvis\public\mini\catalog.json). Nikdy appky, ktoré má len predajca –
     PERSONAL_APPS v Jarvis\src\lib\funkcie.mjs (napr. Generátor licencií); čo sa zámerne nevypisuje, je v README. */
  appky: [
    { kategoria: 'Každý den', polozky: [
      ['Poznámky', 'Rychlé poznámky s hledáním, připnutím a úpravou přes AI'],
      ['Počasí', 'Teď, po hodinách a na 7 dní pro vaše město'],
      ['Hodiny', 'Časovač, stopky, budík, Pomodoro, připomínky, odpočty a světový čas'],
      ['Kalkulačka', 'Výpočty s historií, DPH, procenta, jednotky a měny podle ECB'],
      ['Překladač', 'Překlad a úprava textu přes vaši AI, 12 jazyků'],
      ['Rádio', 'Slovenská i světová rádia naživo, oblíbená po ruce'],
      ['Schránka', 'Co jste kopírovali – znovu jedním klikem, připnuté texty'],
      ['Návyky', 'Denní návyky se sériemi a mapou celého roku'],
      ['Kalendář', 'Měsíc se svátky a jmeninami, události s připomínkou'],
      ['Diktafon', 'Hlasové poznámky přepsané na text přímo v počítači'],
      ['Peníze', 'Příjmy a výdaje po měsících, kategorie a předplatné'],
      ['Akcie', 'Akcie, ETF a krypto – graf, čísla firmy, analytici, zprávy, portfolio v eurech a upozornění na cenu'],
      ['Čtečka článků', 'Článek bez reklam a vyskakovacích oken, AI shrnutí a čtení nahlas'],
      ['Cvičení', 'Intervalový trénink – Tabata, HIIT, plank, Jarvis hlásí cviky'],
      ['Data a lhůty', 'Poslední den lhůty podle zákona, pracovní dny, svátky a fond pracovní doby'],
      ['Kdo komu kolik', 'Společné výdaje na výletě nebo chatě – kdo komu pošle kolik, co nejmenším počtem plateb'],
      ['Trezor', 'Hesla a poznámky na nástěnce s kartami, šifrované AES-256, zcela offline'],
      ['Zásilky', 'Balíky z pošty samy – kde jsou, kód k vyzvednutí a odkaz na sledování (Packeta, SPS, GLS, DPD, pošta…)'],
      ['Záruky', 'Účtenky a záruční listy na jednom místě – Jarvis připomene konec záruky a připraví reklamaci'],
      ['Třídění pošty', 'Jarvis sám třídí poštu ze všech schránek, newslettery odloží (notifikace jen od vybraných odesílatelů), upozorní jen na důležité a ráno a večer dá krátký přehled – nic neodešle ani nesmaže']
    ] },
    { kategoria: 'Práce', polozky: [
      ['Obchodník', 'Zájemci ze schránek, připravené odpovědi a připomínky – vy jen odešlete'],
      ['Klienti · CRM', 'Zakázky od zájmu po zaplacení, lidé a firmy s posledním kontaktem a dalším krokem'],
      ['Databáze kontaktů', 'Firmy a lidé s čísly – z pošty, Excelu a webů, z registru podle IČO jednatelé a tržby'],
      ['Cenová nabídka', 'Nabídka pro klienta s položkami a DPH jako PDF jedním klikem'],
      ['Pohledávky', 'Kdo vám kolik dluží a jak dlouho po splatnosti – podle zákazníka, s CSV pro Excel'],
      ['Texty pro firmu', 'Příspěvky, odpovědi na recenze, nabídky e-mailem a reklamy přes AI'],
      ['Kalendář příspěvků', 'Příspěvky na LinkedIn, Facebook, Instagram a TikTok v kalendáři – AI napíše měsíc najednou, Jarvis připomene čas'],
      ['Prezentace', 'Z tématu hotová prezentace v PowerPointu s logem a barvami firmy – na snímcích podstata, řeč v poznámkách'],
      ['Zápis ze schůzky', 'Nahrajte hovor nebo poradu – přepis s označením, kdo mluvil, a AI zápis s úkoly'],
      ['Výkaz práce', 'Stopky na projekty a klienty, hodiny × sazba, výkaz pro klienta a CSV'],
      ['Odečtené hodiny', 'Směny a píchačky, hodiny × hodinová sazba se sobotou, nedělí a svátky, sedí výplata – výpis pro šéfa, CSV a kalendář'],
      ['Podpora', 'Tikety zákazníků s číslem, stavem a slíbenou dobou odpovědi – odpovídáte e-mailem z Pošty a odpověď zákazníka si Jarvis do tiketu vezme sám'],
      ['Lidé', 'Dovolené, nemocenská a lékař se schválením, nárok na dovolenou se svátky SK a CZ, týmový kalendář a docházka s výkazem pro účetní'],
      ['Wiki', 'Firemní wiki ve stromu – postupy, návody a dohody s verzemi, oblíbenými, zámkem a košem'],
      ['Servisní připomínky', 'Pravidelný servis a revize zákazníků – Jarvis včas připomene termín a připraví zákazníkovi e-mail do Konceptů'],
      ['Kniha jízd', 'Jízdy autem pro firmu, tankování a spotřeba, cestovní náhrady, STK, známka a povinné ručení včas – export pro účetní'],
      ['Mzdová kalkulačka', 'Čistá mzda, cena práce, živnost a mzda či dividenda podle pravidel na rok 2026'],
      ['Daňový kalendář', 'Termíny DPH, záloh, odvodů a daňového přiznání podle vaší firmy – posunuté na pracovní den, s odhadem DPH a hlídáním obratu pro DPH'],
      ['Podpis do mailu', 'Pěkný podpis do e-mailu s logem a kontakty – zkopírujete ho do Gmailu, Outlooku i Pošty'],
      ['PDF nástroje', 'Spojit, rozdělit, otočit a přeskládat stránky, obrázky do PDF'],
      ['Zmenšovač PDF', 'PDF pod 1 MB – zmenší jen obrázky, text zůstane textem, originál se nemění'],
      ['Text z obrázku', 'Text ze snímku obrazovky nebo obrázku, offline ve Windows'],
      ['QR kódy', 'QR kód pro odkaz, Wi-Fi, kontakt a QR platbu PAY by square'],
      ['Kontakty a tabulky', 'CSV a Excel: duplicity pryč, kontrola e-mailů, filtr, rozdělení'],
      ['Snímky obrazovky', 'Snímek se šipkami, rámečky, textem a zakrytím citlivých údajů'],
      ['Nahrávání obrazovky', 'Obrazovka nebo okno se zvukem a mikrofonem do videa'],
      ['Video a zvuk', 'Video zmenšené pod zvolený počet MB, vystřižená část, zvuk do MP3, GIF'],
      ['Strážce stránek', 'Sleduje weby (výzvy, ceny, inzeráty) a ozve se, když se na nich něco změní'],
      ['Control Center – hlídání webů', 'Běží všechno, co máte online? Každý web s vlastním intervalem, incidenty s délkou výpadku, SSL certifikáty a audit se snímky'],
      ['Kontrola webu', 'SEO a technika webu za pár sekund – s radami, co opravit'],
      ['Přehled webu', 'Celý web stránku po stránce – nefunkční odkazy, SEO chyby, sitemap.xml'],
      ['SEO kód pro web', 'Titulek, popis, sdílení, firma pro Google a robots.txt – s náhledem v Googlu'],
      ['Obrázky pro web', 'Zmenšit a převést do WebP nebo JPEG, i mnoho najednou'],
      ['Favicon a ikony', 'Z loga všechny ikony webu – favicon.ico, Apple, Android, manifest'],
      ['Barvy', 'Odstíny, kontrast podle WCAG, kapátko a uložené palety']
    ] },
    { kategoria: 'Vývoj', polozky: [
      ['HTML tester', 'Vložte HTML a hned vidíte web na počítači, tabletu i mobilu, s chybami zvýrazněnými červeně'],
      ['Servery · WinSCP', 'Soubory na vašich serverech přes SFTP, FTP i SCP – nahrát, stáhnout, upravit'],
      ['Vývojář', 'JSON, Base64, URL, hash, UUID, JWT, čas a regex'],
      ['Text', 'Počítadlo, bez diakritiky, slug, velká a malá písmena, řádky'],
      ['Hesla', 'Silná hesla a snadno zapamatovatelné fráze, síla hesla'],
      ['Porovnat texty', 'Co přibylo a co zmizelo mezi dvěma verzemi textu'],
      ['Symboly a emoji', 'Uvozovky, pomlčky, €, ×, šipky a emoji podle slova']
    ] },
    { kategoria: 'Počítač', polozky: [
      ['Disk', 'Co zabírá místo na disku, složku po složce'],
      ['Rychlost internetu', 'Ping, stahování a odesílání, historie měření'],
      ['Ping a Wi-Fi', 'Ping na router a do internetu každou sekundu, výpadky Wi-Fi, signál a kanál'],
      ['Síť a DNS', 'DNS, e-mailová doména (SPF, DKIM, DMARC), SSL certifikát, ping, porty'],
      ['O počítači', 'Procesor, grafika, paměť, disky, baterie a Windows'],
      ['Programy v Jarvisu', 'Git, Node.js a Ollama přímo v Jarvisu místo samostatných aplikací'],
      ['Hromadné přejmenování', 'Mnoho souborů najednou – bez diakritiky, číslování, najít a nahradit, vrátit zpět'],
      ['Duplicitní soubory', 'Stejné soubory podle obsahu – kopie navíc do Koše, jedna vždy zůstane'],
      ['Čas u PC', 'Kolik času v kterém programu – po dnech, jedním klikem do Výkazu práce'],
      ['Uklízeč', 'Roztřídí Stažené soubory do složek – nic nemaže, dá se to vrátit zpět']
    ] },
    { kategoria: 'Učení', polozky: [
      ['Slovíčka', 'Kartičky s opakováním ve správný čas – AI je vyrobí z textu'],
      ['Psaní všemi deseti', 'Rychlost a přesnost psaní na slovenských textech'],
      ['Encyklopedie', 'Wikipedie ve slovenštině přímo v Jarvisu, shrnutí a čtení nahlas'],
      ['Kvíz', 'AI kvíz na libovolné téma – i k maturitě, s vysvětlením'],
      ['Maturita trenér', 'Otázky z oficiálních testů maturity ze SJL a ANJ, opakování ve správný čas, krátké odpovědi opraví AI'],
      ['Graf funkcí', 'Funkce jako ve škole – graf, nulové body, průsečíky a tabulka hodnot'],
      ['Zeměpis', 'Vlajky a hlavní města – kvíz pro Evropu i celý svět'],
      ['EduPage', 'Školní rozvrh se suplováním z EduPage přímo v Jarvisovi'],
      ['Poznámky ze školy', 'Učivo podle předmětů jako ve Wordu – ukládá se samo do počítače i bez internetu, nic se neztratí']
    ] },
    { kategoria: 'Hry', polozky: [
      ['2048', 'Spojujte čísla až do 2048'], ['Sudoku', 'Tři úrovně obtížnosti, poznámky, kontrola a čas'],
      ['Piškvorky', 'Pět v řadě proti Jarvisovi'], ['Pexeso', 'Najděte páry, rekordy podle velikosti'],
      ['Had', 'Klasický had, zrychluje se'], ['Náhoda', 'Kostky, mince, číslo a rozdělení do týmů'],
      ['Šachy', 'Šachy proti Jarvisovi ve třech úrovních'], ['Miny', 'Hledání min, první klik je vždy bezpečný'],
      ['Kostky', 'Padající kostky se stínem a odkládáním'], ['Solitér', 'Klondike s 1 nebo 3 kartami'],
      ['Čtyřka', 'Čtyři v řadě proti Jarvisovi nebo ve dvou'], ['Slovko', 'Slovenské Wordle, každý den nové slovo'],
      ['Arkanoid', 'Pálka, míček a cihly – 6 levelů']
    ] }
  ],

  otazky: [
    ['Mohu si Jarvise nejdřív vyzkoušet?', 'Ano. Jarvise si stáhnete zdarma a 7 dní používáte celého kromě placených rozšíření – bez licenčního klíče, bez karty a bez závazku. Když si vyberete plán, licenční klíč vložíte do téhož Jarvise a pokračujete dál. Když si plán nevyberete, Jarvis se po 7 dnech uzamkne, nic neplatíte a vaše data zůstanou v počítači. Každé placené rozšíření si pak ještě jednou vyzkoušíte 7 dní naplno přímo v Jarvisovi.'],
    ['Na jakém počítači Jarvis běží?', 'Na Windows 10 nebo 11 (64-bit). Doporučujeme alespoň 16 GB RAM. Pro vlastní offline AI model je vhodná grafika NVIDIA s 12 GB paměti nebo 32 GB RAM – před objednávkou vám počítač rád zkontroluji.'],
    ['Musím mít předplatné ChatGPT nebo Claude?', 'Ne. Jarvis použije váš vlastní API klíč (Claude, ChatGPT, Gemini a další služby), který platíte přímo poskytovateli podle použití, bez mé přirážky. Jde to i bez klíče, s offline modelem přímo v počítači. Zda lze v Jarvisu použít i předplatné ChatGPT Plus, Claude Pro nebo Gemini, určují podmínky jejich poskytovatele, proto ho neslibuji.'],
    ['Co přesně dostanu za instalaci?', 'Jarvise nainstalovaného a nastaveného na vaši práci: připojené AI účty, poštu, kalendář a WhatsApp, nastavené firmy, ceny a styl odpovědí, import kontaktů, 60 minut zaškolení a 14 dní přednostní pomoci. Instalace je na přání a platí se jednou – 99 €. Stáhnout a nainstalovat si Jarvise můžete i sami zdarma.'],
    ['Proč se platí měsíčně?', 'Měsíční plán je licence k používání Jarvise a péče o něj: průběžné aktualizace a nové funkce, opravy, kontrola po každé nové verzi a podpora podle plánu. Při roční platbě zaplatíte 12 měsíců za cenu 10.'],
    ['Co když přestanu platit?', 'Licence platí do posledního zaplaceného dne. Poté máte 14 dní na obnovení, než se Jarvis uzamkne. Vaše data zůstávají ve vašem počítači a můžete si je kdykoli exportovat.'],
    ['Kde jsou moje data a kdo je vidí?', 'Všechno je ve vašem počítači. Hesla šifruje Windows a AI je nikdy nedostane. Text, který napíšete, jde jen AI službě, kterou zvolíte – u offline modelu zůstává ve vašem počítači. Když si AI něco hledá na internetu, hledaná slova dostane vyhledávač DuckDuckGo nebo Bing. Já jako prodávající k vašim datům přístup nemám; při vzdálené pomoci jen po dobu připojení, které sami povolíte a kdykoli ukončíte.'],
    ['Jak probíhá instalace?', 'Sami: stáhnete instalátor, spustíte ho a napíšete své jméno – trvá to pár minut. Pokud si objednáte instalaci u mě, po zaplacení se domluvíme na termínu. Instalace trvá obvykle 2–3 hodiny přes sdílení obrazovky, v okolí Sence a Bratislavy i osobně. Vy při tom jen přihlásíte své účty – hesla nezadávám já.'],
    ['Mohu Jarvise vidět před objednávkou?', 'Ano – stáhněte si ho a 7 dní ho zkoušejte zdarma. Pokud chcete, napište mi a domluvíme i krátký videohovor, na kterém vám Jarvise ukážu naživo a odpovím na otázky.'],
    ['Funguje i na Macu nebo v mobilu?', 'Jarvis běží na Windows. V mobilu (iPhone i Android) ho máte přes soukromé spojení s vaším počítačem – ten musí být zapnutý. Na Mac zatím není.'],
    ['Dělá Jarvis něco bez mého souhlasu?', 'Čtení a běžné věci dělá hned a dá vědět. Před odesláním e-mailu, platbou, nákupem, smazáním, zveřejněním nebo potvrzením čehokoli se vždy zeptá. Hesla nikdy nepíše – přihlašujete se sami.'],
    ['Kolik počítačů mohu mít?', 'Podle plánu: Start 1, Business 3 a Pro 5 počítačů. Počítač každého člověka v Týmu je v ceně Týmu a do plánu se nepočítá; Jarvis v mobilu se nepočítá vůbec. Na další počítač si Jarvise nainstalujete sami; pokud to mám udělat já, instalace stojí 99 €.'],
    ['Mohu změnit plán?', 'Kdykoli. Vyšší plán platí od zaplacení rozdílu, nižší od dalšího období.'],
    ['Jak se platí?', 'Převodem na účet podle objednávky – v bankovní aplikaci stačí naskenovat SEPA QR kód nebo zaplatit podle IBAN. Měsíční plán se platí předem na měsíc, roční na 12 měsíců. Po zaplacení vám pošlu licenční klíč e-mailem. Platba kartou přibude.'],
    ['Mohu od smlouvy odstoupit?', 'Spotřebitel může od smlouvy uzavřené na dálku odstoupit do 14 dnů bez udání důvodu. Pokud při objednávce požádá, abych začal dříve, zaplatí jen poměrnou část za již poskytnuté plnění a po úplném poskytnutí služby nebo zahájení dodávky digitálního obsahu právo na odstoupení zaniká. Podrobnosti jsou v obchodních podmínkách.'],
    ['Co když se něco pokazí?', 'Jarvis se po každé aktualizaci sám zkontroluje a chybu zapíše. Napište mi a ozvu se v čase podle vašeho plánu.']
  ]
};
