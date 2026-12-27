/** Šta ordinacija nudi za hirurgiju: pregled i operacije, samo razgovor, ili pitati telefonom. */
export type ClinicSurgery = "full" | "talk" | "ask";

export type Clinic = {
  /** Kako se ordinacija zove na sajtu: „Beograd, TC Galerija“. */
  name: string;
  city: string;
  /** Oznaka države za Google: RS, ME. */
  country: string;
  address: string;
  hours: string;
  surgery: ClinicSurgery;
  phone: string;
  /** Tačka na mapi; bez nje se prikazuje samo adresa i link ka Google mapama. */
  position: { lat: number; lng: number } | null;
};
