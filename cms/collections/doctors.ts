import type { CollectionConfig } from "payload";

import { revalidateAfterChange, revalidateAfterDelete } from "../hooks/revalidate";
import { orderField } from "../lib/fields";

export const Doctors: CollectionConfig = {
  slug: "doctors",
  labels: { singular: "Lekar", plural: "Lekari" },
  admin: { useAsTitle: "name", defaultColumns: ["name", "specialty", "order"], group: "Sadržaj" },
  defaultSort: "order",
  access: { read: () => true },
  hooks: { afterChange: [revalidateAfterChange], afterDelete: [revalidateAfterDelete] },
  fields: [
    { name: "name", label: "Ime i titula", type: "text", required: true },
    { name: "specialty", label: "Specijalnost", type: "text", required: true },
    { name: "profileUrl", label: "Biografija (https://…)", type: "text", admin: { description: "Opciono. Bez adrese se link ne prikazuje." } },
    { name: "photo", label: "Portret", type: "upload", relationTo: "media", admin: { description: "Kvadratna fotografija na beloj pozadini. Dok je nema, koristi se početna, ako postoji." } },
    orderField,
  ],
};
