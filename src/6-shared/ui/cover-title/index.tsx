import { normalize } from "@/src/6-shared/lib/normalize";

/** Širina slova u em, izmerena u Archivu (širina 125, težina 560). */
const WIDTH: Record<string, number> = {
  A: 0.9, B: 0.89, C: 0.95, D: 0.93, E: 0.87, F: 0.79, G: 1.01, H: 0.96, I: 0.34, J: 0.69, K: 0.9, L: 0.71, M: 1.11,
  N: 0.96, O: 1.02, P: 0.85, R: 0.92, S: 0.85, T: 0.81, U: 0.94, V: 0.86, W: 1.18, X: 0.91, Y: 0.85, Z: 0.83, " ": 0.32,
};
const TRACKING = 0.055;
/** Koliko širine ekrana naslov popunjava i do koje veličine sme da naraste, u vw. */
const FILL = 96;
const LARGEST = 23.4;

const sizeOf = (text: string) => {
  const em = [...normalize(text).toUpperCase()].reduce((sum, letter) => sum + (WIDTH[letter] ?? 0.77) - TRACKING, 0);
  return Math.min(LARGEST, FILL / Math.max(em, 1));
};

/** Naslov preko cele širine, kao zaglavlje časopisa. Veličina prati dužinu reči, pa stane i naziv upisan u adminu. */
export function CoverTitle({ text }: { text: string }) {
  return (
    <h1 className="ui-masthead !ml-0 pt-[30px] pr-[.055em] md:pt-11" style={{ fontSize: `${sizeOf(text).toFixed(2)}vw` }}>
      {text}
    </h1>
  );
}
