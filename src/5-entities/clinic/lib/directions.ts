import type { Clinic } from "../model/types";

/** Google mape sa putanjom do ordinacije; sprat („II sprat“) iza zareza zbunjuje pretragu, pa se izostavlja. */
export function directionsUrl({ address, city }: Clinic): string {
  const destination = `${address.split(",")[0]}, ${city}`;
  return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(destination)}`;
}
