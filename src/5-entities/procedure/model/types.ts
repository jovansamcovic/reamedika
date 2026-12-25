export type ProcedureOption = {
  label: string;
  /** Cena kao tekst, jer može biti i raspon: „30.000–36.000“. */
  price: string;
  note: string;
};

/** Sadržaj procedure koji unosi klinika. */
export type ProcedureContent = {
  slug: string;
  name: string;
  shortName: string;
  /** Problem koji rešava, za crnu oznaku na kartici: „Bore“, „Umoran ten“. */
  concern: string;
  icon: string;
  lead: string;
  duration: string;
  /** Ko izvodi tretman, malim slovima: „lekar“. */
  performedBy: string;
  performedText: string;
  resultSummary: string;
  options: ProcedureOption[];
  facts: { icon: string; label: string; value: string }[];
  steps: { icon: string; title: string; text: string }[];
  timeline: { when: string; text: string }[];
  faq: { question: string; answer: string }[];
};

export type Photo = { url: string; alt: string };

/** Procedura kako je prikazuje sajt: sadržaj i fotografije. */
export type Procedure = ProcedureContent & {
  /** Ko radi tretman: fotografija iz klinike. */
  photo: Photo | null;
  /** Da li fotografija ispunjava ceo okvir (krupni plan) ili stoji cela, na dnu. */
  photoFit: "cover" | "contain";
  before: Photo | null;
  after: Photo | null;
};
