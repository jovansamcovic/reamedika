import type { CollectionConfig } from "payload";

import { revalidateAfterChange, revalidateAfterDelete } from "../hooks/revalidate";
import { parseCoordinates } from "../../src/5-entities/clinic/lib/coordinates";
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
    { name: "hours", label: "Radno vreme", type: "text", required: true, admin: { description: "npr. Pon–pet 9–21 h, sub 9–15 h. Tako sajt zna koje dane da ponudi za zakazivanje." } },
    {
      name: "surgery",
      label: "Hirurgija",
      type: "select",
      required: true,
      defaultValue: "ask",
      options: [
        { label: "Pregled kod hirurga i operacije", value: "full" },
        { label: "Samo informativni razgovor", value: "talk" },
        { label: "Pitati telefonom", value: "ask" },
      ],
      admin: { description: "Šta posetilac vidi kada zakazuje hirurgiju." },
    },
    { name: "phone", label: "Telefon", type: "text", required: true, admin: { description: "Sa pozivnim brojem, npr. +381 64 4455 600" } },
    {
      name: "coordinates",
      label: "Tačka na mapi",
      type: "text",
      admin: {
        placeholder: "44.8029, 20.4460",
        description: "Google mape → desni klik na mesto → klik na brojeve (kopiraju se) → nalepite ovde. Prazno = bez mape.",
      },
      validate: (value: string | null | undefined) =>
        !value?.trim() || parseCoordinates(value) ? true : "Upišite dva broja, npr. 44.8029, 20.4460",
    },
    orderField,
  ],
};
