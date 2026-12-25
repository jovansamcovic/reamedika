export function EpilacijaDrawing() {
  return (
    <svg role="img" aria-label="Laserski zrak prolazi kroz kožu do korena dlake" viewBox="0 0 520 400" className="h-full w-full" fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path d="M214 148L242 336H278L306 148Z" fill="var(--color-berry)" opacity=".16" />
      <g stroke="currentColor" strokeWidth="2">
        <path d="M30 188H96C104 188 106 196 106 204L112 300M30 188M128 300L122 204C122 196 124 188 132 188H240C246 188 248 194 248 204L250 318M270 318L272 204C272 194 274 188 280 188H388C396 188 398 196 398 204L392 300M408 300L414 204C414 196 416 188 424 188H490" />
        <path d="M112 300a11 13 0 1 0 16 0M250 318a14 16 0 1 0 20 0M392 300a11 13 0 1 0 16 0" />
        <path d="M30 246H104M126 246H246M274 246H394M416 246H490M30 366H490" stroke="var(--color-straw)" strokeDasharray="2 8" />
        <path d="M190 104H330V146H190ZM210 104V56C210 40 220 30 236 30H284C300 30 310 40 310 56V104M190 124H330" />
      </g>
      <g stroke="currentColor" strokeWidth="3">
        <path d="M120 304C116 250 112 200 96 158M260 322C260 280 259 240 260 210M400 304C404 250 410 200 426 158" />
      </g>
      <g stroke="var(--color-berry)" strokeWidth="2">
        <path className="flow" d="M236 148L250 300M260 148V300M284 148L270 300" />
        <path d="M230 330l-14 6M290 330l14 6M238 352l-8 12M282 352l8 12" />
      </g>
      <circle className="pulse" cx="260" cy="330" r="8" fill="var(--color-berry)" />
      <g stroke="var(--color-straw)" strokeWidth="2">
        <path d="M168 146l12-12M168 134l12 12M174 130v20M165 140h18M340 146l12-12M340 134l12 12M346 130v20M337 140h18" />
      </g>
    </svg>
  );
}
