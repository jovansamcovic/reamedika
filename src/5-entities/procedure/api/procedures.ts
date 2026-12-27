import "server-only";

import { getPayload } from "payload";
import { cache } from "react";

import type { Media, Procedure as ProcedureDoc } from "@/cms/payload-types";
import { hasDatabase } from "@/src/6-shared/lib/has-database";

import { defaultPhotos } from "../lib/photos";
import { PROCEDURES } from "../model/data";
import type { Photo, Procedure } from "../model/types";

function toPhoto(media: number | Media | null | undefined): Photo | null {
  if (!media || typeof media !== "object" || !media.url) return null;
  return { url: media.url, alt: media.alt ?? "" };
}

function toProcedure(doc: ProcedureDoc): Procedure {
  const slug = doc.slug ?? String(doc.id);
  const fallback = defaultPhotos(slug);
  const photo = toPhoto(doc.photo);
  const before = toPhoto(doc.before);
  const after = toPhoto(doc.after);
  // Pre i posle idu samo u paru: nikad nova fotografija uz staru.
  const pair = before && after ? { before, after } : { before: fallback.before, after: fallback.after };

  return {
    slug,
    name: doc.name,
    shortName: doc.shortName,
    concern: doc.concern,
    icon: doc.icon,
    kind: doc.kind,
    lead: doc.lead,
    duration: doc.duration,
    performedBy: doc.performedBy,
    performedText: doc.performedText,
    resultSummary: doc.resultSummary,
    options: doc.options.map(({ label, price, note }) => ({ label, price, note: note ?? "" })),
    facts: (doc.facts ?? []).map(({ icon, label, value }) => ({ icon, label, value })),
    steps: (doc.steps ?? []).map(({ icon, title, text }) => ({ icon, title, text })),
    timeline: (doc.timeline ?? []).map(({ when, text }) => ({ when, text })),
    suitable: (doc.suitable ?? []).map(({ text }) => text),
    unsuitable: (doc.unsuitable ?? []).map(({ text }) => text),
    aftercare: (doc.aftercare ?? []).map(({ when, text }) => ({ when, text })),
    emergency: doc.emergency ?? "",
    faq: (doc.faq ?? []).map(({ question, answer }) => ({ question, answer })),
    photo: photo ?? fallback.photo,
    photoFit: photo ? "cover" : fallback.photoFit,
    ...pair,
  };
}

/** Objavljene procedure, redom kojim ih je urednik poređao. Kešira se po zahtevu. */
export const getProcedures = cache(async (): Promise<Procedure[]> => {
  if (!hasDatabase()) return PROCEDURES.map((item) => ({ ...item, ...defaultPhotos(item.slug) }));

  const { default: config } = await import("@payload-config");
  const payload = await getPayload({ config });
  const { docs } = await payload.find({
    collection: "procedures",
    where: { _status: { equals: "published" } },
    sort: ["order", "id"],
    depth: 1,
    pagination: false,
  });
  return docs.map(toProcedure);
});

export async function getProcedure(slug: string): Promise<Procedure | undefined> {
  return (await getProcedures()).find((procedure) => procedure.slug === slug);
}
