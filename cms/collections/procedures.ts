import type { CollectionConfig } from "payload";

import { revalidateAfterChange, revalidateAfterDelete } from "../hooks/revalidate";
import { iconField, orderField } from "../lib/fields";
import { slugify } from "../lib/slugify";

export const Procedures: CollectionConfig = {
  slug: "procedures",
  labels: { singular: "Procedura", plural: "Procedure" },
  admin: {
    useAsTitle: "name",
    defaultColumns: ["name", "concern", "order", "_status", "updatedAt"],
    group: "Sadržaj",
    description: "Prikazuju se na početnoj, a svaka ima i svoju stranicu.",
    listSearchableFields: ["name", "shortName", "concern"],
    preview: (doc) => (doc?.slug ? `/procedure/${doc.slug}/` : null),
  },
  defaultSort: "order",
  versions: { drafts: true, maxPerDoc: 20 },
  access: {
    // Posetioci (i javni API) vide samo objavljene procedure; prijavljeni urednici vide i nacrte.
    read: ({ req }) => (req.user ? true : { _status: { equals: "published" } }),
  },
  hooks: {
    afterChange: [revalidateAfterChange],
    afterDelete: [revalidateAfterDelete],
  },
  fields: [
    {
      type: "row",
      fields: [
        { name: "name", label: "Naziv", type: "text", required: true, admin: { width: "50%" } },
        { name: "shortName", label: "Kratak naziv", type: "text", required: true, admin: { width: "50%", description: "Za meni i kartice, npr. Fileri." } },
      ],
    },
    {
      type: "row",
      fields: [
        { name: "concern", label: "Šta rešava", type: "text", required: true, admin: { width: "70%", description: "Crna oznaka na kartici, npr. Bore, Umoran ten." } },
        iconField,
      ],
    },
    {
      name: "kind",
      label: "Vrsta",
      type: "select",
      required: true,
      defaultValue: "team",
      options: [
        { label: "Radi lekar", value: "doctor" },
        { label: "Radi tim poliklinike", value: "team" },
        { label: "Hirurgija", value: "surgery" },
      ],
      admin: { description: "Hirurgija ima svoju stranicu, ali nije u izboru na početnoj." },
    },
    { name: "lead", label: "Ukratko", type: "textarea", required: true, maxLength: 200, admin: { description: "Jedna ili dve rečenice. Ide i u opis za Google." } },
    {
      type: "row",
      fields: [
        { name: "duration", label: "Trajanje", type: "text", required: true, admin: { width: "33%", description: "npr. 15 do 20 minuta" } },
        { name: "performedBy", label: "Ko radi", type: "text", required: true, admin: { width: "33%", description: "Malim slovima, npr. lekar" } },
        { name: "resultSummary", label: "Rezultat", type: "text", required: true, admin: { width: "34%", description: "npr. Rezultat za 3 do 5 dana" } },
      ],
    },
    { name: "performedText", label: "Ko radi, opširnije", type: "textarea", required: true },
    {
      name: "options",
      label: "Cene",
      labels: { singular: "Cena", plural: "Cene" },
      type: "array",
      required: true,
      minRows: 1,
      admin: { description: "Regije, količine ili protokoli. Kod botoksa redosled prati tačke na crtežu: čelo, između obrva, oko očiju, oko usana, vilica." },
      fields: [
        {
          type: "row",
          fields: [
            { name: "label", label: "Naziv", type: "text", required: true, admin: { width: "35%" } },
            { name: "price", label: "Cena u dinarima", type: "text", required: true, admin: { width: "25%", description: "npr. 18.000 ili 30.000–36.000" } },
            { name: "note", label: "Napomena", type: "text", admin: { width: "40%", description: "npr. Cena je po regiji." } },
          ],
        },
      ],
    },
    {
      name: "facts",
      label: "Trajanje i oporavak",
      labels: { singular: "Podatak", plural: "Podaci" },
      type: "array",
      fields: [
        {
          type: "row",
          fields: [
            iconField,
            { name: "label", label: "Naziv", type: "text", required: true, admin: { width: "35%" } },
            { name: "value", label: "Vrednost", type: "text", required: true, admin: { width: "35%" } },
          ],
        },
      ],
    },
    {
      name: "steps",
      label: "Kako se radi",
      labels: { singular: "Korak", plural: "Koraci" },
      type: "array",
      fields: [
        {
          type: "row",
          fields: [
            iconField,
            { name: "title", label: "Korak", type: "text", required: true, admin: { width: "30%" } },
            { name: "text", label: "Opis", type: "text", required: true, admin: { width: "40%" } },
          ],
        },
      ],
    },
    {
      name: "timeline",
      label: "Kada se vidi rezultat",
      labels: { singular: "Trenutak", plural: "Trenuci" },
      type: "array",
      fields: [
        {
          type: "row",
          fields: [
            { name: "when", label: "Kada", type: "text", required: true, admin: { width: "35%" } },
            { name: "text", label: "Šta se vidi", type: "text", required: true, admin: { width: "65%" } },
          ],
        },
      ],
    },
    {
      name: "suitable",
      label: "Dolazite ako",
      labels: { singular: "Stavka", plural: "Stavke" },
      type: "array",
      admin: { description: "Kome je namenjeno, npr. Stežete vilicu ili škripite zubima u snu." },
      fields: [{ name: "text", label: "Tekst", type: "text", required: true }],
    },
    {
      name: "unsuitable",
      label: "Kome ne odgovara",
      labels: { singular: "Stavka", plural: "Stavke" },
      type: "array",
      admin: { description: "Kontraindikacije, npr. Trudni ste ili dojite. Kod hirurgije: šta lekar mora da zna pre pregleda. Upisuje lekar." },
      fields: [{ name: "text", label: "Tekst", type: "text", required: true }],
    },
    {
      name: "aftercare",
      label: "Posle tretmana",
      labels: { singular: "Rok", plural: "Rokovi" },
      type: "array",
      admin: { description: "Šta se sme i kada. Ako je prazno, na stranici stoji Kada se vidi rezultat." },
      fields: [
        {
          type: "row",
          fields: [
            { name: "when", label: "Rok", type: "text", required: true, admin: { width: "35%", description: "Kratko, npr. 4 sata" } },
            { name: "text", label: "Uputstvo", type: "text", required: true, admin: { width: "65%" } },
          ],
        },
      ],
    },
    { name: "emergency", label: "Zovite odmah", type: "textarea", admin: { description: "Kada odmah tražiti pomoć. Svaki red je zaseban pasus, a brojevi ordinacija se dodaju sami. Upisuje lekar." } },
    {
      name: "faq",
      label: "Česta pitanja",
      labels: { singular: "Pitanje", plural: "Pitanja" },
      type: "array",
      fields: [
        { name: "question", label: "Pitanje", type: "text", required: true },
        { name: "answer", label: "Odgovor", type: "textarea", required: true },
      ],
    },
    {
      name: "photo",
      label: "Ko radi: fotografija",
      type: "upload",
      relationTo: "media",
      admin: { description: "Uspravna fotografija iz klinike. Dok je nema, koristi se početna fotografija." },
    },
    {
      type: "row",
      fields: [
        { name: "before", label: "Pre tretmana", type: "upload", relationTo: "media", admin: { width: "50%", description: "Prikazuje se samo kad su dodate obe fotografije. Potrebna je saglasnost pacijenta." } },
        { name: "after", label: "Posle tretmana", type: "upload", relationTo: "media", admin: { width: "50%" } },
      ],
    },

    // ——— bočna kolona ———
    {
      name: "slug",
      label: "Adresa stranice",
      type: "text",
      unique: true,
      index: true,
      admin: { position: "sidebar", description: "Pravi se iz naziva ako ostane prazno, npr. laserska-epilacija." },
      hooks: {
        beforeValidate: [
          ({ value, data }) => {
            const source = typeof value === "string" && value.trim() ? value : data?.name;
            return typeof source === "string" ? slugify(source) : value;
          },
        ],
      },
    },
    orderField,
  ],
};
