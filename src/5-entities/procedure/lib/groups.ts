import type { Procedure, ProcedureContent } from "../model/types";

export const isSurgery = ({ kind }: Pick<ProcedureContent, "kind">) => kind === "surgery";

/** Procedura kojoj pripada grupa u cenovniku: „Fileri“ → hijaluronski fileri. */
export const procedureForGroup = (procedures: Procedure[], title: string) =>
  procedures.find(({ name, shortName }) => name === title || shortName === title);
