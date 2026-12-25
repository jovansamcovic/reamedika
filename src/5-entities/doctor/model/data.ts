import type { Doctor } from "./types";

const PROFILE = "https://reamedika.rs/o-nama";

/** Lekari sa reamedika.rs (25. 12. 2026). Ulaze u bazu kroz `npm run seed`. */
export const DOCTORS: Omit<Doctor, "photo">[] = [
  { name: "Doc. dr Kristina Davidović", specialty: "osnivačica, specijalista radiologije", profileUrl: `${PROFILE}/kristina-davidovic/` },
  { name: "Spec. dr Aleksandra Bugarski Aranitović", specialty: "specijalista plastične hirurgije", profileUrl: `${PROFILE}/aleksandra-bugarski/` },
  { name: "Ass. dr Uroš Radivojčević", specialty: "specijalista plastične hirurgije", profileUrl: `${PROFILE}/uros-radivojcevic/` },
  { name: "Spec. dr Barbara-Luna Vukić", specialty: "specijalista dermatovenerologije", profileUrl: `${PROFILE}/dr-barbara-luna-blagojevic/` },
  { name: "Spec. dr Mila Bogosavljević", specialty: "specijalista dermatovenerologije", profileUrl: `${PROFILE}/dr-mila-bogosavljevic/` },
  { name: "Spec. dr Jelena Malenković", specialty: "specijalista radioterapije, na specijalizaciji iz plastične hirurgije", profileUrl: `${PROFILE}/dr-jelena-trivkovic/` },
  { name: "Dr Nataša Milošević", specialty: "na specijalizaciji iz dermatovenerologije", profileUrl: `${PROFILE}/natasa-milosevic/` },
  { name: "Dr Luka Joksimović", specialty: "na specijalizaciji iz plastične hirurgije", profileUrl: `${PROFILE}/dr-luka-joksimovic/` },
  { name: "Dr Andrea Jovović", specialty: "na specijalizaciji iz plastične hirurgije", profileUrl: `${PROFILE}/dr-andrea-jovovic/` },
  { name: "Dr Uglješa Vuković", specialty: "na specijalizaciji iz plastične hirurgije", profileUrl: `${PROFILE}/dr-ugljesa-vukovic/` },
];
