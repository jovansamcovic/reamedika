import type { Field } from "payload";

import { ICONS } from "../../src/6-shared/ui/icon/paths";

/** Redosled na sajtu, u bočnoj koloni. */
export const orderField: Field = {
  name: "order",
  label: "Redosled",
  type: "number",
  required: true,
  defaultValue: 100,
  index: true,
  admin: { position: "sidebar", description: "Manji broj ide ranije." },
};

export const iconField: Field = {
  name: "icon",
  label: "Ikonica",
  type: "select",
  required: true,
  defaultValue: "pregled",
  options: Object.keys(ICONS).map((name) => ({ label: name, value: name })),
  admin: { width: "30%" },
};
