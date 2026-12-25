import type { Clinic } from "../model/types";

/** „Beograd, TC Galerija“ → „TC Galerija“: grad je na sajtu napisan posebno. */
export function clinicLabel({ name, city }: Clinic): string {
  return name.startsWith(`${city}, `) ? name.slice(city.length + 2) : name;
}
