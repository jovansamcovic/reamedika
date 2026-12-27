import type { Clinic } from "./types";

/** Ordinacije sa reamedika.rs (25. 12. 2026). Ulaze u bazu kroz `npm run seed`.
 * Tačke su sa OpenStreetMap-a; za Podgoricu je sredina ulice, tačan broj treba potvrditi. */
export const CLINICS: Clinic[] = [
  {
    name: "Beograd, TC Galerija",
    city: "Beograd",
    country: "RS",
    address: "Bulevar Vudroa Vilsona 12, II sprat",
    hours: "Svakog dana 10–22 h",
    surgery: "talk",
    phone: "+381 64 4455 600",
    position: { lat: 44.8029, lng: 20.446 },
  },
  {
    name: "Beograd, Voždovac",
    city: "Beograd",
    country: "RS",
    address: "Milovana Marinkovića 23",
    hours: "Pon–pet 9–21 h, sub 9–15 h",
    surgery: "full",
    phone: "+381 69 445 5601",
    position: { lat: 44.78183, lng: 20.4686 },
  },
  {
    name: "Novi Sad",
    city: "Novi Sad",
    country: "RS",
    address: "Kosovska 7b",
    hours: "Pon–pet 10–20 h, sub 9–15 h",
    surgery: "talk",
    phone: "+381 64 1105 020",
    position: { lat: 45.25897, lng: 19.84907 },
  },
  {
    name: "Podgorica",
    city: "Podgorica",
    country: "ME",
    address: "Branka Miljkovića 26",
    hours: "Uto–sub 10–18 h",
    surgery: "ask",
    phone: "+382 69 879 999",
    position: { lat: 42.42774, lng: 19.24693 },
  },
];
