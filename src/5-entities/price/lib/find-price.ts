import type { PriceGroup } from "../model/types";

/** Cena stavke po tačnom nazivu, da tekst na sajtu uvek prati cenovnik. */
export const findPrice = (groups: PriceGroup[], label: string): string | undefined =>
  groups.flatMap((group) => group.items).find((item) => item.label === label)?.price;

export const EXAM = "Lekarski pregled";
export const SPECIALIST_EXAM = "Specijalistički pregled";
export const PREOPERATIVE_EXAM = "Preoperativni konsultativni pregled";
