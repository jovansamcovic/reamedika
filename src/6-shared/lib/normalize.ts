/** „Podočnjaci“ → „podocnjaci“, da pretraga radi i bez kvačica. */
export const normalize = (text: string) =>
  text
    .toLowerCase()
    .replace(/đ/g, "dj")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
