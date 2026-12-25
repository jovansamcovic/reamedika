export type Course = { id: string; name: string; lead: string; topics: string[] };

/** Edukacije za lekare i stomatologe, po stranicama reamedika.rs/edukacije. */
export const COURSES: Course[] = [
  {
    id: "botulinski-toksin",
    name: "Botulinski toksin",
    lead: "Posle kursa polaznik samostalno radi estetske tretmane botulinskim toksinom.",
    topics: [
      "Poreklo, način delovanja i primena u klinici i estetici",
      "Registrovani preparati, razblaživanje, jedinice i izbor šprica",
      "Anatomija mišića i tačke injektovanja po regijama, u teoriji i praksi",
      "Kome tretman odgovara, a kome ne, i saveti za posle",
      "Komplikacije: kako se izbegavaju i rešavaju",
    ],
  },
  {
    id: "dermalni-fileri",
    name: "Dermalni fileri",
    lead: "Dve celine: hijaluronski fileri i kolagen stimulatori.",
    topics: [
      "Anatomija potrebna za procenu i sigurnu aplikaciju",
      "Indikacije i kontraindikacije, apsolutne i relativne",
      "Tehnike rada iglom i kanilom, vektori aplikacije",
      "Kolagen stimulatori: trenutna korekcija i volumen koji se gradi vremenom",
      "Rane i kasne komplikacije i njihovo lečenje",
      "Topikalna i infiltraciona anestezija",
    ],
  },
  {
    id: "mezoterapija",
    name: "Mezoterapija",
    lead: "Često prvi kurs za kolege koje ulaze u estetsku medicinu.",
    topics: [
      "Slojevi kože i dubina rada na različitim regijama",
      "Preparati, njihova uloga i mešanje",
      "Tehnike injektovanja i protokoli",
      "Izbor preparata prema problemu i tipu kože",
      "Kombinovanje sa drugim tretmanima, kontraindikacije i komplikacije",
    ],
  },
  {
    id: "prp",
    name: "PRP i Cellular Matrix",
    lead: "Plazma bogata trombocitima iz krvi pacijenta, sama ili uz hijaluronsku kiselinu.",
    topics: [
      "Priprema preparata, sastav i delovanje na kožu",
      "Regije, protokol i tehnike, sa vežbom na modelima",
      "Razlike između PRP-a i Cellular Matrix-a",
      "Kako pacijentu objasniti tok, negu kod kuće i ponavljanje",
      "Indikacije, kontraindikacije i komplikacije",
    ],
  },
  {
    id: "hemijski-pilinzi",
    name: "Hemijski pilinzi",
    lead: "Površinski, srednje duboki i duboki pilinzi, i kiseline koje se za njih koriste.",
    topics: [
      "Dokle koji piling dopire i ko sme da ga radi",
      "Kiseline i koncentracije: glikolna, mlečna, salicilna, TCA, fenol i druge",
      "Tok rada i faze kroz koje koža prolazi",
      "Nega kod kuće, komplikacije i kako ih sprečiti",
    ],
  },
  {
    id: "suspenzione-niti",
    name: "Suspenzione niti",
    lead: "Nehirurški lifting lica i vrata nitima, uz video i rad na pacijentima.",
    topics: [
      "Razlika između PDO mezoniti i suspenzionih niti",
      "Izbor pacijenta i broj niti prema stanju kože",
      "Vektori, rad iglom i kanilom, anestezija",
      "Kombinovanje sa drugim tretmanima",
      "Normalne reakcije tkiva, komplikacije i kontrola",
    ],
  },
];
