const SITE_CONFIG = {
  server: {
    name: "ALL IN SMP",
    edition: "Edycja I",
    ip: "play.allinsmp.pl",
    version: "Java Edition 1.21.x – 26.1.2 (Non-Premium / Premium)",
    engine: "Purpur",
    discordUrl: "https://discord.gg/twoj-link",
    heroTagline: "Bezwzględny LifeSteal, wojny klanów i walka o przetrwanie. Postaw wszystko na jedną kartę.",
    mockOnline: { current: 48, max: 100 }
  },

  mechanics: [
    {
      id: "lifesteal",
      title: "Mechanika LifeSteal",
      subtitle: "LifeStealZ",
      description: "Każde zabójstwo gracza kradnie mu serce i dodaje je do Twojej puli. Utrata wszystkich serc skutkuje banem, dopóki nie zostaniesz wskrzeszony przez sojusznika.",
      icon: "heart-pulse",
      badge: "Główny tryb"
    },
    {
      id: "clans",
      title: "System Klanów",
      subtitle: "ClansLite",
      description: "Twórz potężne organizacje, zawieraj sojusze, tocz krwawe wojny o dominację, korzystaj z komendy /clan pvp oraz zabezpieczaj cenne skrzynie przed wrogami.",
      icon: "shield-crossed",
      badge: "PvP & Współpraca"
    },
    {
      id: "economy",
      title: "Ekonomia i Start",
      subtitle: "Ułatwienia startowe",
      description: "Szybki start dzięki komendom /rtp, /kit miesko, /home oraz dostęp do przenośnego enderchesta, który ułatwia zarządzanie ekwipunkiem w terenie.",
      icon: "coins",
      badge: "Wygoda"
    },
    {
      id: "recipes",
      title: "Niestandardowe Receptury",
      subtitle: "Custom Recipes",
      description: "Pełne wsparcie dla modyfikacji JEI/REI bezpośrednio na serwerze. Craftuj własne serca, przedmioty odrodzenia oraz unikalne narzędzia.",
      icon: "hammer",
      badge: "Crafting"
    }
  ],

  ranks: [
    {
      id: "vip",
      name: "VIP",
      popular: false,
      price: "19.99 zł",
      duration: "30 dni / Cała edycja",
      prefix: "[VIP]",
      colorTheme: "blue",
      features: {
        time: "30 dni / Cała edycja",
        prefix: "[VIP]",
        kits: "/kit vip + /kit miesko",
        homes: "3 domy",
        enderchest: "Brak / Cooldown",
        commands: "/hat, /gamma",
        slotReservation: "Tak",
        startingHearts: "+1 serce",
        price: "19.99 zł"
      }
    },
    {
      id: "svip",
      name: "SVIP",
      popular: true,
      price: "34.99 zł",
      duration: "30 dni / Cała edycja",
      prefix: "[SVIP]",
      colorTheme: "gold",
      features: {
        time: "30 dni / Cała edycja",
        prefix: "[SVIP]",
        kits: "/kit svip + /kit vip + /kit miesko",
        homes: "5 domów",
        enderchest: "Tak (bez limitu)",
        commands: "/gamma, /feed, /tpa bez czekania",
        slotReservation: "Tak",
        startingHearts: "+2 serca",
        price: "34.99 zł"
      }
    },
    {
      id: "sponsor",
      name: "SPONSOR / ALL-IN",
      popular: false,
      price: "59.99 zł",
      duration: "Cała edycja",
      prefix: "[ALL-IN]",
      colorTheme: "purple",
      features: {
        time: "Cała edycja",
        prefix: "[ALL-IN]",
        kits: "Wszystkie kity + unikalny /kit allin",
        homes: "10 domów",
        enderchest: "Tak + /workbench",
        commands: "/heal (z cooldownem), /repair, kolorowy czat",
        slotReservation: "Tak (priorytet wejścia)",
        startingHearts: "+3 serca",
        price: "59.99 zł"
      }
    }
  ],

  shopItems: [
    {
      id: "heart_1",
      name: "Pakiet +1 Serce",
      category: "Serce",
      price: "6.99 zł",
      description: "Jednorazowo dodaje 1 dodatkowe serce do Twojego paska zdrowia.",
      badge: "Popularne"
    },
    {
      id: "heart_3",
      name: "Pakiet +3 Serca",
      category: "Serce",
      price: "17.99 zł",
      description: "Zyskaj przewagę w walce dzięki trzem dodatkowym sercom.",
      badge: "Zestaw"
    },
    {
      id: "heart_5",
      name: "Pakiet +5 Serc",
      category: "Serce",
      price: "27.99 zł",
      description: "Maksymalny zastrzyk zdrowia na start lub do trudnych walk klanowych.",
      badge: "Najlepszy wybór"
    },
    {
      id: "revive_beacon",
      name: "Beacon Odrodzenia",
      category: "Usługi LifeStealZ",
      price: "14.99 zł",
      description: "Przedmiot umożliwiający natychmiastowe wskrzeszenie zbanowanego gracza.",
      badge: "Ratunek"
    },
    {
      id: "unban_package",
      name: "Unban + Pakiet Startowy",
      category: "Usługi LifeStealZ",
      price: "24.99 zł",
      description: "Odbanowanie konta po utracie wszystkich serc wraz z pakietem startowym 3 serc.",
      badge: "Unban"
    },
    {
      id: "key_normal",
      name: "Klucz: Zwykły (x1)",
      category: "Klucze",
      price: "4.99 zł",
      description: "Klucz do standardowej skrzyni z nagrodami na /spawn.",
      badge: "Skrzynie"
    },
    {
      id: "key_rare",
      name: "Klucz: Rzadki (x1)",
      category: "Klucze",
      price: "9.99 zł",
      description: "Klucz do rzadkiej skrzyni z lepszym ekwipunkiem na /spawn.",
      badge: "Skrzynie"
    },
    {
      id: "key_legendary",
      name: "Klucz: Legendarny (x1)",
      category: "Klucze",
      price: "19.99 zł",
      description: "Klucz do legendarnej skrzyni zawierającej najcenniejsze przedmioty.",
      badge: "Elita"
    },
    {
      id: "cosmetics_rename",
      name: "Zmiana Nicku / Dodatek Kosmetyczny",
      category: "Kosmetyki",
      price: "12.99 zł",
      description: "Usługa zmiany nicku na serwerze z zachowaniem statystyk lub paczka efektów.",
      badge: "Styl"
    }
  ],

  howToPlay: [
    {
      step: 1,
      title: "Uruchom Minecraft 1.21",
      description: "Włącz grę w wersji Java Edition 1.21.x – 26.1.2. Serwer w pełni wspiera zarówno konta Premium, jak i Non-Premium."
    },
    {
      step: 2,
      title: "Dodaj adres serwera",
      description: "W zakładce Multiplayer kliknij 'Dodaj serwer' i wpisz adres IP: play.allinsmp.pl."
    },
    {
      step: 3,
      title: "Zarejestruj się",
      description: "Po wejściu na serwer wpisz na czacie komendę rejestracji: /register <haslo> <haslo> (system AuthMe)."
    },
    {
      step: 4,
      title: "Wylosuj pozycję /rtp",
      description: "Użyj komendy /rtp, aby bezpiecznie oddalić się od spawnu, zebrać pierwsze zasoby i założyć ukrytą bazę."
    },
    {
      step: 5,
      title: "Zainstaluj JEI/REI",
      description: "Opcjonalnie skorzystaj z paczki modyfikacji oraz wsparcia JEIServerProxy, aby łatwo sprawdzać niestandardowe receptury serca i crafting."
    }
  ],

  rules: [
    {
      id: 1,
      title: "Zakaz cheatów i niedozwolonych modyfikacji",
      description: "Używanie niedozwolonych wspomagaczy (X-ray, killaura, macro itp.) jest wykrywane przez zaawansowany antycheat GrimAC i skutkuje natychmiastowym banem permanentnym."
    },
    {
      id: 2,
      title: "Zakaz alt-farmingu serc",
      description: "Zabijanie podstawionych kont (altów) w celu sztucznego nabijania serc lub statystyk jest surowo zabronione i karane resetem konta."
    },
    {
      id: 3,
      title: "AntyLogout (PvPManager)",
      description: "Wychodzenie z gry podczas walki (anty-logout) powoduje automatyczną natychmiastową śmierć postaci oraz utratę serca na rzecz przeciwnika."
    },
    {
      id: 4,
      title: "Kultura osobista na czacie",
      description: "Obrażanie graczy, spam, flood, toksyczne zachowania oraz reklama innych serwerów są zakazane. Dbajmy o dobrą atmosferę."
    },
    {
      id: 5,
      title: "Zasady klanowe i limit sojuszy",
      description: "Obowiązuje limit graczy w klanie oraz maksymalna liczba sojuszy określona w /clan info. Grieferstwo wewnątrz sojuszu na własną odpowiedzialność, ale oszustwa regulaminowe będą tępione."
    }
  ],

  staff: [
    {
      nick: "KacperOS",
      role: "Właściciel",
      roleColor: "#ff3344"
    },
    {
      nick: "xNexos",
      role: "Właściciel",
      roleColor: "#ff3344"
    },
    {
      nick: "Blaze_PL",
      role: "Developer",
      roleColor: "#33bbff"
    },
    {
      nick: "Valkyrie",
      role: "Administrator",
      roleColor: "#33ff77"
    },
    {
      nick: "KrolJulian",
      role: "Moderator",
      roleColor: "#ffbb33"
    },
    {
      nick: "ZelaznyWilk",
      role: "KidMod",
      roleColor: "#bb66ff"
    }
  ],

  rankings: {
    hearts: [
      { rank: 1, name: "KacperOS", value: "32 serca" },
      { rank: 2, name: "xNexos", value: "28 serc" },
      { rank: 3, name: "Shadow_Mage", value: "24 serca" },
      { rank: 4, name: "Valkyrie", value: "22 serca" },
      { rank: 5, name: "PixelBoy", value: "20 serc" },
      { rank: 6, name: "SkilledPVP", value: "19 serc" },
      { rank: 7, name: "NightWolf", value: "18 serc" },
      { rank: 8, name: "MrocznyElf", value: "17 serc" },
      { rank: 9, name: "KrolJulian", value: "16 serc" },
      { rank: 10, name: "BuilderPro", value: "15 serc" }
    ],
    kills: [
      { rank: 1, name: "Shadow_Mage", value: "412 killi" },
      { rank: 2, name: "SkilledPVP", value: "389 killi" },
      { rank: 3, name: "KacperOS", value: "345 killi" },
      { rank: 4, name: "xNexos", value: "310 killi" },
      { rank: 5, name: "Valkyrie", value: "287 killi" },
      { rank: 6, name: "NightWolf", value: "254 killi" },
      { rank: 7, name: "PixelBoy", value: "230 killi" },
      { rank: 8, name: "ZelaznyWilk", value: "198 killi" },
      { rank: 9, name: "MrocznyElf", value: "185 killi" },
      { rank: 10, name: "KrolJulian", value: "162 kille" }
    ],
    clans: [
      { rank: 1, name: "EXODUS", value: "Top 1 (14,250 pkt)" },
      { rank: 2, name: "NIGHT", value: "Top 2 (11,800 pkt)" },
      { rank: 3, name: "VALOR", value: "Top 3 (9,940 pkt)" },
      { rank: 4, name: "PANDEMIA", value: "Top 4 (8,120 pkt)" },
      { rank: 5, name: "APEX", value: "Top 5 (7,450 pkt)" }
    ]
  },

  legal: {
    operator: {
      companyName: "ALL IN SMP Sp. z o.o.",
      address: "ul. Przykładowa 12/3, 00-001 Warszawa",
      nip: "NIP: 123-456-78-90",
      regon: "REGON: 123456789",
      email: "kontakt@allinsmp.pl"
    },
    shopTerms: {
      summary: "Zakupy w ItemShopie mają charakter wsparcia rozwoju serwera ALL IN SMP. Zgodnie z przepisami prawa, ze względu na dostarczanie treści cyfrowych nieprefabrykowanych dostarczanych natychmiast po opłaceniu zamówienia, prawo odstąpienia od umowy po pobraniu/dostarczeniu usługi jest wyłączone. Wszelkie reklamacje należy zgłaszać na adres e-mail wsparcia w terminie 14 dni od wystąpienia problemu."
    },
    privacyPolicy: {
      summary: "Administratorem danych osobowych graczy jest operator serwera ALL IN SMP. Dane (adres e-mail, IP, nick w grze) są przetwarzane wyłącznie w celu realizacji zamówień w ItemShopie, obsługi konta gracza oraz zapewnienia bezpieczeństwa na serwerze zgodnie z RODO."
    }
  }
};
