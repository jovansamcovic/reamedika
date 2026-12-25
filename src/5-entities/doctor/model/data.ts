import type { Doctor } from "./types";

/** Lekari sa reamedika.rs (25. 12. 2026). Ulaze u bazu kroz `npm run seed`. */
export const DOCTORS: Doctor[] = [
  { name: "Doc. dr Kristina Davidović", specialty: "radiologija, osnivačica" },
  { name: "Spec. dr Aleksandra Bugarski Aranitović", specialty: "plastična hirurgija" },
  { name: "Ass. dr Uroš Radivojčević", specialty: "plastična hirurgija" },
  { name: "Spec. dr Barbara-Luna Vukić", specialty: "dermatovenerologija" },
  { name: "Spec. dr Mila Bogosavljević", specialty: "dermatovenerologija" },
  { name: "Spec. dr Jelena Malenković", specialty: "radioterapija, specijalizacija iz plastične hirurgije" },
  { name: "Dr Nataša Milošević", specialty: "specijalizacija iz dermatovenerologije" },
  { name: "Dr Luka Joksimović", specialty: "specijalizacija iz plastične hirurgije" },
  { name: "Dr Andrea Jovović", specialty: "specijalizacija iz plastične hirurgije" },
  { name: "Dr Uglješa Vuković", specialty: "specijalizacija iz plastične hirurgije" },
];
