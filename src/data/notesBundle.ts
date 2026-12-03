import type { NotesBundle, Testimonial } from "@/Utilities/NotesBundle";

const topics = [
  "Budowa atomu",
  "Budowa atomu i tworzenie cząsteczek",
  "Kształt cząsteczki i stopnie utlenienia",
  "Tlenki, wodorki i kwasy",
  "Wodorotlenki",
  "Kwasy, zasady i sole",
  "Reakcje redoks",
  "Chrom, mangan i inne pierwiastki",
  "Elektrochemia",
  "Stechiometria 1",
  "Stechiometria 2",
  "Stechiometria 3",
  "Roztwory (stężenia)",
  "Rozpuszczalność i rozdzielanie mieszanin",
  "Alkany",
  "Alkeny i alkiny",
  "Areny",
  "Alkohole i fenole",
  "Aldehydy i ketony",
  "Kwasy karboksylowe i estry",
  "Tłuszcze i mydła",
  "Aminy, amidy, aminokwasy i peptydy",
  "Izomeria optyczna i związki wielofunkcyjne",
  "Cukry",
  "Kinetyka i równowaga",
  "Reguła przekory i termochemia",
  "Dysocjacja elektrolityczna",
  "pH roztworu i bufory",
];

const testimonials: Testimonial[] = [
  {
    name: "Basia",
    detail: "matura 2026",
    text: "Notatki są naprawdę świetne! Wszystko jest dokładnie i przejrzyście wytłumaczone, a najważniejsze informacje są zebrane w jednym miejscu. Dzięki nim nauka chemii stała się dużo łatwiejsza i przyjemniejsza. Idealne przygotowanie do matury, zdecydowanie polecam!",
  },
  {
    name: "Amelia",
    detail: "matura 2025",
    text: "Bardzo polecam każdemu, kto przygotowuje się do matury z chemii! Notatki są pięknie opracowane, konkretne i zawierają mnóstwo przydatnych informacji. Ogromnym plusem jest to, że wszystko jest uporządkowane i łatwo znaleźć interesujące nas zagadnienie. Nauka z takich materiałów to czysta przyjemność!",
  },
  {
    name: "Kasia",
    detail: "matura 2024, 84%",
    text: "Miałam miesiąc do matury i nie wiedziałam jak zabrać się za powtórkę. Zaczęłam przerabiać podręczniki od pierwszej klasy, ale szło mega wolno. W notatkach Wero znalazłam wszystkie najważniejsze informacje i zdążyłam powtórzyć cały materiał.",
  },
  {
    name: "Michał",
    detail: "matura 2024, 82%",
    text: "Notatki są bardzo przejrzyste. Każdy temat na kilku stronach, bez lania wody. Szczególnie pomogły mi schematy reakcji w organice, które są dużo czytelniejsze niż w podręczniku. ;)",
  },
  {
    name: "Zosia",
    detail: "matura 2023, 91%",
    text: "Pół roku korepetycji u Wero dało mi więcej niż 4 lata nauki z moją tragiczną nauczycielką. Z notatkami nie rozstawałam się przed maturą aż do wejścia na salę. Dzięki Wero <3",
  },
];

export const notesBundle: NotesBundle = {
  id: "pakiet-notatek-chemia-matura",
  slug: "notatki",
  title: "Pakiet notatek maturalnych z chemii",
  shortDescription:
    "Kompletny zestaw 28 notatek PDF do matury rozszerzonej z chemii.",
  fullDescription:
    "Chemia na maturze rozszerzonej to ogrom materiału, ale da się go ogarnąć! Ten pakiet to 28 starannie opracowanych notatek z całego zakresu do matury, które zbierają wszystko, co ważne: teorię, reakcje, schematy i podsumowania. Bez szukania po podręcznikach, zeszytach i zbiorach zadań.",
  status: "coming_soon",
  price: 69,
  promoPrice: 49,
  priceLabel: "Jednorazowy zakup pakietu",
  notesCount: 28,
  formatLabel: "PDF",
  accessLabel: "Dostęp online po zakupie",
  updatesLabel: "Aktualizacje pakietu w cenie",
  features: [
    "28 notatek w jednej spójnej strukturze",
    "Materiał pod maturę rozszerzoną",
    "Przejrzyste podsumowania i schematy",
    "Wersja do druku i nauki na telefonie/tablecie",
  ],
  topics: topics.map((title, index) => ({ number: index + 1, title })),
  testimonials,
  previewSlides: [
    {
      id: "preview-01",
      title: "Budowa atomu",
      pdfPath: "/notes-preview/01_budowa_atomu_preview.pdf",
      pages: [
        { src: "/notes-preview/img/01_budowa_atomu-1.jpg" },
        { src: "/notes-preview/img/01_budowa_atomu-2.jpg" },
        { src: "/notes-preview/img/01_budowa_atomu-3.jpg", locked: true },
      ],
    },
    {
      id: "preview-05",
      title: "Wodorotlenki",
      pdfPath: "/notes-preview/05_wodorotlenki_preview.pdf",
      pages: [
        { src: "/notes-preview/img/05_wodorotlenki-1.jpg" },
        { src: "/notes-preview/img/05_wodorotlenki-2.jpg" },
        { src: "/notes-preview/img/05_wodorotlenki-3.jpg", locked: true },
      ],
    },
    {
      id: "preview-09",
      title: "Elektrochemia",
      pdfPath: "/notes-preview/09_elektrochemia_preview.pdf",
      pages: [
        { src: "/notes-preview/img/09_elektrochemia-1.jpg" },
        { src: "/notes-preview/img/09_elektrochemia-2.jpg" },
        { src: "/notes-preview/img/09_elektrochemia-3.jpg", locked: true },
      ],
    },
  ],
};

export async function getNotesBundle(): Promise<NotesBundle> {
  return Promise.resolve(notesBundle);
}
