import type { DrawingProps } from "./types";

/** Oko sa mestom reza: gornji ili donji kapak, prema izboru. */
export function KapciDrawing({ option }: DrawingProps) {
  const eye = "M58 268C130 176 230 138 340 140C450 142 540 196 594 262C520 330 430 356 330 354C210 352 118 322 58 268Z";

  return (
    <svg overflow="visible" role="img" aria-label="Oko sa označenim mestom reza za izabrani kapak" viewBox="0 0 640 420" className="h-auto w-full" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M60 112C150 34 350 6 566 92C570 98 566 104 558 102C370 52 190 74 78 134C62 140 50 124 60 112Z" fill="currentColor" />
      <path d={eye} fill="#fff" />
      <clipPath id="oko">
        <path d={eye} />
      </clipPath>
      <g clipPath="url(#oko)">
        <circle cx="334" cy="238" r="98" fill="var(--color-straw)" />
        <circle cx="334" cy="238" r="46" fill="currentColor" />
        <circle cx="364" cy="204" r="17" fill="#fff" stroke="none" />
        <path d="M334 150v28M334 298v28M246 238h28M394 238h28M272 176l20 20M376 280l20 20M396 176l-20 20M292 280l-20 20" />
      </g>
      <path d="M58 268C130 176 230 138 340 140C450 142 540 196 594 262" strokeWidth="9" />
      <path d="M150 188l-26-24M206 160l-20-32M270 144l-10-36M340 140l2-38M410 150l14-36M474 174l24-32M532 208l32-24M572 240l38-14" strokeWidth="5" />
      <path d="M206 336l-10 18M270 350l-6 20M340 354v20M410 348l8 20M474 330l14 17" />
      <g stroke="var(--color-berry)" strokeWidth="6">
        <path className="flow" opacity={option === 0 ? 1 : 0} d="M92 210C160 124 250 98 346 100C450 102 536 148 590 214" />
        <path className="flow" opacity={option === 1 ? 1 : 0} d="M104 318C180 372 260 392 336 392C430 392 500 366 566 312" />
      </g>
    </svg>
  );
}
