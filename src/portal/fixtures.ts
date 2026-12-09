import type { PortalClient, PortalDocumentPart, PortalMaterial, ScheduleRow } from "./types";

/** Wzorzec układu. To nie są rekordy klientów i nie pochodzą z makiet landingów. */

export const sampleClients: PortalClient[] = [
  {
    id: "wzorzec",
    name: "Portal wzorcowy",
    mark: "PW",
    keeper: "opiekun z rekordu",
    materials: 6,
    waiting: "1 do akceptacji",
    lastChange: "02.12 dokument",
    host: "wzorzec.fivebees.pl",
  },
  {
    id: "drugi",
    name: "Drugi portal",
    mark: "DP",
    keeper: "opiekun z rekordu",
    materials: 2,
    waiting: "0 decyzji",
    lastChange: "18.11 strona",
    host: "drugi.fivebees.pl",
  },
];

export const sampleMaterials: PortalMaterial[] = [
  {
    id: "oferta",
    group: "oferty",
    type: "oferta",
    title: "oferta roczna",
    description: "Zakres prac, harmonogram i warunki. Treść siedzi w rekordzie dokumentu.",
    status: "do akceptacji",
    statusKind: "",
    meta: "8 części · 02.12",
  },
  {
    id: "radar",
    group: "narzędzia",
    type: "narzędzie · automatyzacja",
    title: "narzędzie operacyjne",
    description: "Widok narzędzia podpięty pod dane tenanta. Katalog pokazuje samą ramę.",
    status: "dane z rekordu",
    statusKind: "live",
    meta: "liczba z rekordu",
  },
  {
    id: "zrodla",
    group: "narzędzia",
    type: "narzędzie · wyszukiwarka",
    title: "wyszukiwarka materiałów",
    description: "Lista albo kafle. Źródła przychodzą z rejestru, nie z makiety.",
    status: "dane z rekordu",
    statusKind: "live",
    meta: "karty z rejestru",
  },
  {
    id: "raport",
    group: "raporty",
    type: "raport · mailing",
    title: "raport okresowy",
    description: "Wynik za wybrany zakres, z porównaniem poprzedniego okresu.",
    status: "aktualny",
    statusKind: "done",
    meta: "13.11",
  },
  {
    id: "audyt",
    group: "raporty",
    type: "raport · audyt",
    title: "audyt strony",
    description: "Ustalenia, waga i zrzuty. Każde ustalenie jest rekordem, nie tekstem z prototypu.",
    status: "zamknięty",
    statusKind: "done",
    meta: "27.08",
  },
  {
    id: "podglad",
    group: "projekty",
    type: "projekt · podgląd",
    title: "podgląd strony",
    description: "Tu ładuje się oryginał strony. Makieta HTML z prototypu nie wchodzi do danych.",
    status: "do akceptacji",
    statusKind: "",
    meta: "wersja z rekordu",
  },
  {
    id: "bank",
    group: "treści",
    type: "treści",
    title: "bank materiałów",
    description: "Pomysły, status i decyzja klienta. Komentarze są wątkiem przy wpisie.",
    status: "w toku",
    statusKind: "",
    meta: "wpisy z rekordu",
  },
];

export const sampleParts: PortalDocumentPart[] = [
  { id: "kontekst", title: "kontekst" },
  { id: "cele", title: "cele" },
  { id: "zakres", title: "zakres prac" },
  { id: "harmonogram", title: "harmonogram" },
  { id: "zespol", title: "zespół" },
  { id: "wycena", title: "wycena" },
  { id: "warunki", title: "warunki" },
  { id: "kroki", title: "następne kroki" },
];

export const sampleSchedule = {
  from: "2027-01-04",
  to: "2027-06-30",
  rows: [
    { title: "warsztat", who: "studio i klient", span: { start: "2027-01-04", end: "2027-01-08" }, withClient: true },
    { title: "plan prac", who: "studio", span: { start: "2027-01-11", end: "2027-01-22" } },
    { title: "akceptacja planu", who: "klient", milestones: ["2027-01-25"], withClient: true },
    {
      title: "dni pracy w terenie",
      who: "studio",
      span: { start: "2027-01-27", end: "2027-01-28" },
      more: [
        { start: "2027-03-10", end: "2027-03-11" },
        { start: "2027-05-12", end: "2027-05-13" },
      ],
    },
    { title: "rytm stały", who: "studio", span: { start: "2027-02-01", end: "2027-06-30" }, ongoing: true },
    { title: "kanał dodatkowy", who: "studio", span: { start: "2027-02-05", end: "2027-06-30" }, ongoing: true },
    { title: "raport miesięczny", who: "studio", milestones: ["2027-03-05", "2027-04-05", "2027-05-05", "2027-06-05"] },
    { title: "przegląd kwartalny", who: "studio i klient", milestones: ["2027-03-31", "2027-06-30"], withClient: true },
  ] satisfies ScheduleRow[],
};

export const waitingItems = [
  { id: "oferta", title: "zaakceptuj ofertę roczną", meta: "oferta · termin z rekordu" },
  { id: "podglad", title: "sprawdź podgląd strony", meta: "wersja z rekordu · uwagi w wątku" },
];
