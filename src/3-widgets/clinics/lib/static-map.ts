import type { Clinic } from "@/src/5-entities/clinic";

/**
 * Slika mape (© OpenStreetMap) koja stoji dok se prava mapa ne učita, i ostaje ako ne može da se učita.
 * Vezana je za tačku: kad se tačka u adminu promeni, stara slika se više ne prikazuje.
 */
const MAPS: { file: string; lat: number; lng: number }[] = [
  { file: "tc-galerija", lat: 44.8029, lng: 20.446 },
  { file: "vozdovac", lat: 44.78183, lng: 20.4686 },
  { file: "novi-sad", lat: 45.25897, lng: 19.84907 },
  { file: "podgorica", lat: 42.42774, lng: 19.24693 },
];

const near = (a: number, b: number) => Math.abs(a - b) < 0.0003;

export function staticMap({ position }: Clinic): string | null {
  const map = position && MAPS.find((item) => near(item.lat, position.lat) && near(item.lng, position.lng));
  return map ? `/maps/${map.file}.webp` : null;
}
