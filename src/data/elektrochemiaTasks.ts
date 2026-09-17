export type ElektrochemiaTask = {
  id: number;
  numer: string;
  polecenie: string;
  tresc: string;
  podpolecenia?: string[];
  rozwiazanie: string;
  punkty: number;
};

// Zadania maturalne (poziom rozszerzony) z działu Elektrochemia, opracowane
// w oparciu o typy zadań i wymagania egzaminacyjne CKE (ogniwa galwaniczne,
// szereg elektrochemiczny, elektroliza, prawo Faradaya).
export const elektrochemiaTasks: ElektrochemiaTask[] = [
  {
    id: 1,
    numer: "Zadanie 1.",
    polecenie: "Ogniwo galwaniczne",
    tresc:
      "Zbudowano ogniwo galwaniczne z półogniwa cynkowego (płytka cynkowa zanurzona w roztworze ZnSO₄ o stężeniu 1 mol/dm³) oraz półogniwa miedziowego (płytka miedziowa zanurzona w roztworze CuSO₄ o stężeniu 1 mol/dm³), połączonych kluczem elektrolitycznym. Standardowe potencjały redukcyjne wynoszą: E°(Zn²⁺/Zn) = −0,76 V, E°(Cu²⁺/Cu) = +0,34 V.",
    podpolecenia: [
      "Napisz schemat tego ogniwa, stosując przyjętą konwencję zapisu (anoda | roztwór || roztwór | katoda).",
      "Napisz równania reakcji zachodzących na anodzie i katodzie oraz sumaryczne równanie reakcji w ogniwie.",
      "Oblicz siłę elektromotoryczną (SEM) ogniwa w warunkach standardowych.",
    ],
    rozwiazanie:
      "a) Zn | ZnSO₄ (1 mol/dm³) || CuSO₄ (1 mol/dm³) | Cu\n" +
      "b) Anoda (utlenianie): Zn → Zn²⁺ + 2e⁻\n" +
      "   Katoda (redukcja): Cu²⁺ + 2e⁻ → Cu\n" +
      "   Reakcja sumaryczna: Zn + Cu²⁺ → Zn²⁺ + Cu\n" +
      "c) SEM = E°(katoda) − E°(anoda) = E°(Cu²⁺/Cu) − E°(Zn²⁺/Zn) = 0,34 V − (−0,76 V) = 1,10 V",
    punkty: 4,
  },
  {
    id: 2,
    numer: "Zadanie 2.",
    polecenie: "Szereg elektrochemiczny metali",
    tresc:
      "Dane są standardowe potencjały redukcyjne: E°(Ag⁺/Ag) = +0,80 V, E°(Fe²⁺/Fe) = −0,44 V, E°(Pb²⁺/Pb) = −0,13 V, E°(Mg²⁺/Mg) = −2,37 V.",
    podpolecenia: [
      "Uszereguj podane metale według rosnącej aktywności redoks (malejącej zdolności do bycia utlenianym pomiń — uporządkuj od najsłabszego do najsilniejszego reduktora).",
      "Wskaż, które z podanych metali roztworzą się w rozcieńczonym roztworze kwasu solnego, wydzielając wodór, a które nie.",
      "Napisz równanie reakcji, jaka zajdzie po zanurzeniu blaszki magnezowej w roztworze siarczanu(VI) żelaza(II), jeśli reakcja jest możliwa.",
    ],
    rozwiazanie:
      "a) Od najsłabszego do najsilniejszego reduktora (rosnąca skłonność do utleniania, malejący E°): Ag < Pb < Fe < Mg\n" +
      "   (kolejność E°: Ag +0,80 V > Pb −0,13 V > Fe −0,44 V > Mg −2,37 V)\n" +
      "b) Metale o E° < 0 (potencjał niższy niż dla pary 2H⁺/H₂, E° = 0,00 V) wypierają wodór z rozcieńczonego HCl: Fe, Pb, Mg — roztworzą się z wydzieleniem H₂.\n" +
      "   Ag (E° > 0) nie reaguje z rozcieńczonym HCl.\n" +
      "c) Mg jest silniejszym reduktorem niż Fe (E°(Mg²⁺/Mg) < E°(Fe²⁺/Fe)), więc reakcja zachodzi:\n" +
      "   Mg + FeSO₄ → MgSO₄ + Fe",
    punkty: 4,
  },
  {
    id: 3,
    numer: "Zadanie 3.",
    polecenie: "Elektroliza roztworu CuSO₄",
    tresc:
      "Przez roztwór siarczanu(VI) miedzi(II) prowadzono elektrolizę z elektrodami platynowymi (obojętnymi) przez określony czas, stosując prąd o natężeniu 2 A.",
    podpolecenia: [
      "Napisz równania procesów zachodzących na katodzie i anodzie.",
      "Oblicz masę miedzi wydzielonej na katodzie w czasie 1 godziny (3600 s) elektrolizy. Przyjmij stałą Faradaya F = 96 500 C/mol, M(Cu) = 63,5 g/mol.",
    ],
    rozwiazanie:
      "a) Katoda (redukcja): Cu²⁺ + 2e⁻ → Cu\n" +
      "   Anoda (utlenianie, elektroda obojętna, roztwór zawiera jony SO₄²⁻ i H₂O): 2H₂O → O₂ + 4H⁺ + 4e⁻\n" +
      "b) Ładunek: Q = I · t = 2 A · 3600 s = 7200 C\n" +
      "   Liczba moli elektronów: n(e⁻) = Q / F = 7200 / 96 500 ≈ 0,0746 mol\n" +
      "   Na 1 mol Cu potrzeba 2 mol e⁻, więc n(Cu) = n(e⁻) / 2 ≈ 0,0373 mol\n" +
      "   m(Cu) = n · M = 0,0373 mol · 63,5 g/mol ≈ 2,37 g",
    punkty: 5,
  },
  {
    id: 4,
    numer: "Zadanie 4.",
    polecenie: "Elektroliza wodnego roztworu NaCl",
    tresc:
      "Prowadzono elektrolizę wodnego roztworu chlorku sodu (stężonego) z elektrodami węglowymi (obojętnymi).",
    podpolecenia: [
      "Napisz równania reakcji zachodzących na katodzie i na anodzie.",
      "Podaj nazwę produktu przemysłowego otrzymywanego tą metodą, który zawiera trzy istotne substancje powstające w tym procesie.",
    ],
    rozwiazanie:
      "a) Katoda (redukcja wody, bo Na⁺ nie redukuje się w roztworze wodnym): 2H₂O + 2e⁻ → H₂ + 2OH⁻\n" +
      "   Anoda (utlenianie jonów chlorkowych, uprzywilejowane nad utlenianiem wody): 2Cl⁻ → Cl₂ + 2e⁻\n" +
      "b) Jest to metoda chloroalkaliczna — produktami są: wodór (H₂) na katodzie, chlor (Cl₂) na anodzie oraz wodorotlenek sodu (NaOH) pozostający w roztworze (Na⁺ + OH⁻).",
    punkty: 3,
  },
  {
    id: 5,
    numer: "Zadanie 5.",
    polecenie: "Ogniwo stężeniowe i przewidywanie kierunku reakcji",
    tresc:
      "Zbudowano ogniwo z dwóch półogniw srebrowych: Ag | AgNO₃ (0,001 mol/dm³) oraz Ag | AgNO₃ (1 mol/dm³), połączonych kluczem elektrolitycznym.",
    podpolecenia: [
      "Wyjaśnij, dlaczego takie ogniwo (o jednakowych elektrodach, ale różnych stężeniach elektrolitu) generuje niezerową SEM.",
      "Wskaż, które półogniwo będzie katodą, a które anodą, i uzasadnij odpowiedź.",
    ],
    rozwiazanie:
      "a) Zgodnie z równaniem Nernsta potencjał półogniwa zależy od stężenia jonów metalu w roztworze. Różnica stężeń Ag⁺ powoduje różnicę potencjałów między półogniwami, mimo identycznego materiału elektrod — układ dąży do wyrównania stężeń.\n" +
      "b) Półogniwo o wyższym stężeniu Ag⁺ (1 mol/dm³) ma wyższy potencjał redukcyjny, więc będzie katodą (zachodzi na niej redukcja: Ag⁺ + e⁻ → Ag, stężenie Ag⁺ maleje).\n" +
      "   Półogniwo rozcieńczone (0,001 mol/dm³) będzie anodą (zachodzi utlenianie: Ag → Ag⁺ + e⁻, stężenie Ag⁺ rośnie) — układ dąży do wyrównania stężeń jonów w obu naczyniach.",
    punkty: 4,
  },
];
