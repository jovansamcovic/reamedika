import type { CollectionConfig } from "payload";

import { revalidateAfterChange, revalidateAfterDelete } from "../hooks/revalidate";
import { orderField } from "../lib/fields";

export const PriceGroups: CollectionConfig = {
  slug: "price-groups",
  labels: { singular: "Grupa u cenovniku", plural: "Cenovnik" },
  admin: {
    useAsTitle: "title",
    defaultColumns: ["title", "order", "updatedAt"],
    group: "Sadržaj",
    description: "Stranica Cenovnik. Cene na stranici procedure menjaju se u samoj proceduri.",
  },
  defaultSort: "order",
  access: { read: () => true },
  hooks: { afterChange: [revalidateAfterChange], afterDelete: [revalidateAfterDelete] },
  fields: [
    { name: "title", label: "Naziv grupe", type: "text", required: true },
    { name: "note", label: "Napomena", type: "textarea", admin: { description: "Rečenica uz cene, npr. Cena je po regiji." } },
    {
      name: "items",
      label: "Stavke",
      labels: { singular: "Stavka", plural: "Stavke" },
      type: "array",
      required: true,
      minRows: 1,
      fields: [
        {
          type: "row",
          fields: [
            { name: "label", label: "Usluga", type: "text", required: true, admin: { width: "65%" } },
            { name: "price", label: "Cena u dinarima", type: "text", required: true, admin: { width: "35%" } },
          ],
        },
      ],
    },
    orderField,
  ],
};
