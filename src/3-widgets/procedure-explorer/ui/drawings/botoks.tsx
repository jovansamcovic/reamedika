import type { DrawingProps } from "./types";

/** Gde špric dodiruje kožu, po regijama (redosled kao u `options`). */
const NEEDLE = [[298, 116], [278, 142], [344, 178], [280, 262], [324, 252]];

/** Tačke za klik: čelo, između obrva, oko očiju, oko usana, vilica. */
const POINTS = [[260, 113], [260, 150], [178, 187], [260, 258], [198, 262]];

export function BotoksDrawing({ option, onSelect }: DrawingProps) {
  const needle = NEEDLE[option] ?? NEEDLE[0];

  return (
    <svg overflow="visible" role="img" aria-label="Lice sa označenim tačkama aplikacije za izabranu regiju" viewBox="95 0 330 400" className="h-full w-full" fill="none" strokeLinecap="round" strokeLinejoin="round">
      <g fill="var(--color-honey)" stroke="currentColor" strokeWidth="2">
        <path d="M250 34C190 26 142 66 136 132C132 178 146 200 134 236C122 268 108 288 120 322C130 350 124 372 104 384C136 392 164 380 172 352C180 326 166 306 164 276C162 244 160 214 166 180C168 140 196 100 246 72C250 60 251 46 250 34Z" />
        <path d="M250 34C318 20 376 62 384 130C389 176 374 202 388 238C400 270 412 292 400 324C391 350 398 372 418 384C386 392 356 380 349 352C342 326 354 306 356 276C358 244 360 214 354 180C352 142 322 100 246 72C248 60 249 46 250 34Z" />
      </g>
      <g stroke="var(--color-straw)" strokeWidth="1.5">
        <path d="M242 46C196 56 158 90 152 142C149 178 160 204 150 240C140 274 126 292 138 324" />
        <path d="M240 58C206 74 174 104 162 146" />
        <path d="M262 44C318 46 360 84 368 136C372 176 360 206 372 242C382 274 394 292 383 324" />
        <path d="M262 58C306 74 342 106 356 150" />
        <path d="M154 262C146 286 146 306 156 330M366 262C374 286 374 306 364 330" />
      </g>
      <g stroke="currentColor" strokeWidth="2">
        <path d="M167 176C166 216 172 244 186 270C201 298 236 334 260 334C284 334 319 298 334 270C348 244 354 216 353 176" />
        <path d="M232 322C234 348 230 362 210 372C196 379 186 384 178 394" />
        <path d="M288 322C286 348 290 362 310 372C324 379 334 384 342 394" />
      </g>
      <g stroke="var(--color-straw)" strokeWidth="1.5">
        <path d="M200 174C209 167 226 166 236 173" />
        <path d="M320 174C311 167 294 166 284 173" />
        <path d="M222 384C232 382 242 384 249 390" />
        <path d="M298 384C288 382 278 384 271 390" />
      </g>
      <g fill="currentColor" stroke="none">
        <path d="M189 160C200 147 221 144 241 153C221 150 203 152 189 160Z" />
        <path d="M331 160C320 147 299 144 279 153C299 150 317 152 331 160Z" />
      </g>
      <g stroke="currentColor" strokeWidth="2.4">
        <path d="M193 184C202 200 228 203 241 190" />
        <path d="M327 184C318 200 292 203 279 190" />
      </g>
      <g stroke="currentColor" strokeWidth="1.7">
        <path d="M193 184C189 187 185 188 181 187" />
        <path d="M327 184C331 187 335 188 339 187" />
        <path d="M196 189C193 193 189 195 185 195" />
        <path d="M324 189C327 193 331 195 335 195" />
        <path d="M201 194C199 199 196 201 192 203" />
        <path d="M319 194C321 199 324 201 328 203" />
        <path d="M208 197C207 202 204 206 201 208" />
        <path d="M312 197C313 202 316 206 319 208" />
        <path d="M216 199C216 204 214 208 211 211" />
        <path d="M304 199C304 204 306 208 309 211" />
      </g>
      <path d="M250 236C247 241 251 245 256 243C258 246 262 246 264 243C269 245 273 241 270 236" stroke="currentColor" strokeWidth="1.8" />
      <path d="M253 200C251 212 251 220 249 227" stroke="var(--color-straw)" strokeWidth="1.5" />
      <path d="M236 280C244 276 251 271 255 271C258 271 259 273 260 273C261 273 262 271 265 271C269 271 276 276 284 280C277 293 269 298 260 298C251 298 243 293 236 280Z" fill="var(--color-berry)" fillOpacity=".26" stroke="currentColor" strokeWidth="1.8" />
      <path d="M231 276C233 279 235 280 238 280C247 284 254 282 260 283C266 282 273 284 282 280C285 280 287 279 289 276" stroke="currentColor" strokeWidth="1.8" />
      <path d="M253 306C257 308 263 308 267 306" stroke="var(--color-straw)" strokeWidth="1.5" />
      <defs>
        <radialGradient id="rumenilo">
          <stop offset="0" stopColor="var(--color-berry)" stopOpacity=".2" />
          <stop offset="1" stopColor="var(--color-berry)" stopOpacity="0" />
        </radialGradient>
      </defs>
      <ellipse cx="198" cy="232" rx="25" ry="20" fill="url(#rumenilo)" />
      <ellipse cx="322" cy="232" rx="25" ry="20" fill="url(#rumenilo)" />
      <g stroke="var(--color-berry)" strokeWidth="2" fill="none">
        <g opacity={option === 0 ? 1 : 0}>
          <path d="M216 107C240 99 280 99 302 107M206 126C238 117 282 117 314 126" />
          <g fill="var(--color-berry)" stroke="none">
            <circle className="pulse" cx="222" cy="116" r="4" />
            <circle className="pulse" cx="246" cy="110" r="4" />
            <circle className="pulse" cx="276" cy="110" r="4" />
            <circle className="pulse" cx="298" cy="116" r="4" />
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
          <path d="M184 171l-12-6M181 180h-12M181 200l-11 6M336 171l12-6M339 180h12M339 200l11 6" />
          <g fill="var(--color-berry)" stroke="none">
            <circle className="pulse" cx="177" cy="175" r="4" />
            <circle className="pulse" cx="177" cy="202" r="4" />
            <circle className="pulse" cx="343" cy="175" r="4" />
            <circle className="pulse" cx="343" cy="202" r="4" />
          </g>
        </g>
        <g opacity={option === 3 ? 1 : 0}>
          <path d="M236 268l-5-8M284 268l5-8" />
          <g fill="var(--color-berry)" stroke="none">
            <circle className="pulse" cx="240" cy="263" r="4" />
            <circle className="pulse" cx="280" cy="263" r="4" />
          </g>
        </g>
        <g opacity={option === 4 ? 1 : 0}>
          <path d="M180 236C176 256 188 280 204 292C212 274 204 246 180 236ZM340 236C344 256 332 280 316 292C308 274 316 246 340 236Z" />
          <g fill="var(--color-berry)" stroke="none">
            <circle className="pulse" cx="190" cy="256" r="4" />
            <circle className="pulse" cx="200" cy="278" r="4" />
            <circle className="pulse" cx="330" cy="256" r="4" />
            <circle className="pulse" cx="320" cy="278" r="4" />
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
          <circle cx={cx} cy={cy} r="20" fill="transparent" />
          <circle cx={cx} cy={cy} r="8" fill={index === option ? "currentColor" : "#fff"} stroke="currentColor" strokeWidth="3" />
        </g>
      ))}
    </svg>
  );
}
