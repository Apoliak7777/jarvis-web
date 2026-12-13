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
    { id: 'start', nazov: 'Start', mesacne: 15, pc: 1, pre: 'Dla jednej osoby, która chce mieć wszystko w jednym oknie.',
      body: ['Wszystkie funkcje i 70+ aplikacji', 'Podstawa każdego rozszerzenia w cenie – np. wezwanie do zapłaty z kodem QR, kopia jednym kliknięciem, weryfikacja firmy, przypomnienia serwisowe', '1 komputer', 'Bieżące aktualizacje i nowe funkcje', 'Wsparcie e-mailem do 2 dni roboczych'] },
    { id: 'biznis', nazov: 'Business', mesacne: 29, pc: 3, odporucany: true, pre: 'Dla jednoosobowej działalności i małej firmy, które żyją z poczty i kontaktów z klientami.',
      body: ['Wszystko z planu Start', 'Do 3 komputerów', 'Jarvis w telefonie – konfiguracja w cenie', 'Wsparcie w ciągu 1 dnia roboczego', 'Zdalna pomoc raz w miesiącu', 'Przegląd i dostrojenie raz na kwartał'] },
    { id: 'pro', nazov: 'Pro', mesacne: 49, pc: 5, pre: 'Dla firmy, która chce dostosować Jarvisa do swojej pracy.',
      body: ['Wszystko z planu Business', 'Do 5 komputerów', 'Własny model AI offline – konfiguracja w cenie', '1 godzina pracy na zamówienie co miesiąc', 'Wsparcie w ciągu 4 godzin w dni robocze, także telefoniczne', 'Nowe funkcje przed innymi użytkownikami'] }
  ],
  porovnanie: [
    ['Wszystkie funkcje i 70+ aplikacji', true, true, true],
    ['Podstawa każdego rozszerzenia (wezwanie do zapłaty z QR, dokumenty dodane ręcznie, 10 dokumentów firmy, kopia, QR do recenzji, weryfikacja firmy, 2 szablony dokumentów, przypomnienia serwisowe)', true, true, true],
    ['Liczba komputerów', '1', '3', '5'],
    ['Aktualizacje i nowe funkcje', true, true, true],
    ['Wsparcie e-mailem', 'do 2 dni rob.', 'do 1 dnia rob.', 'do 4 godzin'],
    ['Wsparcie telefoniczne', false, false, true],
    ['Zdalna pomoc przez udostępnianie ekranu', false, '1× w miesiącu', 'w razie potrzeby'],
    ['Jarvis w telefonie (konfiguracja)', '59 €', 'w cenie', 'w cenie'],
    ['Własny model AI offline (konfiguracja)', '149 €', '149 €', 'w cenie'],
    ['Przegląd i dostrojenie Jarvisa', false, 'raz na kwartał', 'raz w miesiącu'],
    ['Praca na zamówienie', false, false, '1 godzina miesięcznie'],
    ['Nowe funkcje wcześniej (wersje testowe)', false, false, true]
  ],
  instalaciaObsahuje: [
    'Instalacja Jarvisa na Państwa komputerze – zdalnie, a w okolicach Senca i Bratysławy także osobiście',
    'Podłączenie Państwa kluczy API do AI (na przykład Claude, ChatGPT lub Gemini)',
    'Podłączenie poczty (wszystkich Państwa skrzynek), kalendarza i komunikatora WhatsApp',
    'Konfiguracja pod Państwa pracę: menu, firmy, ceny, podpis i styl odpowiedzi',
    'Import kontaktów z jednego źródła (Excel, Outlook lub telefon)',
    '60 minut szkolenia, aż będą Państwo wiedzieć, co gdzie jest',
    '14 dni priorytetowej pomocy po instalacji',
    'Licencja na pierwszy komputer'
  ],

  /* Obchod. kategoria: plany | doplnky | sluzby | baliky. cena = jednorazovo; plán má cenu z plany[]. */
  kategorie: [
    { id: 'plany', nazov: 'Instalacja i plany' },
    { id: 'doplnky', nazov: 'Dodatki' },
    { id: 'rozsirenia', nazov: 'Rozszerzenia dla firm' },
    { id: 'sluzby', nazov: 'Usługi' },
    { id: 'baliky', nazov: 'Pakiety' }
  ],
  produkty: [
    { id: 'instalacia', kategoria: 'plany', nazov: 'Instalacja i konfiguracja Jarvisa', cena: 99, ikona: 'install',
      kratko: 'Jarvis zainstalowany i skonfigurowany do Państwa pracy. Na życzenie – pobrać i zainstalować go mogą Państwo także sami.',
      popis: 'Zainstaluję i skonfiguruję Państwu Jarvisa tak, aby od pierwszego dnia służył do prawdziwej pracy, a nie do testów. Podłączymy Państwa konta AI, pocztę i kalendarz, ustawimy firmy, ceny i styl odpowiedzi, a w godzinę pokażę Państwu wszystko, co najważniejsze.',
      obsahuje: 'instalacia', poznamka: 'Płatność jednorazowa. Do instalacji wybierają Państwo plan miesięczny lub roczny.' },
    { id: 'plan-start', kategoria: 'plany', plan: 'start', nazov: 'Plan Start', ikona: 'plan',
      kratko: '1 komputer, wszystkie funkcje, aktualizacje i wsparcie e-mailem.',
      popis: 'Cały Jarvis ze wszystkimi funkcjami dla jednej osoby na jednym komputerze. Aktualizacje i nowe funkcje przychodzą same, na pytania odpowiadam e-mailem w ciągu 2 dni roboczych.' },
    { id: 'plan-biznis', kategoria: 'plany', plan: 'biznis', nazov: 'Plan Business', ikona: 'plan',
      kratko: 'Do 3 komputerów, Jarvis w telefonie i szybsze wsparcie.',
      popis: 'Dla jednoosobowej działalności lub małej firmy: Jarvis nawet na trzech komputerach, w telefonie (konfiguracja w cenie), wsparcie w ciągu jednego dnia roboczego, raz w miesiącu zdalna pomoc i raz na kwartał kontrola, czy wszystko działa tak, jak powinno.' },
    { id: 'plan-pro', kategoria: 'plany', plan: 'pro', nazov: 'Plan Pro', ikona: 'plan',
      kratko: 'Do 5 komputerów, AI offline, godzina pracy na zamówienie miesięcznie.',
      popis: 'Jarvis dopasowany do Państwa firmy: nawet pięć komputerów, własny model AI offline skonfigurowany w cenie, co miesiąc godzina pracy na zamówienie (nowa funkcja, automatyzacja, integracja) oraz wsparcie w ciągu 4 godzin w dni robocze, także telefonicznie.' },

    { id: 'dalsi-pc', kategoria: 'doplnky', nazov: 'Jarvis na kolejny komputer', cena: 99, ikona: 'pc', mnozstvo: true,
      kratko: 'Instalacja i konfiguracja na kolejnym komputerze w ramach Państwa planu.',
      popis: 'Zainstaluję Jarvisa na kolejnym komputerze w Państwa firmie i podłączę do niego konta danej osoby. Liczba komputerów wynika z planu (Start 1, Business 3, Pro 5); gdy potrzebują Państwo więcej, wystarczy wyższy plan. Komputer każdej osoby w zespole jest w cenie rozszerzenia Zespół i nie wlicza się do planu.' },
    { id: 'mobil', kategoria: 'doplnky', nazov: 'Jarvis w telefonie', cena: 59, ikona: 'phone', vCene: ['biznis', 'pro'],
      kratko: 'Cały Jarvis w telefonie – przez prywatne, szyfrowane połączenie z Państwa komputerem.',
      popis: 'Jarvis na telefonach iPhone i Android: czat, poczta, zadania, przegląd dnia, zatwierdzanie tak/nie i powiadomienia. Połączenie przebiega przez prywatną, szyfrowaną sieć między Państwa telefonem a komputerem – z internetu nikt go nie widzi. Zadanie zlecone z telefonu wykonuje się na komputerze do końca, nawet gdy zablokują Państwo telefon.',
      poznamka: 'W planach Business i Pro konfiguracja jest w cenie. Komputer musi być włączony.' },
    { id: 'offline-ai', kategoria: 'doplnky', nazov: 'Własny model AI offline', cena: 149, ikona: 'chip', vCene: ['pro'],
      kratko: 'AI, która działa wyłącznie na Państwa komputerze. To, co Państwo do niej napiszą, na nim zostaje.',
      popis: 'Zainstaluję i dostroję model językowy, który działa bezpośrednio na Państwa karcie graficznej. Jarvis użyje go do spraw wrażliwych (poczta, umowy, liczby firmy) oraz jako zapasowego, gdy nie ma internetu lub subskrypcji. Do internetu trafiają tylko słowa, których szuka w sieci. Przed zamówieniem sprawdzę, czy Państwa komputer sobie z tym poradzi.',
      poznamka: 'Zalecana karta graficzna NVIDIA z 12 GB pamięci lub 32 GB RAM. W planie Pro w cenie.' },
    { id: 'obchodnik', kategoria: 'doplnky', nazov: 'Handlowiec na zamówienie', cena: 149, ikona: 'deal',
      kratko: 'Potencjalni klienci ze skrzynek, odpowiedzi w Państwa stylu i przypomnienia o płatnościach.',
      popis: 'Skonfiguruję Handlowca pod Państwa biznes: co Państwo sprzedają, jakie są ceny, jak Państwo odpowiadają i jaki jest kolejny krok. Jarvis następnie co 15 minut przegląda firmowe skrzynki, wpisuje potencjalnych klientów do modułu Klienci, przygotowuje odpowiedź do zatwierdzenia i przypomina o ofertach bez odpowiedzi oraz o niezapłaconej pracy.' },
    { id: 'prenos-dat', kategoria: 'doplnky', nazov: 'Przeniesienie kontaktów i danych', cena: 79, ikona: 'import',
      kratko: 'Kontakty i klienci z kilku źródeł – Excel, stary CRM, Outlook, telefon.',
      popis: 'Przeniosę Państwa kontakty, klientów i notatki z kilku źródeł do Jarvisa, scalę duplikaty, sprawdzę adresy e-mail, a do firm uzupełnię dane z rejestru według numeru identyfikacyjnego (IČO).' },
    { id: 'hlas', kategoria: 'doplnky', nazov: 'Głos i dyktowanie na zamówienie', cena: 49, ikona: 'mic',
      kratko: 'Mikrofon, własny słownik imion i wyrażeń, skróty klawiszowe.',
      popis: 'Skonfiguruję dyktowanie tak, aby rozumiało Państwa pracę: słownik imion klientów, produktów i terminów branżowych, klawisze do dyktowania w dowolnym oknie oraz tłumaczenie na angielski. Transkrypcja działa offline na Państwa komputerze.' },
    { id: 'automatizacia', kategoria: 'doplnky', nazov: 'Automatyzacja na zamówienie', cena: 149, ikona: 'auto', mnozstvo: true,
      kratko: 'Jedna powtarzalna czynność, którą Jarvis wykona sam – np. faktury z poczty do arkusza Excel.',
      popis: 'Wybierzemy jedną rzecz, którą robią Państwo ciągle od nowa, a Jarvis będzie ją wykonywał sam w ustawionym czasie: faktury z poczty do arkusza, poranny przegląd poczty i zadań, kontrolę strony i sklepu internetowego, cotygodniowe zestawienie przychodów. Przed wysłaniem lub płatnością zawsze pyta o zgodę.' },
    { id: 'odoo', kategoria: 'doplnky', nazov: 'Integracja z Odoo', cena: 290, ikona: 'link',
      kratko: 'Jarvis czyta i zapisuje dane w Państwa Odoo – zlecenia, kontakty, faktury.',
      popis: 'Połączę Jarvisa z Państwa Odoo przez API: wyszuka zlecenie lub fakturę, zapisze nowy kontakt albo zadanie i przygotuje zestawienie. Podstawowa integracja obejmuje do 5 rodzajów rekordów; większy zakres uzgodnimy z góry.' },
    { id: 'prepojenie', kategoria: 'doplnky', nazov: 'Integracja z Państwa systemem', cena: 190, ikona: 'link',
      kratko: 'Pohoda, Money S3, SuperFaktúra, PrestaShop, Shopify, Google Workspace lub Microsoft 365.',
      popis: 'Połączę Jarvisa z systemem, którego firma już używa – program księgowy (Pohoda, Money S3), fakturowanie (SuperFaktúra), sklep internetowy (PrestaShop, Shopify – dla WooCommerce i Shoptetu jest rozszerzenie Połączenie ze sklepem internetowym) albo Google Workspace lub Microsoft 365. Jarvis z niego czyta i do niego zapisuje. Cena obejmuje podstawowe połączenie jednego systemu; większy zakres uzgodnimy z góry.' },
    { id: 'postupy', kategoria: 'doplnky', nazov: 'Procedury firmowe', cena: 149, ikona: 'auto',
      kratko: '5 procedur typu „gdy przyjdzie reklamacja, zrób to” – Jarvis zastosuje je krok po kroku.',
      popis: 'Wspólnie spiszemy pięć rzeczy, które w Państwa firmie robi się zawsze tak samo (reklamacja, nowy klient, zamówienie materiałów, oferta, zamknięcie miesiąca), a ja skonfiguruję je jako procedury w Jarvisie. Gdy powiedzą Państwo „przyszła reklamacja”, Jarvis postępuje dokładnie tak, jak Państwo.' },
    { id: 'vzhlad', kategoria: 'doplnky', nazov: 'Wygląd firmowy', cena: 99, ikona: 'palette',
      kratko: 'Logo, kolory i nazwa Państwa firmy w Jarvisie.',
      popis: 'Jarvis w kolorach Państwa firmy, z Państwa logo i nazwą („Jarvis · Kawiarnia Sowa”), powitaniem dla pracowników i firmowym podpisem w odpowiedziach.' },

    /* Rozšírenia pre firmy: mesačne ku plánu, platia spolu s licenciou (v kľúči pole m). pripravujeme = zatiaľ sa nedá kúpiť.
       zaklad = čo z rozšírenia má každý plán zadarmo (Jarvis 3.117: ľahká verzia v každom Jarvisovi, rozšírenie pridá zvyšok). */
    { id: 'modul-reporty', modul: 'reporty', kategoria: 'rozsirenia', nazov: 'Przegląd dla właściciela', mesacne: 5, ikona: 'chart', snimka: 'modul_prehlad',
      zaklad: 'karta Ten tydzień w Biznesie z przychodami, niezapłaconymi fakturami i nowymi zainteresowanymi oraz przy każdym zleceniu przychody i przepracowane godziny.',
      kratko: 'W każdy poniedziałek zestawienie firmy i rentowność każdego zlecenia – ile zarobiło po kosztach.',
      popis: 'W każdy poniedziałek rano otrzymują Państwo zestawienie firmy: przychody i wydatki w porównaniu z poprzednim tygodniem i miesiącem, nowych potencjalnych klientów, oferty w toku, to, co czeka na zapłatę, oraz zadania po terminie. Na koniec miesiąca – zamknięcie miesiąca w PDF, które można przesłać wspólnikowi lub księgowej. Do tego Kiedy skończą się pieniądze: stan konta za 30, 60 i 90 dni według terminów płatności faktur, dokumentów, stałych płatności i umów oraz ostrzeżenie, gdyby miał spaść poniżej zera. Rentowność zleceń: przy każdym zleceniu przychody z faktur, przepracowane godziny z Raportu pracy, materiał z magazynu oraz dokumenty i koszty, które Państwo do niego przypiszą – zysk, marża i zarobek na godzinę, aby było widać, które zlecenia się opłacają.' },
    { id: 'modul-hovory', modul: 'hovory', kategoria: 'rozsirenia', nazov: 'Rozmowy i spotkania do CRM', mesacne: 9, ikona: 'phonecall', snimka: 'modul_hovory_navrh',
      zaklad: 'Notatka ze spotkania – nagranie, transkrypcja i podsumowanie.',
      kratko: 'Nagrana rozmowa lub narada → transkrypcja, podsumowanie i zadania od razu przy kliencie.',
      popis: 'Wystarczy nagrać rozmowę z klientem lub naradę, a Jarvis przygotuje z niej transkrypcję z podziałem na mówców, krótkie podsumowanie i zadania. Wszystko zapisze przy właściwym kliencie, a zadania umieści na tablicy. Transkrypcja działa offline na Państwa komputerze.' },
    { id: 'modul-faktury', modul: 'faktury', kategoria: 'rozsirenia', nazov: 'Faktury i upomnienia', mesacne: 9, ikona: 'invoice', snimka: 'modul_faktury',
      zaklad: 'wezwanie do zapłaty z kodem QR PAY by square i tekstem dla klienta.',
      kratko: 'Faktura z kodem QR i płatnością kartą, e-faktury przez Peppol, oferta z przyciskiem Akceptuj i płatności dopasowywane same.',
      popis: 'Fakturę z kodem QR do zapłaty wystawia się bezpośrednio z karty klienta – z numeracją, PDF i od razu jako e-fakturę Peppol na obowiązkową e-fakturację od 2027 roku. Wysyła się ją e-mailem jednym kliknięciem, zapisuje się w Biznesie, a Jarvis pilnuje terminu płatności: 3 i 14 dni po nim przygotuje upomnienie, które wystarczy sprawdzić i wysłać. E-faktury przez Peppol: z kontem u cyfrowego listonosza (punkt dostępowy Peppol w słowackim standardzie SAPI-SK) Jarvis wysyła fakturę bezpośrednio do systemu odbiorcy, a e-faktury od dostawców sam przejmuje do Dokumentów. Płatność kartą: z Państwa kontem Stripe każda faktura otrzymuje w e-mailu także link do zapłaty kartą, a po zapłacie sama oznacza się jako opłacona. Płatności z banku: wyciąg z bankowości internetowej (XML lub CSV, w Fio banka także automatycznie) zostanie sparowany z fakturami i dokumentami po symbolu zmiennym i kwocie – a powiadomienia e-mailowe banku o otrzymanej płatności Jarvis paruje sam co pół godziny (tylko zweryfikowane wiadomości od banku). Oferta z przyciskiem Akceptuj: ofertę wysyła się jako link, klient akceptuje ją jednym kliknięciem, a w Klientach powstaje zlecenie, na życzenie także z fakturą zaliczkową. Faktury cykliczne (hosting, umowa serwisowa, najem) wystawiają się same co miesiąc, kwartał lub rok, zapłaconą fakturę zaliczkową rozlicza się jednym kliknięciem, a do faktury wystawia korektę. Za każdy miesiąc przygotuje eksport dla księgowej do POHODY lub Money S3. Działa dla płatników VAT i niepłatników.' },
    { id: 'modul-doklady', modul: 'doklady', kategoria: 'rozsirenia', nazov: 'Dokumenty z poczty', mesacne: 9, ikona: 'mail', snimka: 'modul_doklady',
      zaklad: 'dokument dodany ręcznie (PDF lub zdjęcie) – Jarvis odczyta dostawcę, kwotę i termin płatności i zapisze go w Biznesie.',
      kratko: 'Faktury i paragony z poczty oraz z telefonu – do arkusza dla księgowej.',
      popis: 'Raz dziennie Jarvis znajduje w poczcie przychodzące faktury i e-faktury, odczyta też sfotografowany paragon i wypisze dostawcę, kwotę, VAT, termin płatności, IBAN i symbol zmienny. Dane wystarczy sprawdzić i jednym kliknięciem zapisać jako wydatek; to, co trzeba zapłacić, opłaca się kodem QR w telefonie. Na koniec miesiąca przygotuje paczkę dla księgowej – tabelę do Excela i wszystkie dokumenty w jednym pliku ZIP albo plik do importu do POHODY lub Money S3. Dokumenty do zapłaty opłaca się naraz zbiorczym przelewem SEPA, który wystarczy wgrać do bankowości internetowej.' },
    { id: 'modul-znalosti', modul: 'znalosti', kategoria: 'rozsirenia', nazov: 'Wiedza firmowa', mesacne: 9, ikona: 'book',
      zaklad: 'do 10 dokumentów i pytania o nie w aplikacji Wiedza firmowa.',
      kratko: 'Jarvis uczy się Państwa cenników, procedur i umów i odpowiada na ich podstawie.',
      popis: 'Przekazują Państwo Jarvisowi dokumenty firmowe – cenniki, procedury, umowy, odpowiedzi na częste pytania – a on odpowiada na ich podstawie, wraz z odnośnikiem do źródła. Nowa osoba w firmie pyta Jarvisa zamiast Państwa, a odpowiedzi są zawsze zgodne z obowiązującym cennikiem.' },
    { id: 'modul-sukromie', modul: 'sukromie', kategoria: 'rozsirenia', nazov: 'Tryb prywatny', mesacne: 9, ikona: 'lock',
      zaklad: 'kopia wszystkich danych Jarvisa jednym kliknięciem do folderu, na USB lub NAS.',
      kratko: 'Poczta i klienci wyłącznie przez AI offline, dziennik i kopie zapasowe na dysku firmowym.',
      popis: 'Dla firm z wrażliwymi danymi: poczta, klienci i umowy trafiają wyłącznie do modelu AI na Państwa komputerze, nigdy do chmury. Gdy ta AI chce czegoś poszukać w internecie, najpierw pyta i pokazuje dokładne słowa, które by wyszły. Dziennik pokazuje, kto co robił, a dane są codziennie zapisywane w szyfrowanej kopii zapasowej na dysku firmowym lub NAS. Wymaga modelu AI offline.' },
    { id: 'modul-recenzie', modul: 'recenzie', kategoria: 'rozsirenia', nazov: 'Recenzje i reputacja', mesacne: 5, ikona: 'star',
      zaklad: 'link i kod QR do recenzji w Google, recenzje dodane ręcznie, propozycja odpowiedzi na nie i prośba o recenzję e-mailem.',
      kratko: 'Monitorowanie recenzji Google i odpowiedzi w Państwa stylu, karty NFC do zbierania nowych recenzji.',
      popis: 'Jarvis śledzi nowe recenzje firmy w Google, odezwie się przy złej i przygotuje odpowiedź w stylu firmy. Kilka dni po zapłaceniu faktury przygotuje klientowi prośbę o recenzję w wersjach roboczych – każdemu najwyżej raz w roku. Do tego karty NFC ťukni na ladę – klient przykłada telefon i od razu pisze recenzję.' },
    /* Jarvis 3.118: druhá várka – Preverenie firmy, Dokumenty zo šablón, Hromadné maily, Tendre a dotácie; Sklad hotový */
    { id: 'modul-preverenie', modul: 'preverenie', kategoria: 'rozsirenia', nazov: 'Weryfikacja firmy', mesacne: 5, ikona: 'shield',
      zaklad: 'pełna weryfikacja jednej firmy po numerze lub nazwie – 21 źródeł od rejestru handlowego po listy sankcyjne, sygnalizator i wynik z powodami.',
      kratko: 'Cotygodniowe pilnowanie klientów i dostawców, cała lista numerów firm naraz i firmy jednej osoby z sygnalizatorem.',
      popis: 'Przed transakcją podaje się numer lub nazwę firmy, a Jarvis przechodzi przez 21 źródeł – od rejestru handlowego i sprawozdań finansowych, przez dłużników urzędu skarbowego, ubezpieczalni społecznej oraz ubezpieczalni zdrowotnych Dôvera i Union, po upadłości, zastawy i listy sankcyjne. Zwraca też uwagę na płatników VAT z powodem do wykreślenia z rejestru, za których VAT odpowiadaliby Państwo, a rezultat podsumowuje sygnalizatorem i wynikiem od 0 do 100 z powodami. Z rozszerzeniem co tydzień sam ponownie sprawdza wszystkich klientów i dostawców i daje znać, gdy któryś pojawi się wśród dłużników lub w upadłości. Ponadto sprawdza całą listę numerów firm naraz, do 200 firm: przy każdej sygnalizator, wynik i powody, a rezultat jako tabela do Excela. Jednym kliknięciem sprawdza też firmy, w których dana osoba działa według rejestru handlowego, do 25 naraz.' },
    { id: 'modul-sablony', modul: 'sablony', kategoria: 'rozsirenia', nazov: 'Dokumenty z szablonów', mesacne: 5, ikona: 'invoice',
      zaklad: 'dwa własne szablony Word wypełnione z Klientów i rejestru firm – Word i PDF.',
      kratko: 'Umowy, protokoły i zamówienia z Państwa szablonów Word jednym kliknięciem.',
      popis: 'W dokumencie Word wpisuje się pola takie jak {{firma}}, {{ico}} lub {{adresa}}, a Jarvis wypełnia go z karty klienta, rejestru firm i danych firmy – gotowy Word i PDF. Rozszerzenie dodaje dowolną liczbę szablonów i jeden dokument dla kilku klientów naraz.' },
    { id: 'modul-hromadne', modul: 'hromadne', kategoria: 'rozsirenia', nazov: 'Masowe e-maile do klientów', mesacne: 9, ikona: 'mail',
      kratko: 'Jeden e-mail do wybranych klientów z ich imieniem – do wersji roboczych albo powoli ze skrzynki.',
      popis: 'Pisze się jeden e-mail (także z pomocą AI), a Jarvis przygotowuje go dla każdego wybranego klienta z jego imieniem i firmą – do wersji roboczych do sprawdzenia albo powoli rozsyła go z Państwa skrzynki, żeby nikt nie oznaczył jej jako spam. Pod każdym e-mailem dodaje wypisanie i sam obsługuje odpowiedź „wypisz”.' },
    { id: 'modul-tendre', modul: 'tendre', kategoria: 'rozsirenia', nazov: 'Przetargi i dotacje', mesacne: 9, ikona: 'deal',
      kratko: 'Każdego ranka nowe zamówienia publiczne i nabory dotacji dopasowane do tego, czym się Państwo zajmują.',
      popis: 'Wpisuje się, czym zajmuje się firma, a Jarvis każdego ranka przegląda nowe zamówienia słowackich zamawiających w dzienniku UE (TED) i nowe nabory dotacji (Eurofondy, MIRRI, SBA). To, co pasuje, pokazuje z terminem i wartością i daje znać.' },
    { id: 'modul-sklad', modul: 'sklad', kategoria: 'rozsirenia', nazov: 'Magazyn i zamówienia', mesacne: 9, ikona: 'pack',
      kratko: 'Prosty magazyn, powiadomienie o minimalnych zapasach i zamówienie jednym kliknięciem.',
      popis: 'Prosty magazyn bez skomplikowanego systemu: towary i materiały, przyjęcia, wydania i inwentaryzacja z historią, minimalne zapasy oraz powiadomienie, gdy coś się kończy. Zamówienie dla dostawcy Jarvis przygotowuje jako e-mail, który wystarczy wysłać, a po dostawie jednym kliknięciem przyjmuje towar na magazyn. Listę z Excela wgrywa się naraz.' },
    /* Jarvis 3.119: GDPR pre firmu a Prepojenie s e-shopom */
    { id: 'modul-gdpr', modul: 'gdpr', kategoria: 'rozsirenia', nazov: 'RODO dla firmy', mesacne: 5, ikona: 'lock',
      zaklad: 'informacje dla klientów o przetwarzaniu danych osobowych i zgoda na przetwarzanie – wypełnione danymi firmy w PDF.',
      kratko: 'Rejestr przetwarzania, wnioski osób z pilnowanym terminem, zgody i naruszenia.',
      popis: 'Wszystko, czego mała firma potrzebuje do RODO, w jednym miejscu: rejestr przetwarzania danych osobowych według wzorów (klienci, pracownicy, newsletter, kamery), wnioski osób o ich dane z pilnowanym miesięcznym terminem i odpowiedzią w wersjach roboczych, rejestr zgód, naruszenia ochrony danych z 72 godzinami na zgłoszenie i dokumenty z danymi firmy – informacje dla klientów, zgoda, umowa powierzenia i pouczenie pracownika.' },
    { id: 'modul-eshop', modul: 'eshop', kategoria: 'rozsirenia', nazov: 'Połączenie ze sklepem internetowym', mesacne: 9, ikona: 'cart',
      kratko: 'Zamówienia z WooCommerce lub Shoptetu same trafiają do klientów, faktur i magazynu.',
      popis: 'Co 30 minut Jarvis zagląda do sklepu na WooCommerce lub Shoptecie i sam przetwarza nowe zamówienia: klienta zapisze w Klientach, wystawi fakturę (jeśli nie wystawia jej już sklep), towar odpisze z magazynu według kodu, a sprzedaż zapisze w Biznesie. Wystarczy klucz tylko do odczytu – Jarvis niczego nie zapisuje w sklepie.' },
    /* Jarvis 3.120: Tím a Rezervácie online hotové (Jarvis Brána na stiahnut.apoliak.sk), nové Zmluvy a poistky a AI asistent na web */
    { id: 'modul-tim', modul: 'tim', kategoria: 'rozsirenia', nazov: 'Zespół', mesacne: 5, zaCloveka: true, mnozstvo: true, ikona: 'team',
      kratko: 'Wspólni klienci, zadania i notatki dla wszystkich w firmie.',
      popis: 'Klienci, zadania i notatki wspólne dla całej firmy: kto odpowiada za które zlecenie, co jest gotowe, a co po terminie. Współpracowników zapraszają Państwo zaproszeniem, każdy ma swoją rolę i widzi tylko to, na co Państwo pozwolą, a zmiana na jednym komputerze w ciągu pół minuty pojawia się na pozostałych; gdy dwie osoby zmienią to samo, obowiązuje nowsza zmiana. Udostępnia się tylko to, co jest dla zespołu – Klienci, tablica Zespół w Zadaniach i notatki oznaczone dla zespołu; prywatne notatki pozostają Państwa. Dane przechodzą przez serwer Jarvisa zaszyfrowane kluczami, które ma tylko Państwa zespół – serwer nie potrafi ich odczytać, a kto odejdzie z zespołu, nowych zmian już nie zobaczy. Płaci się za każdą osobę w zespole. Komputer każdej osoby w zespole jest w cenie rozszerzenia Zespół i nie wlicza się do liczby komputerów Państwa planu.' },
    { id: 'modul-rezervacie', modul: 'rezervacie', kategoria: 'rozsirenia', nazov: 'Rezerwacje online', mesacne: 15, ikona: 'plan',
      kratko: 'System rezerwacji dla Państwa klientów – terminy w kalendarzu Jarvisa, lista oczekujących, statystyki.',
      popis: 'Państwa klienci sami rezerwują termin na Państwa stronie rezerwacji (salon, serwis, poradnia, kursy) – wybierają usługę, osobę lub salę, dzień i godzinę z wolnych terminów Państwa Kalendarza. Termin sam zapisuje się w Kalendarzu Jarvisa, a klient w Klientach, klient otrzymuje potwierdzenie e-mailem z Państwa skrzynki i przypomnienie przed terminem; przenieść lub odwołać go może sam linkiem z potwierdzenia. Gdy wszystko jest zajęte, zapisuje się na listę oczekujących i dostaje e-mail, gdy termin się zwolni. Przy usłudze ustawiają Państwo przerwę przed nią i po niej, w Jarvisie widzą Państwo dzień według osób, kto przyszedł, a kto nie, historię każdego klienta i statystyki przychodów. Po wizycie Jarvis prosi klienta o opinię w Google. Strona jest w 10 językach, w kolorze Państwa firmy i działa także wtedy, gdy Państwa komputer jest wyłączony. Link do niej można umieścić na stronie, w profilu Google lub na Instagramie.' },
    { id: 'modul-zmluvy', modul: 'zmluvy', kategoria: 'rozsirenia', nazov: 'Umowy i polisy', mesacne: 5, ikona: 'contract',
      zaklad: '5 umów i polis z terminem wypowiedzenia i przypomnieniem.',
      kratko: 'Najem, polisy, energia i leasing z terminami wypowiedzenia – Jarvis odezwie się na czas.',
      popis: 'Wszystkie umowy firmy w jednym miejscu – najem, polisy, energia, leasing, telefony i usługi. Jarvis wie, do kiedy obowiązują, kiedy same się przedłużą i do kiedy trzeba wysłać wypowiedzenie, i odzywa się z wyprzedzeniem, tydzień i dzień wcześniej. Wypowiedzenie przygotuje jako pismo w PDF, z umowy w PDF sam odczyta stronę umowy, kwotę i terminy, a stałe płatności doliczy do zestawienia Kiedy skończą się pieniądze. Rozszerzenie dodaje nieograniczoną liczbę umów, odczytywanie umów przez AI i wypowiedzenie w PDF.' },
    { id: 'modul-asistent', modul: 'asistent', kategoria: 'rozsirenia', nazov: 'Asystent AI na stronę', mesacne: 15, ikona: 'chat',
      zaklad: 'okienko na Państwa stronie z formularzem kontaktowym – zapytania trafiają od razu do Klientów.',
      kratko: 'Okienko na Państwa stronie, które odpowiada klientom na podstawie Państwa cenników i materiałów.',
      popis: 'Na swoją stronę wklejają Państwo jedną linijkę kodu (WordPress, Wix, Shoptet lub własna strona), a w prawym dolnym rogu pojawia się okienko w kolorze Państwa firmy. Odwiedzającym odpowiada Państwa Jarvis – wyłącznie na podstawie tego, na co mu Państwo pozwolą: usług, cen, godzin otwarcia i wybranych dokumentów z Wiedzy firmowej. Gdy nie wie, co odpowiedzieć, lub komputer jest wyłączony, proponuje formularz kontaktowy, a zapytanie trafia od razu do Klientów. Odpowiedzi idą przez Państwa własny klucz API lub model offline, a każde pytanie i odpowiedź widzą Państwo w Jarvisie.' },

    /* Jarvis 3.151 (Alex 13. 11. 2026: „tie letenky to bude za nejaký príplatok … dobre naceň“): 50 € ročne ako Going Premium;
       3.179.84: ceny všetkých aeroliniek z Aviasales Data API cez Bránu – Ryanair, Wizz Air, Google a Invia automatické sťahovanie
       v predávanom Jarvisovi zakazujú; ubytovanie a zájazdy sú odkazy, počasie z NASA POWER */
    { id: 'modul-letenky', modul: 'letenky', kategoria: 'rozsirenia', nazov: 'Bilety lotnicze + wypoczynek', mesacne: 5, ikona: 'plane',
      zaklad: 'najtańsze bilety w obie strony wszystkich linii lotniczych z jednego lotniska – dziesięć najtańszych kierunków.',
      kratko: 'Tanie bilety wszystkich linii lotniczych z czterech lotnisk naraz, kolejne terminy, pogoda i strażnik cen.',
      popis: 'Podają Państwo okres, ile nocy chcą Państwo zostać i najwyższą cenę – Jarvis przejrzy ceny wszystkich linii lotniczych z Bratysławy, Wiednia, Koszyc i Budapesztu i pokaże najtańsze bilety w obie strony z godzinami wylotu oraz inne linie lotnicze na tej samej trasie. Ceny pochodzą z wyszukiwań na Aviasales z ostatnich dwóch dni, dlatego mogą się zmienić – dokładną cenę i zakup pokaże Państwu Aviasales. Przy każdym kierunku kolejne terminy, pogoda w danym miesiącu, zdjęcie miejsca i link do zakwaterowania dokładnie na dni lotu; wycieczki z lotem, hotelem i wyżywieniem Jarvis otworzy Państwu na Invia.sk. Strażnik cen sprawdza Państwa wyszukiwanie co 3 godziny i odezwie się powiadomieniem, gdy pojawi się tańszy lot. W podstawie w każdym Jarvisie: jedno lotnisko i dziesięć najtańszych kierunków.' },

    /* Jarvis 3.179.83 (Alex 11.–12. 12. 2026: „… a že by ten offline model vedel spravovať socialne siete daným firmám“, „nech to
       zarába“): Klipy na siete a zverejňovanie na siete každej firmy – 15 € ako Rezervácie online; AI strih ostáva v každom Jarvise */
    { id: 'modul-siete', modul: 'siete', kategoria: 'rozsirenia', nazov: 'Media społecznościowe', mesacne: 15, ikona: 'chart',
      zaklad: 'Montaż wideo według tekstu – usunięte zdanie znika z wideo, bez „yyy” i ciszy, napisy słowo po słowie w kolorach firmy i format dla każdej sieci',
      kratko: 'Facebook, Instagram, LinkedIn i YouTube każdej firmy osobno – zatwierdzone posty Jarvis sam opublikuje o zaplanowanej porze',
      popis: 'Z długiego wideo krótkie klipy z napisami i posty, które Jarvis sam opublikuje na Facebooku, Instagramie, LinkedInie i YouTube każdej firmie osobno – plan i teksty zaproponuje model offline lub podłączona usługa AI. W Statystykach widzą Państwo przy opublikowanych postach reakcje, polubienia, komentarze, udostępnienia i wyświetlenia prosto z Facebooka, Instagrama i YouTube – każdy serwis osobno, tak jak je podaje; LinkedIn nie udostępnia ich bez swojej zgody.',
      poznamka: 'Do połączenia sieci potrzebują Państwo własnych bezpłatnych aplikacji deweloperskich Meta i LinkedIn (aplikacja LinkedIn wymaga strony firmowej na LinkedInie) oraz Google skonfigurowanego w Jarvisie – instrukcja jest w Jarvisie. Facebook: strona, którą Państwo zarządzają; Instagram: konto profesjonalne połączone ze stroną; LinkedIn: na razie tylko profil osobisty, logowanie jest ważne 60 dni; TikTok jeszcze nie. Post zostanie opublikowany, jeśli Jarvis działa w zaplanowanym czasie.' },

    { id: 'appka', kategoria: 'sluzby', nazov: 'Aplikacja na zamówienie w Jarvisie', cena: 490, ikona: 'app',
      kratko: 'Mała aplikacja dokładnie dla Państwa biznesu – ewidencja, kalkulator, formularz.',
      popis: 'Zaprogramuję aplikację, której brakuje w Państwa biznesie, i dodam ją do Jarvisa: ewidencję (np. zleceń, samochodów, przeglądów), kalkulator cen, formularz zamówienia lub zestawienie. Cena dotyczy małej aplikacji; większą uzgodnimy z góry.' },
    { id: 'hodina', kategoria: 'sluzby', nazov: 'Godzina pracy na zamówienie', cena: 45, ikona: 'clock', mnozstvo: true,
      kratko: 'Zmiana, nowa funkcja, integracja lub pomoc – rozliczane godzinowo.',
      popis: 'Godzina mojej pracy przy Państwa Jarvisie: zmiana zachowania, nowa funkcja, połączenie z usługą, z której Państwo korzystają, lub pomoc w dowolnej sprawie związanej z Jarvisem.' },
    { id: 'balik-5h', kategoria: 'sluzby', nazov: 'Pakiet 5 godzin pracy', cena: 199, ikona: 'clock',
      kratko: '5 godzin pracy na zamówienie w korzystniejszej cenie, ważność 6 miesięcy.',
      popis: 'Pięć godzin pracy na zamówienie, które wykorzystują Państwo stopniowo przez 6 miesięcy. W porównaniu z pojedynczymi godzinami oszczędzają Państwo 26 €.' },
    { id: 'skolenie', kategoria: 'sluzby', nazov: 'Szkolenie zespołu online', cena: 89, ikona: 'team',
      kratko: '90 minut dla osób z Państwa firmy, do 6 uczestników.',
      popis: 'Szkolenie online dla Państwa zespołu: jak pytać Jarvisa, jak pracować z pocztą, zadaniami i klientami oraz co robić, gdy coś nie działa. Do 6 uczestników, 90 minut, z nagraniem.' },
    { id: 'prenos-pc', kategoria: 'sluzby', nazov: 'Przeniesienie Jarvisa na nowy komputer', cena: 79, ikona: 'move',
      kratko: 'Nowy komputer, ten sam Jarvis – ze wszystkimi danymi i logowaniami.',
      popis: 'Kupują Państwo nowy komputer? Przeniosę Jarvisa wraz ze wszystkimi danymi, historią i ustawieniami, podłączę konta i sprawdzę, czy wszystko działa jak dawniej.' },
    /* 4. 12. 2026 skrytá (návrh na zárobok, Alex: „Áno, TOP 5“): sľub „do 2 hodín“ sa pri hodine Alexovho času týždenne
       a maturite nedá dodržať – v obchode sa neukazuje, kým ju Alex znova nezapne (kategoria 'sluzby') */
    { id: 'expres', kategoria: 'skryte', nazov: 'Pomoc ekspresowa w ciągu 2 godzin', cena: 39, ikona: 'bolt',
      kratko: 'Gdy coś się pali: odezwę się w ciągu 2 godzin w dzień roboczy.',
      popis: 'Jednorazowa pomoc, gdy sprawa nie może czekać: odezwę się w ciągu 2 godzin w dzień roboczy między 8:00 a 18:00 i rozwiążemy sprawę przez udostępnianie ekranu.' },

    { id: 'balik-zivnostnik', kategoria: 'baliky', nazov: 'Jarvis dla jednoosobowej firmy', cena: 498, ikona: 'pack', balik: { plan: 'biznis', mesiacov: 12 },
      kratko: 'Instalacja, plan Business na 12 miesięcy, Handlowiec na zamówienie i szkolenie.',
      popis: 'Wszystko, czego jednoosobowa firma potrzebuje na pierwszy rok: instalacja i konfiguracja, plan Business na 12 miesięcy (do 3 komputerów, Jarvis w telefonie), Handlowiec skonfigurowany pod Państwa biznes i szkolenie online.',
      vBaliku: ['Instalacja i konfiguracja Jarvisa', 'Plan Business na 12 miesięcy', 'Jarvis w telefonie', 'Handlowiec na zamówienie', 'Szkolenie online (90 min)'] },
    { id: 'balik-firma', kategoria: 'baliky', nazov: 'Jarvis dla firmy', cena: 789, ikona: 'pack', balik: { plan: 'pro', mesiacov: 12 },
      kratko: 'Instalacja, plan Pro na 12 miesięcy, 2 dodatkowe komputery, przeniesienie danych i szkolenie zespołu.',
      popis: 'Jarvis dla całej małej firmy na pierwszy rok: instalacja, plan Pro na 12 miesięcy (AI offline i godzina pracy na zamówienie każdego miesiąca), Jarvis na dwa kolejne komputery, przeniesienie kontaktów i danych oraz szkolenie zespołu.',
      vBaliku: ['Instalacja i konfiguracja Jarvisa', 'Plan Pro na 12 miesięcy', 'Jarvis na 2 kolejne komputery', 'Własny model AI offline', 'Przeniesienie kontaktów i danych', 'Szkolenie zespołu online (90 min)'] },

    { id: 'predlzenie', kategoria: 'skryte', nazov: 'Przedłużenie licencji', ikona: 'plan',
      kratko: 'Subskrypcja Jarvisa na kolejny okres.', popis: 'Przedłużenie Państwa licencji na Jarvisa o kolejny okres zgodnie z planem.' }
  ],

  /* Odvetvové balíky rozšírení (stránka Pre firmy): moduly + nastavenie pre odbor lacnejšie ako samostatne. */
  odvetvia: [
    { id: 'uctovnictvo', nazov: 'Biuro rachunkowe', ikona: 'invoice', mesacne: 19, moduly: ['doklady', 'faktury', 'znalosti'], navyse: 'Terminy VAT, zaliczek i składek w Kalendarzu podatkowym',
      text: 'Dokumenty klientów z poczty prosto do tabel, faktury z upomnieniami i odpowiedzi zgodne z Państwa procedurami.' },
    { id: 'remeslo', nazov: 'Rzemieślnik i firma budowlana', ikona: 'deal', mesacne: 15, moduly: ['faktury', 'hovory'], navyse: 'Zdjęcia z budowy z telefonu przy zleceniu',
      text: 'Oferta, zlecenie, zdjęcia z budowy, ewidencja godzin i faktura – wszystko przy jednym kliencie.' },
    { id: 'eshop', nazov: 'Sklep internetowy', ikona: 'cart', mesacne: 25, moduly: ['eshop', 'faktury', 'recenzie', 'doklady'], navyse: 'Konfiguracja połączenia z Shoptetem lub WooCommerce w cenie',
      text: 'Zamówienia ze sklepu internetowego, odpowiedzi dla klientów w Państwa stylu, recenzje i dokumenty dla księgowej.' },
    { id: 'salon', nazov: 'Salon i usługi', ikona: 'plan', mesacne: 15, moduly: ['rezervacie', 'recenzie'], navyse: 'Przypomnienia o terminach dla klientów',
      text: 'Klienci rezerwują terminy sami, Jarvis przypomina im o terminie, a po wizycie prosi o recenzję.' },
    { id: 'gastro', nazov: 'Gastronomia', ikona: 'pack', mesacne: 15, moduly: ['sklad', 'reporty', 'recenzie'], navyse: 'Zamówienia u dostawców e-mailem',
      text: 'Magazyn surowców z powiadomieniami, zamówienia u dostawców, cotygodniowy przegląd przychodów i recenzje gości.' }
  ],

  /* Hlavné časti Jarvisa (stránka Funkcie a úvod). */
  casti: [
    { id: 'ai', nazov: 'Czat ze wszystkimi Państwa AI', text: 'ChatGPT, Claude i Gemini w jednym oknie – przez Państwa klucz API, a do tego model offline. Jarvis sam wybiera model i głębokość odpowiedzi. Do 6 zadań naraz w różnych czatach.' },
    { id: 'agent', nazov: 'Wykonuje pracę na komputerze', text: 'Czyta i tworzy pliki PDF, Word i Excel, łączy i wypełnia dokumenty, pracuje w przeglądarce na Państwa zalogowanych kontach i steruje oknami programów. Przed wysłaniem, płatnością, zakupem lub usunięciem zawsze najpierw pyta. Haseł nigdy nie wpisuje.' },
    { id: 'posta', nazov: 'Poczta z pełnym dostępem', text: 'Gmail i firmowe skrzynki w jednym miejscu. Wystarczy powiedzieć „Sprawdź moje maile” – i mają Państwo podsumowanie z linkami, a przy każdej wiadomości propozycję odpowiedzi, którą wysyłają Państwo dwoma kliknięciami. Nieistotne i niedoręczone maile sprzątają Państwo jednym przyciskiem.' },
    { id: 'obchodnik', nazov: 'Handlowiec', text: 'Co 15 minut przegląda firmowe skrzynki, wpisuje potencjalnych klientów do modułu Klienci, przygotowuje odpowiedź w Państwa stylu i przypomina o ofertach bez odpowiedzi oraz o niezapłaconej pracy. Nic nie zostaje wysłane samo.' },
    { id: 'biznis', nazov: 'Biznes i klienci', text: 'Przychody i wydatki w ujęciu miesięcznym, cel miesięczny, to, co czeka na zapłatę, stan Państwa stron internetowych i certyfikatów. Klienci od zainteresowania po zapłatę, oferty cenowe w PDF oraz baza firm z rejestru według numeru identyfikacyjnego (IČO).' },
    { id: 'ulohy', nazov: 'Zadania, kalendarz i przypomnienia', text: 'Własna tablica jak w Trello z terminami, etykietami i powtarzaniem; zadanie można dodać jednym zdaniem: „jutro o 9 zadzwonić do dostawcy”. Kalendarz ze świętami i imieninami, budzik, minutnik i przypomnienia.' },
    { id: 'hlas', nazov: 'Głos i notatki ze spotkań', text: 'Wystarczy przytrzymać klawisz i dyktować do dowolnego okna – transkrypcja działa offline na Państwa karcie graficznej. Po nagraniu narady lub rozmowy otrzymują Państwo transkrypcję z podziałem na mówców oraz notatkę z zadaniami.' },
    { id: 'automatizacia', nazov: 'Automatyzacja', text: 'Mogą Państwo zaplanować pracę, którą Jarvis wykona sam: co rano przegląd poczty, w piątek faktury z poczty do arkusza Excel, co 4 godziny kontrola strony. Gdy potrzebna jest Państwa zgoda, wysyła powiadomienie i czeka.' },
    { id: 'mobil', nazov: 'Jarvis w telefonie', text: 'Czat, poczta, zadania i zatwierdzanie w telefonie – przez prywatne, szyfrowane połączenie z Państwa komputerem. Zadanie zlecone z telefonu wykonuje się na komputerze do końca, nawet gdy zablokują Państwo telefon.' },
    { id: 'okno', nazov: 'Wszystko w jednym oknie', text: 'Przeglądarka z kartami i hasłami, pliki z podglądem dokumentów Word, Excel i PDF, terminal, WhatsApp, Teams i Discord – nie trzeba opuszczać Jarvisa. Ctrl + K znajdzie wszystko, Alt + S zrobi wycinek ekranu.' },
    { id: 'efaktury', nazov: 'E-faktury gotowe na rok 2027', text: 'Sprawdzanie, wyświetlanie i wystawianie e-faktur zgodnie z europejską normą EN 16931 i Peppol BIS 3.0 – całość offline. E-fakturę z załącznika w poczcie sprawdzają Państwo jednym kliknięciem.' },
    { id: 'sukromie', nazov: 'Prywatność i bezpieczeństwo', text: 'Dane są na Państwa komputerze, hasła szyfruje Windows, a AI nigdy ich nie otrzymuje. Antywirus i VPN jednym kliknięciem; Incognito wysyła firmom żądania usunięcia Państwa danych zgodnie z RODO.' }
  ],

  /* Appky v Jarvisovi zákazníka (podľa Jarvis\public\mini\catalog.json). Nikdy appky, ktoré má len predajca –
     PERSONAL_APPS v Jarvis\src\lib\funkcie.mjs (napr. Generátor licencií); čo sa zámerne nevypisuje, je v README. */
  appky: [
    { kategoria: 'Na co dzień', polozky: [
      ['Notatki', 'Szybkie notatki z wyszukiwaniem, przypinaniem i edycją przez AI'],
      ['Pogoda', 'Teraz, godzina po godzinie i na 7 dni dla Państwa miasta'],
      ['Zegar', 'Minutnik, stoper, budzik, Pomodoro, przypomnienia, odliczanie i czas na świecie'],
      ['Kalkulator', 'Obliczenia z historią, VAT, procenty, jednostki i waluty według kursów EBC'],
      ['Tłumacz', 'Tłumaczenie i redagowanie tekstu przez Państwa AI, 12 języków'],
      ['Radio', 'Słowackie i światowe stacje radiowe na żywo, ulubione pod ręką'],
      ['Schowek', 'Co Państwo kopiowali – znów jednym kliknięciem, przypięte teksty'],
      ['Nawyki', 'Codzienne nawyki z seriami i mapą całego roku'],
      ['Kalendarz', 'Miesiąc ze świętami i imieninami, wydarzenia z przypomnieniem'],
      ['Dyktafon', 'Notatki głosowe zamieniane na tekst bezpośrednio na komputerze'],
      ['Pieniądze', 'Przychody i wydatki w ujęciu miesięcznym, kategorie i subskrypcje'],
      ['Akcje', 'Akcje, ETF-y i kryptowaluty – wykres, dane spółki, analitycy, wiadomości, portfel w euro i powiadomienia o cenie'],
      ['Czytnik artykułów', 'Artykuł bez reklam i wyskakujących okienek, podsumowanie AI i czytanie na głos'],
      ['Ćwiczenie', 'Trening interwałowy – Tabata, HIIT, plank, Jarvis zapowiada kolejne ćwiczenia'],
      ['Daty i terminy', 'Ostatni dzień terminu ustawowego, dni robocze, święta i wymiar czasu pracy'],
      ['Kto komu ile', 'Wspólne wydatki na wycieczce czy w domku – kto komu ile wyśle, jak najmniejszą liczbą płatności'],
      ['Sejf', 'Hasła i notatki na tablicy z kartami, szyfrowane AES-256, całkowicie offline'],
      ['Przesyłki', 'Paczki z poczty same – gdzie są, kod odbioru i link do śledzenia (Packeta, SPS, GLS, DPD, poczta…)'],
      ['Gwarancje', 'Paragony i karty gwarancyjne w jednym miejscu – Jarvis przypomni o końcu gwarancji i przygotuje reklamację'],
      ['Sortowanie poczty', 'Jarvis sam sortuje pocztę ze wszystkich skrzynek, odkłada newslettery (powiadomienia tylko od wybranych nadawców), informuje tylko o ważnych i rano i wieczorem daje krótki przegląd – niczego nie wysyła ani nie usuwa']
    ] },
    { kategoria: 'Praca', polozky: [
      ['Handlowiec', 'Potencjalni klienci ze skrzynek, gotowe odpowiedzi i przypomnienia – Państwu pozostaje tylko wysłać'],
      ['Klienci · CRM', 'Zlecenia od zainteresowania po zapłatę, osoby i firmy z ostatnim kontaktem i kolejnym krokiem'],
      ['Baza kontaktów', 'Firmy i osoby wraz z danymi liczbowymi – z poczty, arkusza Excel i stron internetowych; z rejestru według IČO – zarząd i przychody'],
      ['Oferta cenowa', 'Oferta dla klienta z pozycjami i VAT jako PDF jednym kliknięciem'],
      ['Należności', 'Kto ile Państwu jest winien i jak długo po terminie – według klienta, z CSV do Excela'],
      ['Teksty dla firmy', 'Posty, odpowiedzi na recenzje, oferty wysyłane e-mailem i reklamy przez AI'],
      ['Kalendarz postów', 'Posty na LinkedIn, Facebook, Instagram i TikTok w kalendarzu – AI napisze miesiąc naraz, Jarvis przypomni porę'],
      ['Prezentacje', 'Z tematu gotowa prezentacja w PowerPoincie z logo i kolorami firmy – na slajdach sedno, przemowa w notatkach'],
      ['Notatka ze spotkania', 'Wystarczy nagrać rozmowę lub naradę – transkrypcja z podziałem na mówców i notatka AI z zadaniami'],
      ['Raport pracy', 'Stoper do projektów i klientów, godziny × stawka, raport dla klienta i CSV'],
      ['Odliczone godziny', 'Zmiany i rejestrator czasu, godziny × stawka z sobotą, niedzielą i świętami, czy wypłata się zgadza – zestawienie dla szefa, CSV i kalendarz'],
      ['Wsparcie', 'Zgłoszenia klientów z numerem, statusem i obiecanym czasem odpowiedzi – odpowiadają Państwo e-mailem z Poczty, a odpowiedź klienta Jarvis sam dołącza do zgłoszenia'],
      ['Ludzie', 'Urlopy, L4 i lekarz z zatwierdzaniem, prawo do urlopu ze świętami SK i CZ, kalendarz zespołu i obecność z zestawieniem dla księgowej'],
      ['Wiki', 'Firmowa wiki w drzewie – procedury, instrukcje i ustalenia z wersjami, ulubionymi, blokadą i koszem'],
      ['Przypomnienia serwisowe', 'Regularny serwis i przeglądy klientów – Jarvis w porę przypomni termin i przygotuje klientowi e-mail w wersjach roboczych'],
      ['Ewidencja przebiegu', 'Przejazdy autem dla firmy, tankowanie i spalanie, zwrot kosztów podróży, przegląd, winieta i OC na czas – eksport dla księgowej'],
      ['Kalkulator wynagrodzeń', 'Wynagrodzenie netto, koszt pracy, działalność oraz pensja czy dywidenda według zasad na rok 2026'],
      ['Kalendarz podatkowy', 'Terminy VAT, zaliczek na podatek, składek i zeznania podatkowego według Państwa firmy – przesunięte na dzień roboczy, z szacunkiem VAT i pilnowaniem obrotu dla VAT'],
      ['Podpis do maila', 'Ładny podpis do e-maila z logo i kontaktami – skopiują go Państwo do Gmaila, Outlooka i Poczty'],
      ['Narzędzia PDF', 'Łączenie, dzielenie, obracanie i zmiana kolejności stron, obrazy do PDF'],
      ['Kompresor PDF', 'PDF poniżej 1 MB – zmniejsza tylko obrazy, tekst zostaje tekstem, oryginał się nie zmienia'],
      ['Tekst z obrazu', 'Tekst ze zrzutu ekranu lub obrazu, offline w systemie Windows'],
      ['Kody QR', 'Kod QR dla linku, Wi-Fi, kontaktu oraz płatności QR PAY by square'],
      ['Kontakty i tabele', 'CSV i Excel: usuwanie duplikatów, sprawdzanie adresów e-mail, filtrowanie, dzielenie'],
      ['Zrzuty ekranu', 'Zrzut ze strzałkami, ramkami, tekstem i zasłanianiem wrażliwych fragmentów'],
      ['Nagrywanie ekranu', 'Ekran lub okno z dźwiękiem i mikrofonem – do pliku wideo'],
      ['Wideo i dźwięk', 'Wideo skompresowane do wybranego rozmiaru w MB, wycięty fragment, dźwięk do MP3, GIF'],
      ['Strażnik stron', 'Obserwuje strony internetowe (nabory wniosków, ceny, ogłoszenia) i daje znać, gdy cokolwiek się na nich zmieni'],
      ['Control Center – monitorowanie stron', 'Czy działa wszystko, co mają Państwo online? Każda strona z własnym interwałem, incydenty z czasem trwania awarii, certyfikaty SSL i audyt ze zrzutami ekranu'],
      ['Kontrola strony', 'SEO i kwestie techniczne strony w kilka sekund – ze wskazówkami, co poprawić'],
      ['Przegląd strony', 'Cała witryna podstrona po podstronie – niedziałające linki, błędy SEO, sitemap.xml'],
      ['Kod SEO dla strony', 'Tytuł, opis, udostępnianie, dane firmy dla Google i robots.txt – z podglądem w Google'],
      ['Obrazy na stronę', 'Zmniejszanie i konwersja do WebP lub JPEG, także wielu plików naraz'],
      ['Favicon i ikony', 'Z logo wszystkie ikony strony – favicon.ico, Apple, Android, manifest'],
      ['Kolory', 'Odcienie, kontrast według WCAG, pipeta i zapisane palety']
    ] },
    { kategoria: 'Programowanie', polozky: [
      ['Tester HTML', 'Wystarczy wkleić kod HTML, by od razu zobaczyć stronę na komputerze, tablecie i telefonie – z błędami zaznaczonymi na czerwono'],
      ['Serwery · WinSCP', 'Pliki na Państwa serwerach przez SFTP, FTP i SCP – wysyłanie, pobieranie, edycja'],
      ['Programista', 'JSON, Base64, URL, hash, UUID, JWT, czas i regex'],
      ['Tekst', 'Licznik, bez znaków diakrytycznych, slug, wielkie i małe litery, wiersze'],
      ['Hasła', 'Silne hasła i łatwe do zapamiętania frazy, siła hasła'],
      ['Porównaj teksty', 'Co przybyło, a co zniknęło między dwiema wersjami tekstu'],
      ['Symbole i emoji', 'Cudzysłowy, myślniki, €, ×, strzałki i emoji według słowa']
    ] },
    { kategoria: 'Komputer', polozky: [
      ['Dysk', 'Co zajmuje miejsce na dysku, folder po folderze'],
      ['Prędkość internetu', 'Ping, pobieranie i wysyłanie, historia pomiarów'],
      ['Ping i Wi-Fi', 'Ping do routera i internetu co sekundę, zaniki Wi-Fi, sygnał i kanał'],
      ['Sieć i DNS', 'DNS, domena e-mailowa (SPF, DKIM, DMARC), certyfikat SSL, ping, porty'],
      ['O komputerze', 'Procesor, grafika, pamięć, dyski, bateria i Windows'],
      ['Programy w Jarvisie', 'Git, Node.js i Ollama bezpośrednio w Jarvisie – zamiast osobnych aplikacji'],
      ['Masowa zmiana nazw', 'Wiele plików naraz – bez znaków diakrytycznych, numerowanie, znajdź i zamień, cofanie'],
      ['Zduplikowane pliki', 'Identyczne pliki według zawartości – nadmiarowe kopie trafiają do Kosza, jedna zawsze zostaje'],
      ['Czas przy PC', 'Ile czasu w którym programie – dzień po dniu, jednym kliknięciem do Raportu pracy'],
      ['Sprzątacz', 'Sortuje folder Pobrane do podfolderów – niczego nie usuwa, można to cofnąć']
    ] },
    { kategoria: 'Nauka', polozky: [
      ['Słówka', 'Fiszki z powtórkami w odpowiednim czasie – AI tworzy je z tekstu'],
      ['Pisanie wszystkimi dziesięcioma palcami', 'Szybkość i dokładność pisania na słowackich tekstach'],
      ['Encyklopedia', 'Wikipedia po słowacku bezpośrednio w Jarvisie, podsumowanie i czytanie na głos'],
      ['Quiz', 'Quiz AI na dowolny temat – także do matury, z wyjaśnieniem'],
      ['Trener matury', 'Pytania z oficjalnych testów matury ze słowackiego i angielskiego, powtórki we właściwym czasie, krótkie odpowiedzi oceni AI'],
      ['Wykres funkcji', 'Funkcje jak w szkole – wykres, miejsca zerowe, punkty przecięcia i tabela wartości'],
      ['Geografia', 'Flagi i stolice – quiz dla Europy i całego świata'],
      ['EduPage', 'Plan lekcji z zastępstwami z EduPage bezpośrednio w Jarvisie'],
      ['Notatki ze szkoły', 'Materiał według przedmiotów jak w Wordzie – zapisuje się sam na komputerze nawet bez internetu, nic nie zginie']
    ] },
    { kategoria: 'Gry', polozky: [
      ['2048', 'Łączenie liczb aż do 2048'], ['Sudoku', 'Trzy poziomy trudności, notatki, sprawdzanie i czas'],
      ['Gomoku', 'Pięć w rzędzie przeciwko Jarvisowi'], ['Memory', 'Szukanie par, rekordy według rozmiaru'],
      ['Wąż', 'Klasyczny wąż, który stopniowo przyspiesza'], ['Losowo', 'Kości, moneta, liczba i podział na drużyny'],
      ['Szachy', 'Szachy przeciwko Jarvisowi na trzech poziomach'], ['Saper', 'Szukanie min, pierwsze kliknięcie jest zawsze bezpieczne'],
      ['Klocki', 'Spadające klocki z cieniem i odkładaniem'], ['Pasjans', 'Klondike z 1 lub 3 kartami'],
      ['Czwórki', 'Cztery w rzędzie przeciwko Jarvisowi lub we dwoje'], ['Slovko', 'Słowackie Wordle, codziennie nowe słowo'],
      ['Arkanoid', 'Paletka, piłeczka i cegły – 6 poziomów']
    ] }
  ],

  otazky: [
    ['Czy mogę najpierw wypróbować Jarvisa?', 'Tak. Jarvisa pobiera się za darmo i przez 7 dni używa całego poza płatnymi rozszerzeniami – bez klucza licencyjnego, bez karty i bez zobowiązań. Po wybraniu planu klucz licencyjny wpisuje się w tym samym Jarvisie i działa się dalej. Jeśli plan nie zostanie wybrany, Jarvis po 7 dniach się zablokuje, nic się nie płaci, a dane zostają w komputerze. Każde płatne rozszerzenie można potem jeszcze raz wypróbować przez 7 dni w pełni bezpośrednio w Jarvisie.'],
    ['Na jakim komputerze działa Jarvis?', 'Na systemie Windows 10 lub 11 (64-bit). Zalecam co najmniej 16 GB RAM. Dla własnego modelu AI offline odpowiednia jest karta graficzna NVIDIA z 12 GB pamięci lub 32 GB RAM – przed zamówieniem chętnie sprawdzę Państwa komputer.'],
    ['Czy muszę mieć subskrypcję ChatGPT lub Claude?', 'Nie. Jarvis korzysta z Państwa własnego klucza API (Claude, ChatGPT, Gemini i inne usługi), za który płacą Państwo bezpośrednio dostawcy za faktyczne użycie, bez mojej marży. Działa też bez klucza, z modelem offline bezpośrednio na komputerze. Czy w Jarvisie można korzystać także z subskrypcji ChatGPT Plus, Claude Pro lub Gemini, określają warunki ich dostawcy, dlatego tego nie obiecuję.'],
    ['Co dokładnie otrzymam za instalację?', 'Jarvisa zainstalowanego i skonfigurowanego do Państwa pracy: podłączone konta AI, pocztę, kalendarz i WhatsApp, skonfigurowane firmy, ceny i styl odpowiedzi, import kontaktów, 60 minut szkolenia i 14 dni priorytetowej pomocy. Instalacja jest na życzenie i płatna jednorazowo – 99 €. Pobrać i zainstalować Jarvisa mogą Państwo także sami za darmo.'],
    ['Dlaczego płaci się miesięcznie?', 'Plan miesięczny to licencja na korzystanie z Jarvisa i opieka nad nim: bieżące aktualizacje i nowe funkcje, poprawki, kontrola po każdej nowej wersji oraz wsparcie zgodne z planem. Przy płatności rocznej – 12 miesięcy w cenie 10.'],
    ['Co się stanie, jeśli przestanę płacić?', 'Licencja obowiązuje do ostatniego opłaconego dnia. Potem mają Państwo 14 dni na odnowienie, zanim Jarvis się zablokuje. Państwa dane pozostają na Państwa komputerze i mogą je Państwo w każdej chwili wyeksportować.'],
    ['Gdzie są moje dane i kto je widzi?', 'Wszystko jest na Państwa komputerze. Hasła szyfruje Windows, a AI nigdy ich nie otrzymuje. Tekst, który Państwo napiszą, trafia tylko do usługi AI, którą Państwo wybiorą – przy modelu offline zostaje na Państwa komputerze. Gdy AI szuka czegoś w internecie, szukane słowa otrzymuje wyszukiwarka DuckDuckGo lub Bing. Ja jako sprzedawca nie mam dostępu do Państwa danych; przy zdalnej pomocy – tylko w trakcie połączenia, na które Państwo sami zezwolą i które w każdej chwili mogą zakończyć.'],
    ['Jak przebiega instalacja?', 'Samodzielnie: pobierają Państwo instalator, uruchamiają go i wpisują swoje imię – trwa to kilka minut. Jeśli zamówią Państwo instalację u mnie, po zapłacie ustalimy termin. Instalacja trwa zwykle 2–3 godziny przez udostępnianie ekranu, w okolicach Senca i Bratysławy także osobiście. Państwo tylko logują się na swoje konta – haseł nie wpisuję ja.'],
    ['Czy mogę zobaczyć Jarvisa przed zamówieniem?', 'Tak – proszę go pobrać i przez 7 dni testować za darmo. Jeśli Państwo chcą, proszę do mnie napisać, a umówimy też krótką rozmowę wideo, podczas której pokażę Jarvisa na żywo i odpowiem na pytania.'],
    ['Czy działa także na komputerach Mac lub w telefonie?', 'Jarvis działa w systemie Windows. W telefonie (iPhone i Android) mają go Państwo przez prywatne połączenie ze swoim komputerem – musi on być włączony. Na komputery Mac na razie nie jest dostępny.'],
    ['Czy Jarvis robi cokolwiek bez mojej zgody?', 'Czytanie i zwykłe czynności wykonuje od razu i daje znać. Przed wysłaniem maila, płatnością, zakupem, usunięciem, opublikowaniem lub potwierdzeniem czegokolwiek zawsze pyta. Haseł nigdy nie wpisuje – logują się Państwo sami.'],
    ['Ile komputerów mogę mieć?', 'Zależnie od planu: Start 1, Business 3 i Pro 5 komputerów. Komputer każdej osoby w zespole jest w cenie rozszerzenia Zespół i nie wlicza się do planu; Jarvis w telefonie nie wlicza się wcale. Na kolejnym komputerze instalują Państwo Jarvisa sami; jeśli mam to zrobić ja, instalacja kosztuje 99 €.'],
    ['Czy mogę zmienić plan?', 'W każdej chwili. Wyższy plan obowiązuje od zapłaty różnicy, niższy – od następnego okresu.'],
    ['Jak się płaci?', 'Przelewem na konto według zamówienia – w aplikacji bankowej wystarczy zeskanować kod QR SEPA lub zapłacić na numer IBAN. Plan miesięczny płatny jest z góry na miesiąc, roczny na 12 miesięcy. Po zapłacie wyślę Państwu klucz licencyjny e-mailem. Płatność kartą zostanie dodana.'],
    ['Czy mogę odstąpić od umowy?', 'Konsument może odstąpić od umowy zawartej na odległość w ciągu 14 dni bez podania przyczyny. Jeśli w zamówieniu poprosi, abym zaczął wcześniej, zapłaci tylko proporcjonalną część za już wykonane świadczenie, a po pełnym wykonaniu usługi lub rozpoczęciu dostarczania treści cyfrowych prawo do odstąpienia wygasa. Szczegóły znajdują się w regulaminie.'],
    ['Co, jeśli coś się zepsuje?', 'Po każdej aktualizacji Jarvis sam się sprawdza i zapisuje błąd. Proszę napisać do mnie, a odezwę się w czasie zgodnym z Państwa planem.']
  ]
};
