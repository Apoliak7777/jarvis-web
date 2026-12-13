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
    { id: 'start', nazov: 'Start', mesacne: 15, pc: 1, pre: 'Egy embernek, aki mindent egyetlen ablakban szeretne kezelni.',
      body: ['Minden funkció és 70+ alkalmazás', 'Minden bővítmény alapja benne van az árban – pl. fizetési felszólítás QR-kóddal, mentés egy kattintással, cégellenőrzés, szerviz-emlékeztetők', '1 számítógép', 'Folyamatos frissítések és új funkciók', 'E-mailes támogatás 2 munkanapon belül'] },
    { id: 'biznis', nazov: 'Business', mesacne: 29, pc: 3, odporucany: true, pre: 'Egyéni vállalkozónak és kis cégnek, amely a levelezésből és az ügyfelekből él.',
      body: ['Minden a Start csomagból', 'Akár 3 számítógép', 'Jarvis a telefonon – a beállítás az árban', 'Támogatás 1 munkanapon belül', 'Távsegítség havonta egyszer', 'Ellenőrzés és finomhangolás negyedévente'] },
    { id: 'pro', nazov: 'Pro', mesacne: 49, pc: 5, pre: 'Cégnek, amely a Jarvist a saját munkájához szeretné igazítani.',
      body: ['Minden a Business csomagból', 'Akár 5 számítógép', 'Saját offline AI-modell – a beállítás az árban', 'Havonta 1 óra testre szabott munka', 'Támogatás 4 órán belül munkanapokon, telefonon is', 'Az új funkciókat mások előtt kapja meg'] }
  ],
  porovnanie: [
    ['Minden funkció és 70+ alkalmazás', true, true, true],
    ['Minden bővítmény alapja (fizetési felszólítás QR-rel, kézzel felvitt bizonylatok, 10 céges dokumentum, mentés, QR az értékelésekhez, cégellenőrzés, 2 dokumentumsablon, szerviz-emlékeztetők)', true, true, true],
    ['Számítógépek száma', '1', '3', '5'],
    ['Frissítések és új funkciók', true, true, true],
    ['E-mailes támogatás', '2 munkanapon belül', '1 munkanapon belül', '4 órán belül'],
    ['Telefonos támogatás', false, false, true],
    ['Távsegítség képernyőmegosztással', false, 'havonta 1×', 'igény szerint'],
    ['Jarvis a telefonon (beállítás)', '59 €', 'az árban', 'az árban'],
    ['Saját offline AI-modell (beállítás)', '149 €', '149 €', 'az árban'],
    ['A Jarvis ellenőrzése és finomhangolása', false, 'negyedévente egyszer', 'havonta egyszer'],
    ['Testre szabott munka', false, false, 'havonta 1 óra'],
    ['Új funkciók elsőként (előzetes verziók)', false, false, true]
  ],
  instalaciaObsahuje: [
    'A Jarvis telepítése az Ön számítógépére – távolról, Senec (Szenc) és Bratislava (Pozsony) környékén személyesen is',
    'Az AI-hoz tartozó API-kulcsainak csatlakoztatása (például Claude, ChatGPT vagy Gemini)',
    'Levelezés (az összes postafiókja), naptár és WhatsApp csatlakoztatása',
    'Beállítás az Ön munkájához: menü, cégek, árak, aláírás és a válaszok stílusa',
    'Névjegyek importálása egy forrásból (Excel, Outlook vagy telefon)',
    '60 perc betanítás, amíg el nem igazodik benne',
    '14 nap elsőbbségi segítség a telepítés után',
    'Licenc az első számítógépre'
  ],

  /* Obchod. kategoria: plany | doplnky | sluzby | baliky. cena = jednorazovo; plán má cenu z plany[]. */
  kategorie: [
    { id: 'plany', nazov: 'Telepítés és csomagok' },
    { id: 'doplnky', nazov: 'Kiegészítők' },
    { id: 'rozsirenia', nazov: 'Céges bővítmények' },
    { id: 'sluzby', nazov: 'Szolgáltatások' },
    { id: 'baliky', nazov: 'Csomagajánlatok' }
  ],
  produkty: [
    { id: 'instalacia', kategoria: 'plany', nazov: 'A Jarvis telepítése és beállítása', cena: 99, ikona: 'install',
      kratko: 'A munkájához telepített és beállított Jarvis. Igény szerint – letölteni és telepíteni maga is tudja.',
      popis: 'A Jarvist úgy telepítem és állítom be, hogy már az első naptól valódi munkára használhassa – ne csak kipróbálásra. Összekapcsoljuk az AI-fiókjait, a levelezését és a naptárát, beállítjuk a cégeit, az árait és a válaszok stílusát, és egy óra alatt megmutatok mindent, ami fontos.',
      obsahuje: 'instalacia', poznamka: 'Egyszer kell fizetni. A telepítéshez havi vagy éves csomagot választ.' },
    { id: 'plan-start', kategoria: 'plany', plan: 'start', nazov: 'Start csomag', ikona: 'plan',
      kratko: '1 számítógép, minden funkció, frissítések és e-mailes támogatás.',
      popis: 'A teljes Jarvis minden funkcióval egy embernek, egy számítógépen. A frissítések és az új funkciók maguktól érkeznek, a kérdésekre e-mailben 2 munkanapon belül válaszolok.' },
    { id: 'plan-biznis', kategoria: 'plany', plan: 'biznis', nazov: 'Business csomag', ikona: 'plan',
      kratko: 'Akár 3 számítógép, Jarvis a telefonon és gyorsabb támogatás.',
      popis: 'Egyéni vállalkozónak vagy kis cégnek: a Jarvis akár három számítógépen, telefonon (a beállítás az árban), támogatás egy munkanapon belül, havonta egyszer távsegítség, negyedévente pedig ellenőrzés, hogy minden úgy fut-e, ahogy kell.' },
    { id: 'plan-pro', kategoria: 'plany', plan: 'pro', nazov: 'Pro csomag', ikona: 'plan',
      kratko: 'Akár 5 számítógép, offline AI, havonta egy óra testre szabott munka.',
      popis: 'A cégéhez igazított Jarvis: akár öt számítógép, saját offline AI-modell beállítva az árban, havonta egy óra testre szabott munka (új funkció, automatizálás, integráció), és támogatás munkanapokon 4 órán belül, telefonon is.' },

    { id: 'dalsi-pc', kategoria: 'doplnky', nazov: 'Jarvis egy további számítógépre', cena: 99, ikona: 'pc', mnozstvo: true,
      kratko: 'Telepítés és beállítás egy további számítógépen a csomagja keretében.',
      popis: 'Telepítem a Jarvist a cége egy további számítógépére, és csatlakoztatom hozzá az adott ember fiókjait. A számítógépek számát a csomag határozza meg (Start 1, Business 3, Pro 5); ha többre van szüksége, elég egy magasabb csomag. A csapat minden tagjának számítógépe benne van a Csapat bővítmény árában, és nem számít bele a csomagba.' },
    { id: 'mobil', kategoria: 'doplnky', nazov: 'Jarvis a telefonon', cena: 59, ikona: 'phone', vCene: ['biznis', 'pro'],
      kratko: 'A teljes Jarvis a telefonján, az Ön számítógépével létesített privát, titkosított kapcsolaton keresztül.',
      popis: 'A Jarvis iPhone-on és Androidon: csevegés, posta, feladatok, napi áttekintés, igen/nem jóváhagyás és értesítések. A kapcsolat az Ön telefonja és számítógépe közötti privát, titkosított hálózaton keresztül megy – az internetről senki nem látja. A telefonról megadott feladat akkor is végigfut a számítógépen, ha lezárja a telefont.',
      poznamka: 'A Business és a Pro csomagban a beállítás az árban van. A számítógépnek be kell lennie kapcsolva.' },
    { id: 'offline-ai', kategoria: 'doplnky', nazov: 'Saját offline AI-modell', cena: 149, ikona: 'chip', vCene: ['pro'],
      kratko: 'AI, amely csak az Ön számítógépén fut. Amit ír neki, ott is marad.',
      popis: 'Telepítek és finomhangolok egy nyelvi modellt, amely közvetlenül az Ön videokártyáján fut. A Jarvis érzékeny dolgokra (levelezés, szerződések, a cég számai) és tartalékként használja, ha nincs internet vagy előfizetés. Az internetre csak azok a szavak mennek ki, amelyekre a weben keres. A megrendelés előtt ellenőrzöm, hogy a számítógépe bírja-e.',
      poznamka: 'Ajánlott: 12 GB memóriás NVIDIA videokártya vagy 32 GB RAM. A Pro csomagban az árban van.' },
    { id: 'obchodnik', kategoria: 'doplnky', nazov: 'Testre szabott Kereskedő', cena: 149, ikona: 'deal',
      kratko: 'Érdeklődők a postafiókokból, az Ön stílusában megírt válaszok és fizetési emlékeztetők.',
      popis: 'A Kereskedőt az Ön üzletére állítom be: mit árul, milyenek az árai, hogyan válaszol, és mi a következő lépés. A Jarvis ezután 15 percenként átnézi a céges postafiókokat, az érdeklődőket felveszi az Ügyfelek közé, jóváhagyásra előkészíti a választ, és emlékeztet a válasz nélkül maradt ajánlatra és a ki nem fizetett munkára is.' },
    { id: 'prenos-dat', kategoria: 'doplnky', nazov: 'Névjegyek és adatok átvitele', cena: 79, ikona: 'import',
      kratko: 'Névjegyek és ügyfelek több forrásból – Excel, régi CRM, Outlook, telefon.',
      popis: 'Átviszem a névjegyeit, ügyfeleit és jegyzeteit több forrásból a Jarvisba, összevonom az ismétlődéseket, ellenőrzöm az e-mail-címeket, és a cégekhez kiegészítem az adatokat a nyilvántartásból az IČO (szlovák cégazonosító) alapján.' },
    { id: 'hlas', kategoria: 'doplnky', nazov: 'Testre szabott hang és diktálás', cena: 49, ikona: 'mic',
      kratko: 'Mikrofon, saját nevek és kifejezések szótára, billentyűparancsok.',
      popis: 'Úgy állítom be a diktálást, hogy értse az Ön munkáját: az ügyfelek, termékek és szakkifejezések szótára, billentyűk a diktáláshoz bármelyik ablakba, valamint fordítás angolra. Az átírás offline, az Ön számítógépén fut.' },
    { id: 'automatizacia', kategoria: 'doplnky', nazov: 'Testre szabott automatizálás', cena: 149, ikona: 'auto', mnozstvo: true,
      kratko: 'Egy ismétlődő feladat, amelyet a Jarvis magától elvégez – pl. a levelezésben érkező számlák Excelbe gyűjtése.',
      popis: 'Kiválasztunk egy olyan dolgot, amelyet Ön újra és újra elvégez, a Jarvis pedig a beállított időpontban magától csinálja: a levelezésben érkező számlák táblázatba gyűjtése, reggeli áttekintés a levelezésről és a feladatokról, a weboldal és a webáruház ellenőrzése, heti bevételi összesítő. Küldés vagy fizetés előtt mindig rákérdez.' },
    { id: 'odoo', kategoria: 'doplnky', nazov: 'Odoo-integráció', cena: 290, ikona: 'link',
      kratko: 'A Jarvis olvas az Ön Odoo-jából és ír bele – megrendelések, kapcsolatok, számlák.',
      popis: 'Az API-n keresztül összekapcsolom a Jarvist az Ön Odoo rendszerével: megkeres egy megrendelést vagy számlát, rögzít egy új kapcsolatot vagy feladatot, és áttekintést készít. Az alapintegráció legfeljebb 5 típusú rekordot fed le; a nagyobb terjedelmet előre megbeszéljük.' },
    { id: 'prepojenie', kategoria: 'doplnky', nazov: 'Integráció az Ön rendszerével', cena: 190, ikona: 'link',
      kratko: 'Pohoda, Money S3, SuperFaktúra, PrestaShop, Shopify, Google Workspace vagy Microsoft 365.',
      popis: 'Összekapcsolom a Jarvist azzal a rendszerrel, amelyet a cég már használ – könyvelőprogram (Pohoda, Money S3), számlázás (SuperFaktúra), webáruház (PrestaShop, Shopify – a WooCommerce-hez és a Shoptethez ott a Webáruház-kapcsolat bővítmény) vagy Google Workspace, illetve Microsoft 365. A Jarvis olvas belőle és ír bele. Az ár egy rendszer alapszintű összekapcsolására vonatkozik; a nagyobb terjedelmet előre egyeztetjük.' },
    { id: 'postupy', kategoria: 'doplnky', nazov: 'Céges munkafolyamatok', cena: 149, ikona: 'auto',
      kratko: '5 „ha reklamáció érkezik, tedd ezt” típusú munkafolyamat – a Jarvis lépésről lépésre betartja őket.',
      popis: 'Együtt leírunk öt olyan dolgot, amelyet a cégében mindig ugyanúgy csinálnak (reklamáció, új ügyfél, anyagrendelés, ajánlat, havi zárás), és munkafolyamatként beállítom őket a Jarvisban. Ha azt mondja: „reklamáció érkezett”, a Jarvis pontosan az Ön szabályai szerint jár el.' },
    { id: 'vzhlad', kategoria: 'doplnky', nazov: 'Céges megjelenés', cena: 99, ikona: 'palette',
      kratko: 'A cége logója, színei és neve a Jarvisban.',
      popis: 'A Jarvis a cége színeiben, az Ön logójával és nevével („Jarvis · Bagoly Kávézó”), üdvözléssel a munkatársaknak és céges aláírással a válaszokban.' },

    /* Rozšírenia pre firmy: mesačne ku plánu, platia spolu s licenciou (v kľúči pole m). pripravujeme = zatiaľ sa nedá kúpiť.
       zaklad = čo z rozšírenia má každý plán zadarmo (Jarvis 3.117: ľahká verzia v každom Jarvisovi, rozšírenie pridá zvyšok). */
    { id: 'modul-reporty', modul: 'reporty', kategoria: 'rozsirenia', nazov: 'Áttekintés a tulajdonosnak', mesacne: 5, ikona: 'chart', snimka: 'modul_prehlad',
      zaklad: 'az Ez a hét kártya az Üzletben bevételekkel, kifizetetlen számlákkal és új érdeklődőkkel, valamint minden munkánál a bevétel és a ledolgozott órák.',
      kratko: 'Minden hétfőn a cég összefoglalója és minden munka jövedelmezősége – mennyit hozott a költségek után.',
      popis: 'Minden hétfő reggel megkapja a cég összefoglalóját: bevételek és kiadások az előző héthez és hónaphoz képest, új érdeklődők, nyitott ajánlatok, mi vár kifizetésre, és mely feladatok határideje járt le. A hónap végén PDF-ben a zárás, amelyet elküldhet a társtulajdonosnak vagy a könyvelőnek. Ehhez jön a Mikor fogy el a pénz: a számlaegyenleg 30, 60 és 90 nap múlva a számlák, bizonylatok, rendszeres kifizetések és szerződések esedékessége szerint, és figyelmeztetés, ha nulla alá csökkenne. Munkák jövedelmezősége: minden munkánál a számlákból származó bevétel, a Munkaidő-kimutatás ledolgozott órái, a raktári anyag, valamint a hozzá rendelt bizonylatok és költségek – nyereség, árrés és óránkénti kereset, hogy lássa, mely munkák érik meg.' },
    { id: 'modul-hovory', modul: 'hovory', kategoria: 'rozsirenia', nazov: 'Hívások és megbeszélések a CRM-be', mesacne: 9, ikona: 'phonecall', snimka: 'modul_hovory_navrh',
      zaklad: 'Megbeszélés jegyzőkönyve – felvétel, átirat és összefoglaló.',
      kratko: 'Felvett hívás vagy megbeszélés → átirat, összefoglaló és feladatok egyenesen az ügyfélhez.',
      popis: 'Vegyen fel egy ügyfélhívást vagy megbeszélést, és a Jarvis átiratot készít belőle arról, hogy ki mit mondott, rövid összefoglalót és feladatokat. Mindent a megfelelő ügyfélhez rögzít, a feladatokat pedig a táblára teszi. Az átírás offline, az Ön számítógépén fut.' },
    { id: 'modul-faktury', modul: 'faktury', kategoria: 'rozsirenia', nazov: 'Számlák és fizetési felszólítások', mesacne: 9, ikona: 'invoice', snimka: 'modul_faktury',
      zaklad: 'fizetési felszólítás PAY by square QR-kóddal és szöveggel az ügyfélnek.',
      kratko: 'Számla QR-kóddal és kártyás fizetéssel, e-számlák Peppolon keresztül, ajánlat Elfogadás gombbal és magától párosított befizetések.',
      popis: 'A fizetéshez QR-kódos számlát közvetlenül az ügyfél adatlapjáról állítja ki – sorszámozással, PDF-ben és rögtön Peppol e-számlaként is a 2027-től kötelező e-számlázáshoz. Egy kattintással elküldi e-mailben, rögzül az Üzletben, a Jarvis pedig figyeli a határidőt: utána 3 és 14 nappal felszólítást készít, amelyet Önnek csak ellenőriznie és elküldenie kell. E-számlák Peppolon keresztül: egy digitális postásnál (a szlovák SAPI-SK szabványt használó Peppol hozzáférési pontnál) vezetett fiókkal a Jarvis a számlát közvetlenül a vevő rendszerébe küldi, a beszállítók e-számláit pedig maga veszi át a Bizonylatokba. Kártyás fizetés: az Ön Stripe-fiókjával minden számla e-mailje kártyás fizetési linket is tartalmaz, és fizetés után a számla magától kifizetettnek jelölődik. Banki befizetések: a netbanki kivonatot (XML vagy CSV, a Fio banka esetén automatikusan is) a változó szimbólum és az összeg alapján párosítja a számlákkal és bizonylatokkal – a bank beérkezett fizetésről szóló e-mail-értesítéseit pedig félóránként magától párosítja (csak a banktól származó, ellenőrzött üzeneteket). Ajánlat Elfogadás gombbal: az árajánlatot linkként küldi el, az ügyfél egy kattintással elfogadja, és az Ügyfelekben létrejön a munka, ha kéri, előlegszámlával együtt. Az ismétlődő számlák (tárhely, szervizszerződés, bérleti díj) havonta, negyedévente vagy évente maguktól elkészülnek, a kifizetett előlegszámlát egy kattintással elszámolja, a számlához pedig jóváírást állít ki. Minden hónapra exportot készít a könyvelőnek POHODA-ba vagy Money S3-ba. Áfaalanyoknak és alanyi mentességű vállalkozásoknak egyaránt működik.' },
    { id: 'modul-doklady', modul: 'doklady', kategoria: 'rozsirenia', nazov: 'Bizonylatok a levelezésből', mesacne: 9, ikona: 'mail', snimka: 'modul_doklady',
      zaklad: 'kézzel felvitt bizonylat (PDF vagy fotó) – Jarvis kiolvassa a szállítót, az összeget és a határidőt, és felveszi az Üzletbe.',
      kratko: 'Számlák és nyugták a levelezésből és a telefonról egy táblázatba a könyvelőnek.',
      popis: 'A Jarvis naponta egyszer megkeresi a levelezésben a beérkezett számlákat és e-számlákat, a lefényképezett blokkot is elolvassa, és kiírja a szállítót, az összeget, az áfát, a határidőt, az IBAN-t és a változó szimbólumot. Önnek csak ellenőriznie kell az adatokat, és egy kattintással kiadásként rögzíteni; amit fizetni kell, azt a telefonon QR-kóddal rendezi. A hónap végén csomagot készít a könyvelőnek – Excel-táblázatot és az összes bizonylatot egy ZIP-fájlban, vagy POHODA-ba, illetve Money S3-ba importálható fájlt. Az esedékes bizonylatokat egyszerre fizeti ki egy SEPA csoportos átutalással, amelyet csak feltölt a netbankba.' },
    { id: 'modul-znalosti', modul: 'znalosti', kategoria: 'rozsirenia', nazov: 'Céges tudásbázis', mesacne: 9, ikona: 'book',
      zaklad: 'legfeljebb 10 dokumentum és kérdések róluk a Céges tudás appban.',
      kratko: 'A Jarvis megtanulja az árlistáit, eljárásait és szerződéseit, és ezek alapján válaszol.',
      popis: 'Átadja a Jarvisnak a céges dokumentumokat – árlistákat, eljárásokat, szerződéseket, válaszokat a gyakori kérdésekre –, és ő ezek alapján válaszol, a forrásra való hivatkozással is. Az új munkatárs a Jarvist kérdezi Ön helyett, és a válaszok mindig az érvényes árlista szerintiek.' },
    { id: 'modul-sukromie', modul: 'sukromie', kategoria: 'rozsirenia', nazov: 'Privát mód', mesacne: 9, ikona: 'lock',
      zaklad: 'a Jarvis összes adatának mentése egy kattintással mappába, USB-re vagy NAS-ra.',
      kratko: 'A posta és az ügyfelek csak offline AI-n keresztül, napló és mentések a céges lemezre.',
      popis: 'Érzékeny adatokkal dolgozó cégeknek: a levelezés, az ügyfelek és a szerződések kizárólag az Ön számítógépén lévő AI-modellhez kerülnek, soha nem a felhőbe. Ha ez az AI keresni akar valamit az interneten, előbb megkérdezi, és megmutatja pontosan azokat a szavakat, amelyek kimennének. A napló megmutatja, ki mit csinált, az adatok pedig minden nap titkosítva mentődnek a céges lemezre vagy NAS-ra. Offline AI-modellt igényel.' },
    { id: 'modul-recenzie', modul: 'recenzie', kategoria: 'rozsirenia', nazov: 'Értékelések és hírnév', mesacne: 5, ikona: 'star',
      zaklad: 'link és QR-kód a Google-értékeléshez, kézzel hozzáadott értékelések, válaszjavaslat rájuk és értékeléskérés e-mailben.',
      kratko: 'A Google-értékelések figyelése és válaszok az Ön stílusában, NFC-kártyák új értékelésekhez.',
      popis: 'A Jarvis figyeli a cége új Google-értékeléseit, szól, ha rossz érkezik, és az Ön stílusában választ készít. A számla kifizetése után néhány nappal értékeléskérést készít az ügyfélnek a Piszkozatokba – mindenkinek legfeljebb évente egyszer. Ehhez jönnek a ťukni NFC-kártyák a pultra – az ügyfél odaérinti a telefonját, és azonnal értékelést ír.' },
    /* Jarvis 3.118: druhá várka – Preverenie firmy, Dokumenty zo šablón, Hromadné maily, Tendre a dotácie; Sklad hotový */
    { id: 'modul-preverenie', modul: 'preverenie', kategoria: 'rozsirenia', nazov: 'Cégellenőrzés', mesacne: 5, ikona: 'shield',
      zaklad: 'egy cég teljes ellenőrzése cégszám vagy név alapján – 21 forrás a cégjegyzéktől a szankciós listákig, jelzőlámpa és pontszám indokokkal.',
      kratko: 'Az ügyfelek és beszállítók heti figyelése, egész cégszámlista egyszerre és egy személy cégei jelzőlámpával.',
      popis: 'Üzlet előtt megadja a cégszámot vagy a cég nevét, a Jarvis pedig 21 forrást néz át – a cégjegyzéktől és a beszámolóktól az adóhivatal, a társadalombiztosító, valamint a Dôvera és a Union egészségbiztosító adósain át a csődökig, a zálogjogokig és a szankciós listákig. Figyelmeztet azokra az áfaalanyokra is, akiknél a regisztráció törlésének oka áll fenn, és akiknek az áfájáért Ön felelne, az eredményt pedig jelzőlámpában és 0-tól 100-ig terjedő pontszámban foglalja össze, indokokkal. A bővítménnyel minden héten maga ellenőrzi újra az összes ügyfelet és beszállítót, és szól, ha valamelyik megjelenik az adósok között vagy csődbe kerül. Emellett egyszerre ellenőriz egy egész cégszámlistát, legfeljebb 200 céget: mindegyikhez jelzőlámpa, pontszám és indokok, az eredmény pedig Excelbe tölthető táblázat. Egy kattintással azokat a cégeket is ellenőrzi, amelyekben egy személy a cégjegyzék szerint szerepel, egyszerre legfeljebb 25-öt.' },
    { id: 'modul-sablony', modul: 'sablony', kategoria: 'rozsirenia', nazov: 'Dokumentumok sablonokból', mesacne: 5, ikona: 'invoice',
      zaklad: 'két saját Word-sablon az Ügyfelekből és a cégnyilvántartásból kitöltve – Word és PDF.',
      kratko: 'Szerződések, jegyzőkönyvek és rendelések az Ön Word-sablonjaiból egy kattintással.',
      popis: 'A Word-dokumentumába olyan mezőket ír, mint {{firma}}, {{ico}} vagy {{adresa}}, a Jarvis pedig kitölti az ügyfél adatlapjából, a cégnyilvántartásból és az Ön cégadataiból – kész Word és PDF. A bővítmény tetszőleges számú sablont és egyszerre több ügyfélnek szóló dokumentumot ad.' },
    { id: 'modul-hromadne', modul: 'hromadne', kategoria: 'rozsirenia', nazov: 'Körlevelek az ügyfeleknek', mesacne: 9, ikona: 'mail',
      kratko: 'Egy e-mail a kiválasztott ügyfeleknek a nevükkel – a piszkozatokba vagy lassan a postafiókból.',
      popis: 'Ön megír egy e-mailt (akár AI segítségével), a Jarvis pedig minden kiválasztott ügyfélnek elkészíti a nevével és cégével – a piszkozatokba ellenőrzésre, vagy lassan kiküldi az Ön postafiókjából, hogy senki ne jelölje spamnek. Minden e-mail alá leiratkozási sort tesz, és a „leiratkozás” választ maga kezeli.' },
    { id: 'modul-tendre', modul: 'tendre', kategoria: 'rozsirenia', nazov: 'Közbeszerzések és támogatások', mesacne: 9, ikona: 'deal',
      kratko: 'Minden reggel új közbeszerzések és támogatási felhívások ahhoz, amivel Ön foglalkozik.',
      popis: 'Megírja, mivel foglalkozik a cége, a Jarvis pedig minden reggel átnézi a szlovák ajánlatkérők új közbeszerzéseit az EU-közlönyben (TED) és az új támogatási felhívásokat (Eurofondy, MIRRI, SBA). Ami illik, azt határidővel és értékkel mutatja, és szól Önnek.' },
    { id: 'modul-sklad', modul: 'sklad', kategoria: 'rozsirenia', nazov: 'Raktár és rendelések', mesacne: 9, ikona: 'pack',
      kratko: 'Egyszerű raktár, figyelmeztetés minimális készletre és rendelés egy kattintással.',
      popis: 'Egyszerű raktár bonyolult rendszer nélkül: áru és anyag, bevét, kiadás és leltár előzményekkel, minimális készletek és figyelmeztetés, ha valami fogytán van. A beszállítónak szóló rendelést a Jarvis e-mailként készíti elő, Önnek csak el kell küldenie, szállítás után pedig egy kattintással beraktározza az árut. Az Excel-listát egyszerre töltheti fel.' },
    /* Jarvis 3.119: GDPR pre firmu a Prepojenie s e-shopom */
    { id: 'modul-gdpr', modul: 'gdpr', kategoria: 'rozsirenia', nazov: 'GDPR a cégnek', mesacne: 5, ikona: 'lock',
      zaklad: 'ügyféltájékoztató a személyes adatok kezeléséről és hozzájárulás az adatkezeléshez – a cége adataival kitöltve, PDF-ben.',
      kratko: 'Adatkezelési nyilvántartás, az érintettek kérelmei figyelt határidővel, hozzájárulások és incidensek.',
      popis: 'Minden, amire egy kis cégnek a GDPR-hoz szüksége van, egy helyen: adatkezelési nyilvántartás minták alapján (ügyfelek, alkalmazottak, hírlevél, kamerák), az érintettek kérelmei a figyelt egyhónapos határidővel és a válasz a Piszkozatokban, a hozzájárulások nyilvántartása, adatvédelmi incidensek a bejelentésre nyitva álló 72 órával és dokumentumok a cége adataival – ügyféltájékoztató, hozzájárulás, adatfeldolgozói szerződés és a munkavállalók tájékoztatása.' },
    { id: 'modul-eshop', modul: 'eshop', kategoria: 'rozsirenia', nazov: 'Webáruház-kapcsolat', mesacne: 9, ikona: 'cart',
      kratko: 'A WooCommerce- vagy Shoptet-rendelések maguktól kerülnek az ügyfelekhez, a számlákhoz és a raktárba.',
      popis: 'A Jarvis 30 percenként benéz az Ön WooCommerce- vagy Shoptet-webáruházába, és az új rendeléseket magától feldolgozza: az ügyfelet rögzíti az Ügyfelekben, kiállítja a számlát (ha nem a webáruház teszi), az árut kód szerint leírja a raktárból, a bevételt pedig rögzíti az Üzletben. Elég egy csak olvasásra szóló kulcs – a Jarvis semmit sem ír a webáruházba.' },
    /* Jarvis 3.120: Tím a Rezervácie online hotové (Jarvis Brána na stiahnut.apoliak.sk), nové Zmluvy a poistky a AI asistent na web */
    { id: 'modul-tim', modul: 'tim', kategoria: 'rozsirenia', nazov: 'Csapat', mesacne: 5, zaCloveka: true, mnozstvo: true, ikona: 'team',
      kratko: 'Közös ügyfelek, feladatok és jegyzetek mindenkinek a cégnél.',
      popis: 'Ügyfelek, feladatok és jegyzetek közösen az egész cégnek: ki melyik munkáért felel, mi kész és mi késik. A kollégákat meghívóval hívja meg, mindenkinek saját szerepe van, és csak azt látja, amit Ön engedélyez; az egyik számítógépen végzett változás fél percen belül megjelenik a többin; ha ketten ugyanazt módosítják, az újabb változás érvényes. Csak az kerül megosztásra, ami a csapatnak szól – az Ügyfelek, a Feladatokban a Csapat tábla és a csapatnak jelölt jegyzetek; a privát jegyzetek az Önéi maradnak. Az adatok olyan kulcsokkal titkosítva utaznak a Jarvis szerverén keresztül, amelyek csak az Ön csapatánál vannak meg, így a szerver nem tudja elolvasni őket, és aki kilép a csapatból, az új változásokat már nem látja. A díj a csapat minden tagja után jár. A csapat minden tagjának számítógépe benne van a Csapat bővítmény árában, és nem számít bele a csomagja szerinti számítógépek számába.' },
    { id: 'modul-rezervacie', modul: 'rezervacie', kategoria: 'rozsirenia', nazov: 'Online foglalások', mesacne: 15, ikona: 'plan',
      kratko: 'Foglalási rendszer az ügyfeleinek – időpontok a Jarvis naptárában, várólista, statisztikák.',
      popis: 'Ügyfelei maguk foglalnak időpontot a foglalási oldalán (szalon, szerviz, tanácsadás, tanfolyamok) – a szolgáltatást, a munkatársat vagy a helyiséget, a napot és az időt a Naptára szabad időpontjai közül választják. Az időpont magától bekerül a Jarvis Naptárába, az ügyfél pedig az Ügyfelekbe, az ügyfél visszaigazolást kap e-mailben az Ön postafiókjából, és az időpont előtt emlékeztetőt; a visszaigazolásban kapott linkkel maga is áthelyezheti vagy lemondhatja. Ha minden időpont betelt, feliratkozik a várólistára, és e-mailt kap, amint felszabadul egy időpont. A szolgáltatásnál beállíthat szünetet előtte és utána, a Jarvisban látja a napot munkatársak szerint, azt, hogy ki jött el és ki nem, minden ügyfél előzményeit és a bevételi statisztikákat. A látogatás után a Jarvis Google-értékelést kér az ügyféltől. Az oldal 10 nyelven, a cége színében érhető el, és akkor is működik, ha a számítógépe ki van kapcsolva. A linkjét kiteheti a weboldalára, a Google-profiljába vagy az Instagramra.' },
    { id: 'modul-zmluvy', modul: 'zmluvy', kategoria: 'rozsirenia', nazov: 'Szerződések és biztosítások', mesacne: 5, ikona: 'contract',
      zaklad: '5 szerződés és biztosítás felmondási határidővel és emlékeztetővel.',
      kratko: 'Bérlet, biztosítások, energia és lízing felmondási határidőkkel – a Jarvis időben szól.',
      popis: 'A cég összes szerződése egy helyen – bérlet, biztosítások, energia, lízing, telefonok és szolgáltatások. A Jarvis tudja, meddig érvényesek, mikor hosszabbodnak meg maguktól, és meddig kell elküldeni a felmondást, és előre szól, egy héttel és egy nappal előtte. A felmondást PDF-levélként készíti el, a PDF-szerződésből maga olvassa ki a szerződő felet, az összeget és a határidőket, a rendszeres kifizetéseket pedig beszámítja a Mikor fogy el a pénz áttekintésbe. A bővítmény korlátlan számú szerződést, a szerződések AI-alapú kiolvasását és a PDF-felmondást adja hozzá.' },
    { id: 'modul-asistent', modul: 'asistent', kategoria: 'rozsirenia', nazov: 'AI-asszisztens a weboldalra', mesacne: 15, ikona: 'chat',
      zaklad: 'ablak az Ön weboldalán kapcsolatfelvételi űrlappal – a megkeresések egyenesen az Ügyfelekbe kerülnek.',
      kratko: 'Ablak az Ön weboldalán, amely az Ön árlistái és anyagai alapján válaszol az ügyfeleknek.',
      popis: 'A weboldalába egyetlen sor kódot illeszt be (WordPress, Wix, Shoptet vagy saját weboldal), és a jobb alsó sarokban megjelenik egy ablak a cége színében. A látogatóknak az Ön Jarvisa válaszol – csak abból, amit engedélyez neki: szolgáltatások, árak, nyitvatartás és kiválasztott dokumentumok a Céges tudásbázisból. Ha nem tudja a választ, vagy a számítógép ki van kapcsolva, kapcsolatfelvételi űrlapot kínál, és a megkeresés egyenesen az Ügyfelekbe kerül. A válaszok az Ön saját API-kulcsán vagy offline modellen keresztül készülnek, és minden kérdést és választ lát a Jarvisban.' },

    /* Jarvis 3.151 (Alex 13. 11. 2026: „tie letenky to bude za nejaký príplatok … dobre naceň“): 50 € ročne ako Going Premium;
       3.179.84: ceny všetkých aeroliniek z Aviasales Data API cez Bránu – Ryanair, Wizz Air, Google a Invia automatické sťahovanie
       v predávanom Jarvisovi zakazujú; ubytovanie a zájazdy sú odkazy, počasie z NASA POWER */
    { id: 'modul-letenky', modul: 'letenky', kategoria: 'rozsirenia', nazov: 'Repülőjegyek + pihenés', mesacne: 5, ikona: 'plane',
      zaklad: 'minden légitársaság legolcsóbb retúrjegyei egy repülőtérről – a tíz legolcsóbb úti cél.',
      kratko: 'Minden légitársaság olcsó repülőjegyei négy repülőtérről egyszerre, további időpontok, időjárás és árfigyelő.',
      popis: 'Megadja az időszakot, hány éjszakát szeretne maradni és a legmagasabb árat – Jarvis átnézi minden légitársaság árait Pozsonyból, Bécsből, Kassáról és Budapestről, és megmutatja a legolcsóbb retúrjegyeket az indulási időkkel, valamint ugyanazon útvonal további légitársaságait. Az árak az Aviasales utolsó két napos kereséseiből származnak, ezért változhatnak – a pontos árat és a vásárlást az Aviasales mutatja meg Önnek. Minden úti célnál további időpontok, az adott hónap időjárása, fotó a helyről és link a szálláshoz pontosan a repülés napjaira; a repülővel, szállással és ellátással járó szervezett utakat Jarvis megnyitja Önnek az Invia.sk-n. Az árfigyelő 3 óránként átnézi a keresését, és értesítéssel jelez, ha olcsóbb járat jelenik meg. Minden Jarvisban alapból: egy repülőtér és a tíz legolcsóbb úti cél.' },

    /* Jarvis 3.179.83 (Alex 11.–12. 12. 2026: „… a že by ten offline model vedel spravovať socialne siete daným firmám“, „nech to
       zarába“): Klipy na siete a zverejňovanie na siete každej firmy – 15 € ako Rezervácie online; AI strih ostáva v každom Jarvise */
    { id: 'modul-siete', modul: 'siete', kategoria: 'rozsirenia', nazov: 'Közösségi média', mesacne: 15, ikona: 'chart',
      zaklad: 'Videóvágás a szöveg alapján – a törölt mondat eltűnik a videóból, kikerülnek az „öö”-k és a csend, szóról szóra feliratok a cég színeiben és formátum minden hálózatra',
      kratko: 'Minden cég Facebookja, Instagramja, LinkedInje és YouTube-ja külön – a jóváhagyott bejegyzéseket Jarvis magától közzéteszi a tervezett időben',
      popis: 'Hosszú videóból rövid, feliratos klipek és bejegyzések, amelyeket Jarvis magától közzétesz a Facebookon, az Instagramon, a LinkedInen és a YouTube-on, minden cégnek külön – a tervet és a szövegeket az offline modell vagy egy csatlakoztatott AI-szolgáltatás javasolja. A Statisztikákban a közzétett bejegyzéseknél közvetlenül a Facebookról, az Instagramról és a YouTube-ról látja a reakciókat, kedveléseket, megjegyzéseket, megosztásokat és megtekintéseket – minden hálózatot külön, ahogy a hálózat megadja; a LinkedIn jóváhagyása nélkül nem adja ki őket.',
      poznamka: 'A hálózatok összekapcsolásához saját, ingyenes Meta- és LinkedIn-fejlesztői alkalmazásra van szüksége (a LinkedIné céges oldalt igényel a LinkedInen), valamint a Jarvisban beállított Google-ra – az útmutató a Jarvisban található. Facebook: egy Ön által kezelt oldal; Instagram: az oldalhoz kapcsolt professzionális fiók; LinkedIn: egyelőre csak személyes profil, a bejelentkezés 60 napig érvényes; TikTok még nem. A bejegyzés akkor jelenik meg, ha a Jarvis a megadott időpontban fut.' },

    { id: 'appka', kategoria: 'sluzby', nazov: 'Testre szabott alkalmazás a Jarvisban', cena: 490, ikona: 'app',
      kratko: 'Kis alkalmazás pontosan az Ön üzletéhez – nyilvántartás, kalkulátor, űrlap.',
      popis: 'Megprogramozom azt az alkalmazást, amely az Ön üzletéből hiányzik, és hozzáadom a Jarvishoz: nyilvántartás (pl. megrendelések, autók, felülvizsgálatok), árkalkulátor, megrendelési űrlap vagy áttekintés. Az ár kis alkalmazásra érvényes; a nagyobbat előre megbeszéljük.' },
    { id: 'hodina', kategoria: 'sluzby', nazov: 'Egy óra testre szabott munka', cena: 45, ikona: 'clock', mnozstvo: true,
      kratko: 'Módosítás, új funkció, integráció vagy segítség – órákban számlázva.',
      popis: 'Egy óra az én munkámból az Ön Jarvisán: a viselkedés módosítása, új funkció, integráció egy Ön által használt szolgáltatással, vagy segítség bármiben a Jarvis körül.' },
    { id: 'balik-5h', kategoria: 'sluzby', nazov: '5 órás munkacsomag', cena: 199, ikona: 'clock',
      kratko: '5 óra testre szabott munka kedvezőbben, 6 hónapig érvényes.',
      popis: 'Öt óra testre szabott munka, amelyet fokozatosan, 6 hónap alatt vehet igénybe. Az egyedi órákhoz képest 26 € megtakarítás.' },
    { id: 'skolenie', kategoria: 'sluzby', nazov: 'A csapat online betanítása', cena: 89, ikona: 'team',
      kratko: '90 perc a cége munkatársainak, legfeljebb 6 résztvevővel.',
      popis: 'Online betanítás a csapatának: hogyan kérdezze a Jarvist, hogyan dolgozzon a levelezéssel, a feladatokkal és az ügyfelekkel, és mit tegyen, ha valami nem működik. Legfeljebb 6 résztvevő, 90 perc, felvétellel.' },
    { id: 'prenos-pc', kategoria: 'sluzby', nazov: 'A Jarvis áthelyezése új számítógépre', cena: 79, ikona: 'move',
      kratko: 'Új számítógép, ugyanaz a Jarvis – minden adattal és bejelentkezéssel.',
      popis: 'Új számítógépet vásárol? Áthelyezem a Jarvist az összes adattal, előzménnyel és beállítással együtt, csatlakoztatom a fiókokat, és ellenőrzöm, hogy minden úgy működik-e, mint azelőtt.' },
    /* 4. 12. 2026 skrytá (návrh na zárobok, Alex: „Áno, TOP 5“): sľub „do 2 hodín“ sa pri hodine Alexovho času týždenne
       a maturite nedá dodržať – v obchode sa neukazuje, kým ju Alex znova nezapne (kategoria 'sluzby') */
    { id: 'expres', kategoria: 'skryte', nazov: 'Expressz segítség 2 órán belül', cena: 39, ikona: 'bolt',
      kratko: 'Ha ég a ház: munkanapon 2 órán belül jelentkezem.',
      popis: 'Egyszeri segítség, ha a dolog nem várhat: munkanapon 8:00 és 18:00 között 2 órán belül jelentkezem, és a problémát képernyőmegosztással megoldjuk.' },

    { id: 'balik-zivnostnik', kategoria: 'baliky', nazov: 'Jarvis egyéni vállalkozónak', cena: 498, ikona: 'pack', balik: { plan: 'biznis', mesiacov: 12 },
      kratko: 'Telepítés, Business csomag 12 hónapra, testre szabott Kereskedő és betanítás.',
      popis: 'Minden, amire egy egyéni vállalkozónak az első évben szüksége van: telepítés és beállítás, Business csomag 12 hónapra (akár 3 számítógép, Jarvis a telefonon), az Ön üzletére beállított Kereskedő és online betanítás.',
      vBaliku: ['A Jarvis telepítése és beállítása', 'Business csomag 12 hónapra', 'Jarvis a telefonon', 'Testre szabott Kereskedő', 'Online betanítás (90 perc)'] },
    { id: 'balik-firma', kategoria: 'baliky', nazov: 'Jarvis cégnek', cena: 789, ikona: 'pack', balik: { plan: 'pro', mesiacov: 12 },
      kratko: 'Telepítés, Pro csomag 12 hónapra, 2 további számítógép, adatátvitel és a csapat betanítása.',
      popis: 'Jarvis az egész kis cégnek az első évre: telepítés, Pro csomag 12 hónapra (offline AI és havonta egy óra testre szabott munka), Jarvis két további számítógépen, névjegyek és adatok átvitele, valamint a csapat betanítása.',
      vBaliku: ['A Jarvis telepítése és beállítása', 'Pro csomag 12 hónapra', 'Jarvis 2 további számítógépen', 'Saját offline AI-modell', 'Névjegyek és adatok átvitele', 'A csapat online betanítása (90 perc)'] },

    { id: 'predlzenie', kategoria: 'skryte', nazov: 'Licenc meghosszabbítása', ikona: 'plan',
      kratko: 'A Jarvis előfizetése a következő időszakra.', popis: 'Az Ön Jarvis-licencének meghosszabbítása egy újabb időszakra a csomag szerint.' }
  ],

  /* Odvetvové balíky rozšírení (stránka Pre firmy): moduly + nastavenie pre odbor lacnejšie ako samostatne. */
  odvetvia: [
    { id: 'uctovnictvo', nazov: 'Könyvelőiroda', ikona: 'invoice', mesacne: 19, moduly: ['doklady', 'faktury', 'znalosti'], navyse: 'Áfa-, adóelőleg- és járulékhatáridők az Adónaptárban',
      text: 'Az ügyfelek bizonylatai a levelezésből egyenesen táblázatokba, számlák fizetési felszólításokkal és válaszok az Ön munkafolyamatai szerint.' },
    { id: 'remeslo', nazov: 'Iparos és építőipari cég', ikona: 'deal', mesacne: 15, moduly: ['faktury', 'hovory'], navyse: 'Építkezési fotók a telefonról a megrendeléshez',
      text: 'Ajánlat, megrendelés, fotók az építkezésről, munkaidő-kimutatás és számla – minden egy ügyfélnél.' },
    { id: 'eshop', nazov: 'Webáruház', ikona: 'cart', mesacne: 25, moduly: ['eshop', 'faktury', 'recenzie', 'doklady'], navyse: 'A Shoptet- vagy WooCommerce-kapcsolat beállítása az árban',
      text: 'A webáruház rendelései, válaszok az ügyfeleknek az Ön stílusában, értékelések és bizonylatok a könyvelőnek.' },
    { id: 'salon', nazov: 'Szalon és szolgáltatások', ikona: 'plan', mesacne: 15, moduly: ['rezervacie', 'recenzie'], navyse: 'Időpont-emlékeztetők az ügyfeleknek',
      text: 'Az ügyfelek maguk foglalnak, a Jarvis emlékezteti őket az időpontra, és a látogatás után értékelést kér.' },
    { id: 'gastro', nazov: 'Vendéglátás', ikona: 'pack', mesacne: 15, moduly: ['sklad', 'reporty', 'recenzie'], navyse: 'Rendelések a beszállítóknak e-mailben',
      text: 'Alapanyag-raktár figyelmeztetéssel, rendelések a beszállítóknak, heti bevételi áttekintés és a vendégek értékelései.' }
  ],

  /* Hlavné časti Jarvisa (stránka Funkcie a úvod). */
  casti: [
    { id: 'ai', nazov: 'AI-csevegés az összes AI-jával', text: 'ChatGPT, Claude és Gemini az Ön API-kulcsával, egyetlen ablakban, mellettük offline modell. A Jarvis maga választja ki a modellt és a válasz mélységét. Akár 6 feladat egyszerre, különböző csevegésekben.' },
    { id: 'agent', nazov: 'Elvégzi a munkát a számítógépen', text: 'PDF-, Word- és Excel-fájlokat olvas és készít, dokumentumokat fűz össze és tölt ki, a böngészőben az Ön bejelentkezéseivel dolgozik, és kezeli a programok ablakait. Küldés, fizetés, vásárlás vagy törlés előtt mindig rákérdez. Jelszót soha nem ír be.' },
    { id: 'posta', nazov: 'Posta teljes hozzáféréssel', text: 'A Gmail és a céges postafiókok egy helyen. Elég azt mondania: „nézd meg a leveleimet”, és kap egy összefoglalót hivatkozásokkal, egy üzenethez pedig válaszjavaslatot, amelyet két kattintással elküldhet. A lényegtelen és a kézbesíthetetlen leveleket egyetlen gombbal kitakaríthatja.' },
    { id: 'obchodnik', nazov: 'Kereskedő', text: '15 percenként átnézi a céges postafiókokat, az érdeklődőket felveszi az Ügyfelek közé, az Ön stílusában előkészíti a választ, és emlékeztet a válasz nélkül maradt ajánlatra és a ki nem fizetett munkára is. Magától semmi nem megy ki.' },
    { id: 'biznis', nazov: 'Üzlet és ügyfelek', text: 'Bevételek és kiadások havi bontásban, havi cél, mi vár még kifizetésre, a weboldalai és tanúsítványai állapota. Ügyfelek az érdeklődéstől a kifizetésig, árajánlatok PDF-ben, valamint cégadatbázis a nyilvántartásból az IČO (szlovák cégazonosító) alapján.' },
    { id: 'ulohy', nazov: 'Feladatok, naptár és emlékeztetők', text: 'Saját tábla, mint a Trello: határidőkkel, címkékkel és ismétléssel; a feladatot egyetlen mondattal felveheti: „holnap 9-kor felhívni a beszállítót”. Naptár ünnepnapokkal és névnapokkal, ébresztő, időzítő és emlékeztetők.' },
    { id: 'hlas', nazov: 'Hang és megbeszélések jegyzőkönyvei', text: 'Tartson lenyomva egy billentyűt, és diktáljon bármelyik ablakba – az átírás offline, az Ön videokártyáján fut. Vegyen fel egy megbeszélést vagy hívást, és megkapja az átiratot a beszélők megnevezésével, valamint a feladatokat tartalmazó jegyzőkönyvet.' },
    { id: 'automatizacia', nazov: 'Automatizálás', text: 'Ütemezzen be olyan munkát, amelyet a Jarvis magától elvégez: minden reggel levelezési összefoglaló, pénteken a levelezésben érkezett számlák Excelbe gyűjtése, 4 óránként a weboldal ellenőrzése. Ha az Ön jóváhagyására van szükség, értesítést küld, és megvárja.' },
    { id: 'mobil', nazov: 'Jarvis a telefonon', text: 'Csevegés, posta, feladatok és jóváhagyás a telefonon, az Ön számítógépével létesített privát, titkosított kapcsolaton keresztül. A telefonról indított feladat akkor is végigfut a számítógépen, ha lezárja a telefont.' },
    { id: 'okno', nazov: 'Minden egy ablakban', text: 'Böngésző lapokkal és jelszavakkal, fájlok Word-, Excel- és PDF-előnézettel, terminál, WhatsApp, Teams és Discord – nem kell kilépnie a Jarvisból. A Ctrl + K bármit megtalál, az Alt + S képernyőkivágást készít.' },
    { id: 'efaktury', nazov: 'E-számlák, készen a 2027-es évre', text: 'E-számlák ellenőrzése, megjelenítése és kiállítása az EN 16931 európai szabvány és a Peppol BIS 3.0 szerint, teljesen offline. A levélmellékletben érkezett e-számlát egyetlen kattintással ellenőrizheti.' },
    { id: 'sukromie', nazov: 'Adatvédelem és biztonság', text: 'Az adatai az Ön számítógépén vannak, a jelszavakat a Windows titkosítja, és az AI soha nem kapja meg őket. Vírusirtó és VPN egy kattintással; az Inkognitó a GDPR alapján kéri a cégektől az Ön adatainak törlését.' }
  ],

  /* Appky v Jarvisovi zákazníka (podľa Jarvis\public\mini\catalog.json). Nikdy appky, ktoré má len predajca –
     PERSONAL_APPS v Jarvis\src\lib\funkcie.mjs (napr. Generátor licencií); čo sa zámerne nevypisuje, je v README. */
  appky: [
    { kategoria: 'Mindennapi', polozky: [
      ['Jegyzetek', 'Gyors jegyzetek kereséssel, kitűzéssel és AI-s szerkesztéssel'],
      ['Időjárás', 'Jelenlegi, óránkénti és 7 napos előrejelzés az Ön városára'],
      ['Óra', 'Időzítő, stopper, ébresztő, Pomodoro, emlékeztetők, visszaszámlálások és világidő'],
      ['Számológép', 'Számítások előzményekkel, áfa, százalékok, mértékegységek és pénznemek az EKB szerint'],
      ['Fordító', 'Szövegfordítás és -szerkesztés az Ön AI-ja segítségével, 12 nyelven'],
      ['Rádió', 'Szlovák és világrádiók élőben, a kedvencek kéznél'],
      ['Vágólap', 'Amit másolt – újra egy kattintással, kitűzött szövegek'],
      ['Szokások', 'Napi szokások sorozatokkal és egész éves térképpel'],
      ['Naptár', 'A hónap ünnepnapokkal és névnapokkal, események emlékeztetővel'],
      ['Diktafon', 'Hangjegyzetek szöveggé alakítva közvetlenül a számítógépen'],
      ['Pénz', 'Bevételek és kiadások havonta, kategóriák és előfizetések'],
      ['Részvények', 'Részvények, ETF-ek és kriptovaluták – grafikon, a cég pénzügyi adatai, elemzők, hírek, portfólió euróban és árfigyelmeztetések'],
      ['Cikkolvasó', 'Cikk reklámok és felugró ablakok nélkül, AI-összefoglaló és felolvasás'],
      ['Gyakorlat', 'Intervallumedzés – Tabata, HIIT, plank, a Jarvis bemondja a gyakorlatokat'],
      ['Dátumok és határidők', 'A határidő utolsó napja a törvény szerint, munkanapok, ünnepnapok és munkaidőkeret'],
      ['Ki kinek mennyit', 'Közös kiadások kiránduláson vagy nyaralóban – ki kinek mennyit küld, a lehető legkevesebb utalással'],
      ['Széf', 'Jelszavak és jegyzetek kártyás táblán, AES-256 titkosítással, teljesen offline'],
      ['Csomagok', 'Csomagok magától a levelekből – hol vannak, az átvételi kód és a nyomkövetési link (Packeta, SPS, GLS, DPD, posta…)'],
      ['Garanciák', 'Blokkok és garanciajegyek egy helyen – Jarvis emlékeztet a garancia végére és megírja a reklamációt'],
      ['Levelek válogatása', 'Jarvis magától válogatja az összes postafiók leveleit, félreteszi a hírleveleket (az értesítéseket csak a kiválasztott feladóktól), csak a fontosra figyelmeztet, reggel és este rövid áttekintést ad – semmit sem küld el és nem töröl']
    ] },
    { kategoria: 'Munka', polozky: [
      ['Kereskedő', 'Érdeklődők a postafiókokból, előkészített válaszok és emlékeztetők – Önnek csak el kell küldenie'],
      ['Ügyfelek · CRM', 'Megrendelések az érdeklődéstől a kifizetésig, személyek és cégek az utolsó kapcsolatfelvétellel és a következő lépéssel'],
      ['Kapcsolat-adatbázis', 'Cégek és személyek telefonszámokkal – a levelezésből, Excelből és weboldalakról; a nyilvántartásból az IČO (szlovák cégazonosító) alapján az ügyvezetők és a bevétel'],
      ['Árajánlat', 'Ajánlat az ügyfélnek tételekkel és áfával PDF-ben egy kattintással'],
      ['Kintlévőségek', 'Ki mennyivel tartozik Önnek és mióta lejárt – ügyfelenként, CSV-vel Excelhez'],
      ['Szövegek a cégnek', 'Bejegyzések, válaszok az értékelésekre, ajánlatok e-mailben és hirdetések AI-jal'],
      ['Bejegyzésnaptár', 'Bejegyzések LinkedInre, Facebookra, Instagramra és TikTokra naptárban – az AI egyszerre megír egy hónapot, Jarvis emlékeztet az időpontra'],
      ['Prezentációk', 'Témából kész PowerPoint-prezentáció a cég logójával és színeivel – a diákon a lényeg, a beszéd a jegyzetekben'],
      ['Megbeszélés jegyzőkönyve', 'Vegyen fel egy hívást vagy megbeszélést – átirat a beszélők megnevezésével és AI-jegyzőkönyv feladatokkal'],
      ['Munkaidő-kimutatás', 'Stopper projektekhez és ügyfelekhez, órák × díj, kimutatás az ügyfélnek és CSV'],
      ['Ledolgozott órák', 'Műszakok és blokkolás, órák × órabér szombattal, vasárnappal és ünnepnapokkal, stimmel-e a fizetés – kimutatás a főnöknek, CSV és naptár'],
      ['Ügyfélszolgálat', 'Ügyféljegyek számmal, állapottal és vállalt válaszidővel – Ön a Postából válaszol e-mailben, az ügyfél válaszát pedig a Jarvis magától a jegyhez csatolja'],
      ['Emberek', 'Szabadság, betegszabadság és orvosi vizit jóváhagyással, szabadságkeret SK és CZ ünnepnapokkal, csapatnaptár és jelenléti ív kimutatással a könyvelőnek'],
      ['Wiki', 'Céges wiki faszerkezetben – eljárások, útmutatók és megállapodások verziókkal, kedvencekkel, zárolással és lomtárral'],
      ['Szerviz-emlékeztetők', 'Az ügyfelek rendszeres szervize és felülvizsgálatai – a Jarvis időben emlékeztet az időpontra, és e-mailt készít az ügyfélnek a Piszkozatokba'],
      ['Útnyilvántartás', 'Céges autós utak, tankolás és fogyasztás, útiköltség-térítés, műszaki vizsga, matrica és biztosítás időben – export a könyvelőnek'],
      ['Bérkalkulátor', 'Nettó bér, bérköltség, egyéni vállalkozás és bér vagy osztalék a 2026-os szabályok szerint'],
      ['Adónaptár', 'Az áfa, az adóelőlegek, a járulékok és az adóbevallás határidői a cége szerint – munkanapra igazítva, áfabecsléssel és az áfahatár szerinti forgalom figyelésével'],
      ['E-mail-aláírás', 'Szép e-mail-aláírás logóval és elérhetőségekkel – bemásolja a Gmailbe, az Outlookba és a Postába'],
      ['PDF-eszközök', 'Oldalak összefűzése, szétszedése, forgatása és átrendezése, képek PDF-be'],
      ['PDF-tömörítő', '1 MB alatti PDF – csak a képeket kicsinyíti, a szöveg szöveg marad, az eredeti nem változik'],
      ['Szöveg a képről', 'Szöveg képernyőképről vagy képről, offline a Windowsban'],
      ['QR-kódok', 'QR-kód hivatkozáshoz, Wi-Fi-hez, névjegyhez és PAY by square QR-fizetéshez'],
      ['Kapcsolatok és táblázatok', 'CSV és Excel: ismétlődések törlése, e-mail-címek ellenőrzése, szűrés, felosztás'],
      ['Képernyőképek', 'Képernyőkép nyilakkal, keretekkel, szöveggel és az érzékeny dolgok kitakarásával'],
      ['Képernyőfelvétel', 'Képernyő vagy ablak hanggal és mikrofonnal videóba'],
      ['Videó és hang', 'Videó a megadott MB-méret alá, kivágott részlet, hang MP3-ba, GIF'],
      ['Oldalőr', 'Weboldalakat figyel (pályázati felhívások, árak, hirdetések), és jelentkezik, ha valami változik rajtuk'],
      ['Control Center – webhelyek figyelése', 'Minden fut, ami Önnek online van? Minden webhely saját időközzel, incidensek a kiesés hosszával, SSL-tanúsítványok és audit pillanatképekkel'],
      ['Webhely-ellenőrzés', 'A weboldal SEO-ja és technikai állapota néhány másodperc alatt – tanácsokkal, mit érdemes javítani'],
      ['Webhely-áttekintés', 'Az egész webhely oldalról oldalra – hibás hivatkozások, SEO-hibák, sitemap.xml'],
      ['SEO-kód a webhelyhez', 'Cím, leírás, megosztás, cég a Google számára és robots.txt – Google-előnézettel'],
      ['Képek webre', 'Kicsinyítés és átalakítás WebP-be vagy JPEG-be, akár sokat egyszerre'],
      ['Favicon és ikonok', 'A logóból a webhely összes ikonja – favicon.ico, Apple, Android, manifest'],
      ['Színek', 'Árnyalatok, WCAG szerinti kontraszt, pipetta és mentett paletták']
    ] },
    { kategoria: 'Fejlesztés', polozky: [
      ['HTML-tesztelő', 'Illessze be a HTML-kódot, és azonnal látja a weboldalt számítógépen, táblagépen és telefonon, a hibákat pirossal jelölve'],
      ['Szerverek · WinSCP', 'Fájlok a szervereken SFTP-n, FTP-n és SCP-n keresztül – feltöltés, letöltés, szerkesztés'],
      ['Fejlesztő', 'JSON, Base64, URL, hash, UUID, JWT, idő és regex'],
      ['Szöveg', 'Számláló, ékezetek nélkül, slug, nagy- és kisbetűk, sorok'],
      ['Jelszavak', 'Erős jelszavak és könnyen megjegyezhető kifejezések, jelszóerősség'],
      ['Szövegek összehasonlítása', 'Mi került be és mi tűnt el a szöveg két változata között'],
      ['Szimbólumok és emojik', 'Idézőjelek, gondolatjelek, €, ×, nyilak és szó alapján kereshető emojik']
    ] },
    { kategoria: 'Számítógép', polozky: [
      ['Lemez', 'Mi foglalja a helyet a lemezen, mappáról mappára'],
      ['Internetsebesség', 'Ping, letöltés és feltöltés, mérési előzmények'],
      ['Ping és Wi-Fi', 'Ping a routerre és az internetre másodpercenként, Wi-Fi-kiesések, jel és csatorna'],
      ['Hálózat és DNS', 'DNS, e-mail-domain (SPF, DKIM, DMARC), SSL-tanúsítvány, ping, portok'],
      ['A számítógépről', 'Processzor, videokártya, memória, lemezek, akkumulátor és Windows'],
      ['Programok a Jarvisban', 'Git, Node.js és Ollama közvetlenül a Jarvisban, különálló alkalmazások helyett'],
      ['Tömeges átnevezés', 'Sok fájl egyszerre – ékezetek nélkül, számozás, keresés és csere, visszavonás'],
      ['Ismétlődő fájlok', 'Tartalom szerint azonos fájlok – a felesleges másolatok a Lomtárba, egy mindig megmarad'],
      ['Gépnél töltött idő', 'Mennyi időt tölt melyik programban – napokra bontva, egy kattintással a Munkaidő-kimutatásba'],
      ['Rendrakó', 'A Letöltések tartalmát mappákba rendezi – semmit nem töröl, visszavonható']
    ] },
    { kategoria: 'Tanulás', polozky: [
      ['Szókincs', 'Kártyák ismétléssel a megfelelő időben – az AI szövegből készíti őket'],
      ['Tízujjas gépelés', 'A gépelés sebessége és pontossága szlovák szövegeken'],
      ['Lexikon', 'Wikipédia szlovákul közvetlenül a Jarvisban, összefoglaló és felolvasás'],
      ['Kvíz', 'AI-kvíz bármilyen témában – érettségire is, magyarázattal'],
      ['Érettségi tréner', 'Kérdések a hivatalos érettségi tesztekből szlovákból és angolból, ismétlés a megfelelő időben, a rövid válaszokat az AI javítja'],
      ['Függvénygrafikon', 'Függvények, mint az iskolában – grafikon, zérushelyek, metszéspontok és értéktáblázat'],
      ['Földrajz', 'Zászlók és fővárosok – kvíz Európáról és az egész világról'],
      ['EduPage', 'Órarend helyettesítésekkel az EduPage-ből, közvetlenül a Jarvisban'],
      ['Iskolai jegyzetek', 'Tananyag tantárgyanként, mint a Wordben – magától menti a számítógépre internet nélkül is, semmi sem vész el']
    ] },
    { kategoria: 'Játékok', polozky: [
      ['2048', 'Egyesítse a számokat egészen 2048-ig'], ['Sudoku', 'Három nehézségi szint, jegyzetek, ellenőrzés és idő'],
      ['Amőba', 'Öt egy sorban a Jarvis ellen'], ['Memóriajáték', 'Keresse meg a párokat, rekordok méret szerint'],
      ['Kígyó', 'A klasszikus kígyó, egyre gyorsabb'], ['Véletlen', 'Dobókocka, pénzfeldobás, véletlen szám és csapatokba osztás'],
      ['Sakk', 'Sakk a Jarvis ellen három szinten'], ['Aknakereső', 'Aknakeresés, az első kattintás mindig biztonságos'],
      ['Kockák', 'Hulló kockák árnyékkal és a kocka félretételével'], ['Pasziánsz', 'Klondike 1 vagy 3 lap húzásával'],
      ['Négy egy sorban', 'Négy egy sorban a Jarvis ellen vagy kettesben'], ['Slovko', 'Szlovák Wordle, minden nap új szó'],
      ['Arkanoid', 'Ütő, labda és téglák – 6 pálya']
    ] }
  ],

  otazky: [
    ['Kipróbálhatom előbb a Jarvist?', 'Igen. A Jarvist ingyen letölti, és 7 napig a fizetős bővítmények kivételével teljes egészében használja – licenckulcs, kártya és kötelezettség nélkül. Ha csomagot választ, a licenckulcsot ugyanabba a Jarvisba írja be, és folytatja. Ha nem választ csomagot, a Jarvis 7 nap után zárolódik, nem fizet semmit, és az adatai a számítógépén maradnak. Ezután minden fizetős bővítményt egyszer még 7 napig teljes egészében kipróbálhat közvetlenül a Jarvisban.'],
    ['Milyen számítógépen fut a Jarvis?', 'Windows 10 vagy 11 rendszeren (64 bites). Legalább 16 GB RAM-ot ajánlunk. Saját offline AI-modellhez 12 GB memóriás NVIDIA videokártya vagy 32 GB RAM megfelelő – a megrendelés előtt szívesen megnézem a számítógépét.'],
    ['Szükségem van ChatGPT- vagy Claude-előfizetésre?', 'Nem. A Jarvis az Ön saját API-kulcsát használja (Claude, ChatGPT, Gemini és más szolgáltatások), amelyet közvetlenül a szolgáltatónak fizet a használat szerint, az én felárom nélkül. Kulcs nélkül is működik, a számítógépen futó offline modellel. Hogy a Jarvisban használható-e ChatGPT Plus-, Claude Pro- vagy Gemini-előfizetés is, azt a szolgáltató feltételei határozzák meg, ezért ezt nem ígérem.'],
    ['Pontosan mit kapok a telepítésért?', 'A munkájához telepített és beállított Jarvist: csatlakoztatott AI-fiókokat, levelezést, naptárt és WhatsAppot, beállított cégeket, árakat és válaszstílust, a névjegyek importálását, 60 perc betanítást és 14 nap elsőbbségi segítséget. A telepítés igény szerinti, és egyszer kell fizetni – 99 €. A Jarvist ingyen le is töltheti és telepítheti saját maga.'],
    ['Miért kell havonta fizetni?', 'A havi csomag a Jarvis használati licence és a róla való gondoskodás: folyamatos frissítések és új funkciók, javítások, ellenőrzés minden új verzió után, valamint a csomagnak megfelelő támogatás. Éves fizetéssel 12 hónapot fizet 10 hónap áráért.'],
    ['Mi történik, ha nem fizetek tovább?', 'A licenc a kifizetett időszak utolsó napjáig érvényes. Utána 14 napja van a megújításra, mielőtt a Jarvis zárolódik. Az adatai az Ön számítógépén maradnak, és bármikor kiexportálhatja őket.'],
    ['Hol vannak az adataim, és ki látja őket?', 'Minden az Ön számítógépén van. A jelszavakat a Windows titkosítja, és az AI soha nem kapja meg őket. A szöveg, amelyet beír, csak az Ön által választott AI-szolgáltatásnak megy el – offline modell esetén az Ön számítógépén marad. Ha az AI keres valamit az interneten, a keresett szavakat a DuckDuckGo vagy a Bing kereső kapja meg. Én eladóként nem férek hozzá az adataihoz; távsegítségnél is csak a kapcsolat idejére, amelyet Ön maga engedélyez, és bármikor megszakíthat.'],
    ['Hogyan zajlik a telepítés?', 'Saját maga: letölti a telepítőt, elindítja és beírja a nevét – ez néhány percig tart. Ha nálam rendel telepítést, a fizetés után egyeztetünk időpontot. A telepítés általában 2–3 óráig tart képernyőmegosztással, Szenc és Pozsony környékén személyesen is. Ön közben csak bejelentkezik a fiókjaiba – jelszavakat nem én írok be.'],
    ['Láthatom a Jarvist a megrendelés előtt?', 'Igen – töltse le, és próbálja ki 7 napig ingyen. Ha szeretné, írjon nekem, és megbeszélünk egy rövid videohívást is, amelyben élőben megmutatom a Jarvist, és válaszolok a kérdéseire.'],
    ['Működik Macen vagy telefonon is?', 'A Jarvis Windowson fut. Telefonon (iPhone-on és Androidon is) az Ön számítógépével létesített privát kapcsolaton keresztül éri el – a számítógépnek be kell lennie kapcsolva. Macre egyelőre nincs.'],
    ['Csinál a Jarvis bármit az engedélyem nélkül?', 'Az olvasást és a szokásos dolgokat azonnal elvégzi, és jelzi. E-mail elküldése, fizetés, vásárlás, törlés, közzététel vagy bármi jóváhagyása előtt mindig rákérdez. Jelszót soha nem ír be – Ön jelentkezik be maga.'],
    ['Hány számítógépem lehet?', 'A csomagtól függően: Start 1, Business 3 és Pro 5 számítógép. A csapat minden tagjának számítógépe benne van a Csapat bővítmény árában, és nem számít bele a csomagba; a Jarvis a telefonon egyáltalán nem számít. Egy további számítógépre a Jarvist maga telepíti; ha azt szeretné, hogy én csináljam, a telepítés 99 €.'],
    ['Válthatok csomagot?', 'Bármikor. A magasabb csomag a különbözet kifizetésétől érvényes, az alacsonyabb a következő időszaktól.'],
    ['Hogyan lehet fizetni?', 'Átutalással a megrendelés szerinti számlára – a banki alkalmazásban elég beolvasni a SEPA QR-kódot, vagy fizethet az IBAN-nal. A havi csomagot előre kell fizetni egy hónapra, az évit 12 hónapra. A fizetés után e-mailben elküldöm a licenckulcsot. Kártyás fizetés is lesz majd.'],
    ['Elállhatok a szerződéstől?', 'A fogyasztó a távollévők között kötött szerződéstől 14 napon belül indoklás nélkül elállhat. Ha a megrendeléskor kéri, hogy korábban kezdjem meg, csak a már teljesített szolgáltatás arányos részét fizeti meg, a szolgáltatás teljes teljesítése, illetve a digitális tartalom szolgáltatásának megkezdése után pedig az elállási jog megszűnik. A részletek az általános szerződési feltételekben találhatók.'],
    ['Mi van, ha valami elromlik?', 'A Jarvis minden frissítés után maga ellenőrzi magát, és a hibát feljegyzi. Írjon nekem, és a csomagjának megfelelő időn belül jelentkezem.']
  ]
};
