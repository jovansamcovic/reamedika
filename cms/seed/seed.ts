/**
 * Početni sadržaj (procedure, cenovnik, lekari, ordinacije) u bazu: `npm run seed`, a na Vercelu
 * se pokreće sam posle migracija. Puni samo kolekciju koja je potpuno prazna, pa izmene i brisanja
 * iz admina ostaju kakvi jesu.
 */
import config from "@payload-config";
import { getPayload } from "payload";

import { CLINICS } from "../../src/5-entities/clinic/model/data";
import { DOCTORS } from "../../src/5-entities/doctor/model/data";
import { PRICE_GROUPS } from "../../src/5-entities/price/model/data";
import { PROCEDURES } from "../../src/5-entities/procedure/model/data";
import type { Clinic, Procedure } from "../payload-types";

const payload = await getPayload({ config });
// Seed radi van Next-a, pa nema šta da osveži.
const context = { skipRevalidate: true };
const order = (index: number) => (index + 1) * 10;

type Slug = "procedures" | "price-groups" | "doctors" | "clinics";

const isEmpty = async (collection: Slug) => (await payload.count({ collection })).totalDocs === 0;

if (await isEmpty("procedures")) {
  for (const [index, item] of PROCEDURES.entries()) {
    const lines = (list: string[]) => list.map((text) => ({ text }));
    const data = { ...item, suitable: lines(item.suitable), unsuitable: lines(item.unsuitable), order: order(index), _status: "published" } as Omit<Procedure, "id" | "createdAt" | "updatedAt">;
    await payload.create({ collection: "procedures", data, context });
  }
}
if (await isEmpty("price-groups")) {
  for (const [index, item] of PRICE_GROUPS.entries()) {
    await payload.create({ collection: "price-groups", data: { ...item, order: order(index) }, context });
  }
}
if (await isEmpty("doctors")) {
  for (const [index, item] of DOCTORS.entries()) {
    await payload.create({ collection: "doctors", data: { ...item, order: order(index) }, context });
  }
}
if (await isEmpty("clinics")) {
  for (const [index, item] of CLINICS.entries()) {
    const { position, ...rest } = item;
    const coordinates = position ? `${position.lat}, ${position.lng}` : "";
    const data = { ...rest, coordinates, country: item.country as Clinic["country"], order: order(index) };
    await payload.create({ collection: "clinics", data, context });
  }
}

console.log("Početni sadržaj je u bazi.");
process.exit(0);
