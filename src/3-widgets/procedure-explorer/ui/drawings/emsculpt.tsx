export function EmsculptDrawing() {
  return (
    <svg role="img" aria-label="Elektromagnetni aplikator izaziva kontrakcije trbušnih mišića" viewBox="0 0 520 400" className="h-full w-full" fill="none" strokeLinecap="round" strokeLinejoin="round">
      <g stroke="currentColor" strokeWidth="2">
        <path d="M142 20C150 84 174 128 170 186C166 252 142 300 138 392M378 20C370 84 346 128 350 186C354 252 378 300 382 392" />
        <path d="M190 40C214 66 244 72 260 56C276 72 306 66 330 40" stroke="var(--color-straw)" />
        <path d="M260 78V330M150 330C190 372 226 386 260 390C294 386 330 372 370 330" stroke="var(--color-straw)" />
        <path d="M206 88H250V136H200C198 116 200 100 206 88ZM314 88H270V136H320C322 116 320 100 314 88ZM200 148H250V200H198ZM320 148H270V200H322ZM198 212H250V268H200ZM322 212H270V268H320Z" />
        <path d="M258 292a4 5 0 1 0 4 0" />
      </g>
      <g stroke="var(--color-berry)" strokeWidth="2">
        <ellipse cx="260" cy="176" rx="52" ry="52" fill="var(--color-butter)" />
        <circle cx="260" cy="176" r="38" />
        <circle cx="260" cy="176" r="24" />
        <circle cx="260" cy="176" r="10" />
        <circle className="flow" cx="260" cy="176" r="74" />
        <circle className="flow" cx="260" cy="176" r="98" opacity=".7" />
        <circle className="flow" cx="260" cy="176" r="124" opacity=".45" />
      </g>
      <circle className="pulse" cx="260" cy="176" r="5" fill="var(--color-berry)" />
    </svg>
  );
}
