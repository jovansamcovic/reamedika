import type { DrawingProps } from "./types";

/** Gde špric dodiruje kožu, po regijama (redosled kao u `options`). */
const NEEDLE = [[304, 116], [278, 142], [354, 177], [280, 262], [338, 262]];

/** Tačke za klik: čelo, između obrva, oko očiju, oko usana, vilica. */
const POINTS = [[260, 113], [260, 150], [172, 186], [260, 262], [188, 272]];

export function BotoksDrawing({ option, onSelect }: DrawingProps) {
  const needle = NEEDLE[option] ?? NEEDLE[0];

  return (
    <svg role="img" aria-label="Lice sa označenim tačkama aplikacije za izabranu regiju" viewBox="130 0 330 400" className="h-full w-full" fill="none" strokeLinecap="round" strokeLinejoin="round">
      <g stroke="currentColor" strokeWidth="2">
        <path d="M260 26C336 26 374 84 372 166C370 244 344 326 300 358C278 374 242 374 220 358C176 326 150 244 148 166C146 84 184 26 260 26Z" />
        <path d="M150 150C168 104 214 70 268 58C318 74 354 108 370 150" />
        <path d="M180 160C197 147 221 146 238 155M340 160C323 147 299 146 282 155" />
        <path d="M184 186C199 196 221 196 234 187M336 186C321 196 299 196 286 187" />
        <path d="M190 191l-5 6M201 195l-3 7M214 196v7M330 191l5 6M319 195l3 7M306 196v7" strokeWidth="1.5" />
        <path d="M251 180C249 206 240 224 239 236C244 247 254 243 260 248C266 243 276 247 281 236" />
        <path d="M222 288C236 277 250 275 260 281C270 275 284 277 298 288C284 306 272 310 260 310C248 310 236 306 222 288ZM222 288C246 292 274 292 298 288" />
        <path d="M200 330C200 360 186 382 156 396M320 330C320 360 334 382 364 396" />
      </g>
      <g stroke="var(--color-berry)" strokeWidth="2" fill="none">
        <g opacity={option === 0 ? 1 : 0}>
          <path d="M206 108C234 98 286 98 314 108M200 126C234 116 286 116 320 126" />
          <g fill="var(--color-berry)" stroke="none">
            <circle className="pulse" cx="216" cy="116" r="4" />
            <circle className="pulse" cx="246" cy="110" r="4" />
            <circle className="pulse" cx="276" cy="110" r="4" />
            <circle className="pulse" cx="304" cy="116" r="4" />
          </g>
        </g>
        <g opacity={option === 1 ? 1 : 0}>
          <path d="M254 140v16M266 140v16" />
          <g fill="var(--color-berry)" stroke="none">
            <circle className="pulse" cx="242" cy="142" r="4" />
            <circle className="pulse" cx="260" cy="164" r="4" />
            <circle className="pulse" cx="278" cy="142" r="4" />
          </g>
        </g>
        <g opacity={option === 2 ? 1 : 0}>
          <path d="M173 176l-13-7M171 185h-15M173 194l-13 7M347 176l13-7M349 185h15M347 194l13 7" />
          <g fill="var(--color-berry)" stroke="none">
            <circle className="pulse" cx="166" cy="177" r="4" />
            <circle className="pulse" cx="166" cy="195" r="4" />
            <circle className="pulse" cx="354" cy="177" r="4" />
            <circle className="pulse" cx="354" cy="195" r="4" />
          </g>
        </g>
        <g opacity={option === 3 ? 1 : 0}>
          <path d="M234 270l-3-9M248 266l-1-9M272 266l1-9M286 270l3-9" />
          <g fill="var(--color-berry)" stroke="none">
            <circle className="pulse" cx="240" cy="262" r="4" />
            <circle className="pulse" cx="280" cy="262" r="4" />
          </g>
        </g>
        <g opacity={option === 4 ? 1 : 0}>
          <path d="M172 240C164 262 176 288 192 300C202 282 196 252 172 240ZM348 240C356 262 344 288 328 300C318 282 324 252 348 240Z" />
          <g fill="var(--color-berry)" stroke="none">
            <circle className="pulse" cx="182" cy="262" r="4" />
            <circle className="pulse" cx="188" cy="282" r="4" />
            <circle className="pulse" cx="338" cy="262" r="4" />
            <circle className="pulse" cx="332" cy="282" r="4" />
          </g>
        </g>
      </g>
      <g pointerEvents="none" className="transition-transform duration-500 ease-[cubic-bezier(.2,.7,.2,1)]" style={{ transform: `translate(${needle[0]}px, ${needle[1]}px)` }} stroke="currentColor" strokeWidth="2" fill="var(--color-butter)">
        <path d="M0 0L30 -30" />
        <path d="M26 -34L34 -26L88 -80L80 -88Z" />
        <path d="M84 -84L104 -104M97 -111L111 -97" />
        <path d="M44 -40l5 5M56 -52l5 5M68 -64l5 5" strokeWidth="1.5" />
      </g>
      {/* Za tastaturu i čitače ekrana isti izbor postoji u listi regija. */}
      {POINTS.map(([cx, cy], index) => (
        <g key={index} onClick={() => onSelect?.(index)} className="cursor-pointer" data-point={index}>
          <circle cx={cx} cy={cy} r="24" fill="transparent" />
          <circle cx={cx} cy={cy} r="8" fill={index === option ? "currentColor" : "#fff"} stroke="currentColor" strokeWidth="3" />
        </g>
      ))}
    </svg>
  );
}
