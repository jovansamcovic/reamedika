import type { DrawingProps } from "./types";

/** Ispuna šprica prati izabranu količinu. */
const FILL = [31, 44, 62, 122];

export function FileriDrawing({ option }: DrawingProps) {
  return (
    <svg role="img" aria-label="Usne sa novom konturom i špric čija ispuna prati izabranu količinu" viewBox="0 0 520 400" className="h-full w-full" fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path className="flow" d="M72 262C124 200 184 172 222 186Q240 196 258 186C296 172 356 200 408 262C352 342 296 366 240 366C184 366 128 342 72 262Z" stroke="var(--color-berry)" strokeWidth="2" />
      <g stroke="currentColor" strokeWidth="2">
        <path d="M88 262C140 220 190 200 222 208Q240 216 258 208C290 200 340 220 392 262C340 318 290 340 240 340C190 340 140 318 88 262Z" />
        <path d="M88 262C150 272 200 254 240 266C280 254 330 272 392 262" />
        <path d="M224 176C228 156 230 148 228 128M256 176C252 156 250 148 252 128" stroke="var(--color-straw)" />
        <path d="M150 292c10 8 18 12 28 16M330 292c-10 8-18 12-28 16M240 296v22M204 294c2 8 4 14 8 20M276 294c-2 8-4 14-8 20" stroke="var(--color-straw)" strokeWidth="1.5" />
      </g>
      <g stroke="var(--color-berry)" strokeWidth="2">
        <path d="M240 160v-22M233 146l7-8l7 8M56 262H36M44 255l-8 7l8 7M424 262h20M436 255l8 7l-8 7" />
      </g>
      <g transform="translate(304 206) rotate(-42)">
        <path d="M0 0H50" stroke="currentColor" strokeWidth="2" />
        <rect x="50" y="-13" width="128" height="26" rx="3" fill="var(--color-butter)" stroke="currentColor" strokeWidth="2" />
        <rect x="53" y="-10" width={FILL[option] ?? FILL[0]} height="20" fill="var(--color-berry)" />
        <path d="M178 0H210M210 -15V15M74 -13v7M98 -13v7M122 -13v7M146 -13v7" stroke="currentColor" strokeWidth="2" />
      </g>
      <circle className="pulse" cx="304" cy="206" r="5" fill="var(--color-berry)" />
    </svg>
  );
}
