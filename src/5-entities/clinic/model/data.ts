import type { Clinic } from "./types";

/** Ordinacije sa reamedika.rs (25. 12. 2026). Ulaze u bazu kroz `npm run seed`. */
export const CLINICS: Clinic[] = [
  {
    name: "Beograd, TC Galerija",
    city: "Beograd",
    country: "RS",
    address: "Bulevar Vudroa Vilsona 12, II sprat",
    hours: "Svakog dana 10–22 h",
    phone: "+381 64 4455 600",
  },
  {
    name: "Beograd, Voždovac",
    city: "Beograd",
    country: "RS",
    address: "Milovana Marinkovića 23",
    hours: "Pon–pet 9–21 h, sub 9–15 h",
    phone: "+381 69 445 5601",
  },
  {
    name: "Novi Sad",
    city: "Novi Sad",
    country: "RS",
    address: "Kosovska 7b",
    hours: "Pon–pet 10–20 h, sub 9–15 h",
    phone: "+381 64 1105 020",
  },
  {
    name: "Podgorica",
    city: "Podgorica",
    country: "ME",
    address: "Branka Miljkovića 26",
    hours: "Uto–sub 10–18 h",
    phone: "+382 69 879 999",
  },
];
