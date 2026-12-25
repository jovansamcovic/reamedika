import type { CollectionConfig } from "payload";

import { revalidateAfterChange, revalidateAfterDelete } from "../hooks/revalidate";
import { orderField } from "../lib/fields";

export const Clinics: CollectionConfig = {
  slug: "clinics",
  labels: { singular: "Ordinacija", plural: "Ordinacije" },
  admin: { useAsTitle: "name", defaultColumns: ["name", "address", "phone", "order"], group: "Sadržaj" },
  defaultSort: "order",
  access: { read: () => true },
  hooks: { afterChange: [revalidateAfterChange], afterDelete: [revalidateAfterDelete] },
  fields: [
    { name: "name", label: "Naziv", type: "text", required: true, admin: { description: "npr. Beograd, TC Galerija" } },
    {
      type: "row",
      fields: [
        { name: "city", label: "Grad", type: "text", required: true, admin: { width: "50%" } },
        {
          name: "country",
          label: "Država",
          type: "select",
          required: true,
          defaultValue: "RS",
          options: [
            { label: "Srbija", value: "RS" },
            { label: "Crna Gora", value: "ME" },
          ],
          admin: { width: "50%" },
        },
      ],
    },
    { name: "address", label: "Adresa", type: "text", required: true },
    { name: "hours", label: "Radno vreme", type: "text", required: true },
    { name: "phone", label: "Telefon", type: "text", required: true, admin: { description: "Sa pozivnim brojem, npr. +381 64 4455 600" } },
    orderField,
  ],
};
