/** „44.8029, 20.4460“ (kako kopiraju Google mape) → { lat, lng }; null ako nisu dva ispravna broja. */
export function parseCoordinates(text: string | null | undefined): { lat: number; lng: number } | null {
  const match = text?.trim().match(/^(-?\d+(?:\.\d+)?)\s*,\s*(-?\d+(?:\.\d+)?)$/);
  if (!match) return null;
  const [lat, lng] = [Number(match[1]), Number(match[2])];
  return Math.abs(lat) <= 90 && Math.abs(lng) <= 180 ? { lat, lng } : null;
}
