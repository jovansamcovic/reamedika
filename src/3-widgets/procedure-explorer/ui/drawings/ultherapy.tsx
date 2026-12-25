export function UltherapyDrawing() {
  return (
    <svg role="img" aria-label="Fokusirani ultrazvuk na tri dubine: 1,5, 3,0 i 4,5 milimetara" viewBox="0 0 520 400" className="h-full w-full" fill="none" strokeLinecap="round" strokeLinejoin="round">
      <g stroke="currentColor" strokeWidth="2">
        <path d="M30 158H490" />
        <path d="M30 216H400M30 274H400M30 332H400" stroke="var(--color-straw)" strokeDasharray="2 8" />
        <path d="M70 150V112C70 100 78 94 90 94H370C382 94 390 100 390 112V150ZM190 94V40C190 30 196 24 206 24H254C264 24 270 30 270 40V94M90 122H370" />
      </g>
      <g stroke="var(--color-berry)" strokeWidth="2">
        <path className="flow" d="M82 158L120 216L158 158M182 158L230 274L278 158M292 158L340 332L388 158" />
      </g>
      <g fill="var(--color-berry)">
        <circle className="pulse" cx="120" cy="216" r="7" />
        <circle className="pulse" cx="230" cy="274" r="7" />
        <circle className="pulse" cx="340" cy="332" r="7" />
      </g>
      <path d="M30 370c16-10 26 10 42 0s26 10 42 0s26 10 42 0s26 10 42 0s26 10 42 0s26 10 42 0s26 10 42 0s26 10 42 0s26 10 42 0" stroke="var(--color-straw)" strokeWidth="2" />
      <g fill="currentColor" fontSize="17">
        <text x="416" y="222">1,5 mm</text>
        <text x="416" y="280">3,0 mm</text>
        <text x="416" y="338">4,5 mm</text>
      </g>
    </svg>
  );
}
