export default {
  ui: {
    about: 'O nas', contacts: 'Kontakt', categories: 'Kategorie',
    themeDark: 'Ciemny motyw', themeLight: 'Jasny motyw',
    viewCatalog: 'Zobacz asortyment', city: 'Miasto', phone: 'Telefon', email: 'E-mail', focus: 'Specjalizacja',
    benefits: 'Zalety', usage: 'Zastosowanie', method: 'Sposób użycia', dosage: 'Dawkowanie', effect: 'Efekt',
  },
  hero: {
    title: 'Naturalne składniki do karm i przysmaków',
    tagline: 'Naturalnie. Smacznie. Zdrowo.',
    lead: 'Produkujemy hydrolizaty, tłuszcze i mączki z wysokiej jakości surowców zwierzęcych oraz gotowe suplementy i przysmaki dla zwierząt domowych.',
    city: 'Dnipro, Ukraina',
    focus: 'Składniki do karm i przemysłu spożywczego',
  },
  categories: [
    {
      id: 'hydrolysates',
      title: 'Hydrolizaty',
      intro: 'Fermentowany hydrolizat powstaje w wyniku kontrolowanego rozkładu mięsa, wątroby lub ryb enzymami spożywczymi. Złożone białka zamieniają się w krótkie peptydy, aminokwasy i nukleotydy o wysokiej strawności oraz intensywnym smaku i aromacie. Forma: hydrolizat płynny (gęsty syrop).',
      highlights: [
        { title: 'Zalety dla karm dla zwierząt', items: [
          'Silny atraktant, zachęca do jedzenia nawet wybredne zwierzęta.',
          'Łatwo przyswajalne białko, odpowiednie dla kociąt, szczeniąt, zwierząt starszych i z wrażliwym układem pokarmowym.',
          'Naturalne źródło tauryny, metioniny i lizyny.',
          'Czysta etykieta („hydrolizat wołowiny / wątroby kurczaka” zamiast dodatków syntetycznych).',
        ] },
        { title: 'Zalety dla przemysłu spożywczego', items: [
          'Wzmacniacz smaku (umami / bulion mięsny).',
          'Podniesienie wartości białkowej.',
          'Zastosowanie w sosach, bulionach, pasztetach, przyprawach do przekąsek, marynatach i żywności funkcjonalnej.',
        ] },
      ],
      products: [
        {
          name: 'Hydrolizat z wątroby',
          description: 'Płynny hydrolizat z wątroby kurczaka do karm mokrych i suchych, sosów oraz past.',
          benefits: [
            'Wysoka strawność (90–98%) i łatwe trawienie.',
            'Silny naturalny atraktant smakowo-zapachowy, szczególnie skuteczny u wybrednych kotów.',
            'Źródło tauryny, lizyny i metioniny: serce, wzrok, wzrost mięśni, sierść, detoksykacja wątroby.',
            'Zachowuje witaminy A, D, z grupy B oraz kwas foliowy.',
          ],
          usageRows: [
            ['W karmach mokrych / pasztetach', '2–12%', 'Wartość odżywcza + smak'],
            ['W karmach suchych (podczas mieszania)', '1–3%', 'Wzmocnienie białka'],
            ['Powlekanie granulek', '0,5–3%', 'Natychmiastowy wzrost atrakcyjności'],
            ['W sosach, polewach, pastach', '5–15%', 'Naturalny smak wątroby'],
          ],
        },
        {
          name: 'Hydrolizat rybny',
          description: 'Płynny hydrolizat z ryb o wyraźnym smaku umami i wysokiej strawności białka.',
          benefits: [
            'Strawność białka 95–98%.',
            'Silny atraktant (umami dzięki kwasowi glutaminowemu, inozynianom i nukleotydom), szczególnie dobrze akceptowany przez koty.',
            'Źródło tauryny, lizyny i metioniny.',
            'Omega-3 (EPA + DHA) przy obecności naturalnego tłuszczu: skóra, sierść, stawy, mózg.',
            'Biodostępne minerały: fosfor, magnez, selen, cynk.',
          ],
          usageRows: [
            ['W karmach mokrych / pasztetach', '2–10%', 'Wzmocnienie smaku + wsparcie białkowe'],
            ['W karmach suchych (podczas ekstruzji)', '1–3%', 'Wzbogacenie w białko'],
            ['Powlekanie / palatant na granulki', '0,5–3%', 'Większe spożycie karmy'],
            ['W sosach / polewach / przysmakach', '5–15%', 'Naturalny smak i aromat'],
          ],
        },
      ],
    },
    {
      id: 'fats',
      title: 'Tłuszcze',
      products: [
        {
          name: 'Tłuszcz z kurczaka paszowy',
          description: 'Źródło energii z surowca drobiowego. Łatwo się topi i ma lekki naturalny aromat pobudzający apetyt. Wspiera zdrową skórę, lśniącą sierść i odporność oraz pomaga przyswajać witaminy rozpuszczalne w tłuszczach A, D, E i K: tłuszcz działa jak „transporter” cennych składników.',
        },
        {
          name: 'Tłuszcz rybi, rafinowany',
          description: 'Wysoko skoncentrowane źródło naturalnych Omega-3 (EPA + DHA) z zimnowodnych ryb oceanicznych (szprot, makrela, śledź). Oczyszczony z zapachu, metali ciężkich i zanieczyszczeń, stabilny podczas przechowywania, bezpieczny dla zwierząt.',
          benefits: [
            'Wysoka zawartość Omega-3: serce, mózg, stawy.',
            'Poprawia stan skóry i sierści (mniej swędzenia, łupieżu, suchości).',
            'Działanie przeciwzapalne (alergie, zapalenia skóry).',
            'Zwiększa atrakcyjność smakową karmy.',
            'Wzmacnia odporność i metabolizm.',
          ],
          usageList: [
            'Powlekanie granulek: 2–6%',
            'Dodatek do karm mokrych i pasztetów: 1–5%',
            'Produkcja weterynaryjnych kompleksów i past',
          ],
        },
      ],
    },
    {
      id: 'meal',
      title: 'Mączka mięsno-kostna',
      products: [
        {
          name: 'Mączka mięsno-kostna',
          description: 'Wysoka zawartość łatwo przyswajalnego białka, aminokwasów, tłuszczów, witamin z grupy B i minerałów (wapń, fosfor, magnez). Wzmacnia układ kostno-mięśniowy, poprawia metabolizm i odporność, zwłaszcza u młodych zwierząt. Zapewnia pełny wzrost i rozwój.',
        },
      ],
    },
    {
      id: 'pets',
      title: 'Produkty dla zwierząt',
      products: [
        {
          name: 'Fish Oil Omega-3',
          description: 'Rafinowany olej rybny to najpowszechniejsza forma tłuszczu rybiego dla zwierząt domowych. Przechodzi odśluzowanie, neutralizację, dezodoryzację i destylację molekularną, aby skoncentrować EPA i DHA oraz usunąć toksyny. Efekt: przezroczysty lub jasnożółty płyn niemal bez zapachu ryb, o niskim poziomie zanieczyszczeń (metale ciężkie, dioksyny, PCB) i większej odporności na utlenianie.',
          benefits: [
            'Źródło Omega-3 (EPA + DHA): działanie przeciwzapalne, wsparcie stawów.',
            'Poprawia stan skóry i sierści: mniej swędzenia, suchości, łupieżu i objawów alergii.',
            'Wspiera odporność, serce i mózg, szczególnie u szczeniąt, kociąt i starszych zwierząt.',
            'Łatwy w dawkowaniu, dobrze przyswajalny, prawie bez rybiego posmaku.',
          ],
        },
        {
          name: 'Nalewka „Krill”',
          description: 'Funkcjonalny koncentrat Omega-3: lipidowy ekstrakt z kryla połączony z rafinowanym olejem rybnym. Łączy fosfolipidowe Omega-3 z Euphausia superba z trójglicerydowymi Omega-3 z ryb morskich (m.in. Atlantic salmon).',
          benefits: [
            'Podwójna forma Omega-3 (fosfolipidy + trójglicerydy): wyższa biodostępność.',
            'Naturalna astaksantyna: antyoksydacyjne wsparcie komórek.',
            'Wspiera skórę, sierść, stawy i serce.',
            'Łagodna technologia ekstrakcji bez rozpuszczalników organicznych.',
            'Wspiera rozwój mózgu u szczeniąt i kociąt (DHA).',
          ],
        },
        {
          name: 'Dog Crunch: kurczak z wątróbką',
          description: 'Naturalne przysmaki dla psów. Skład: suszone mięso kurczaka (łatwo przyswajalne białko zwierzęce dla silnych mięśni), suszona wątroba kurczaka (witaminy z grupy B i A dla energii i wzroku), zboża (dłuższe uczucie sytości i prawidłowe trawienie), tokoferol (witamina E) jako przeciwutleniacz. Tylko delikatnie suszone składniki, bez zbędnej chemii.',
          benefits: [
            'Mięsny duet: wysoka zawartość naturalnego białka i żelaza.',
            'Chrupiąca tekstura mechanicznie usuwa osad z zębów.',
            'Naturalne wsparcie skóry, sierści i odporności.',
            'Czysty skład.',
          ],
          usageList: [
            'Podczas treningu jako nagroda za wykonaną komendę.',
            'Jako wyraz miłości w ciągu dnia.',
            'Aby zająć psa, gdy musisz zająć się własnymi sprawami.',
          ],
        },
      ],
    },
  ],
};
