import { useId } from 'react'

type Kind = 'press' | 'train' | 'compass' | 'bench' | 'studio'
const ink = '#1B1B1B'
const paper = '#FBF8F1'
const red = '#E5533D'
const mat = '#F0E7D1'
const range = (count: number) => Array.from({ length: count }, (_, i) => i)

function Cut({ d, color = paper, weight = 1 }: { d: string; color?: string; weight?: number }) {
  return <path d={d} fill="none" stroke={color} strokeWidth={weight} strokeLinecap="round" />
}

function Sun({ x, y, r }: { x: number; y: number; r: number }) {
  return <g transform={`translate(${x} ${y}) scale(${r / 50}) rotate(-12)`}>
    <circle r="50" fill={red} />
    <g opacity=".68">
      <Cut d="M-46 -10H45M-49 0H47M-46 9H48M-42 18H45M-36 26H40M-27 34H31" weight={.8} />
    </g>
  </g>
}

function Press({ hatch }: { hatch: string }) {
  return <>
    <Sun x={431} y={88} r={50} />
    {/* Scored blackwood bench with a steel bodkin alongside. */}
    <path d="M48 231L416 179 519 216V229L156 276 48 240Z" />
    <Cut d="M60 233l49-6m-38 10 46-7m-37 10 48-7m-39 11 47-7m-32 11 38-6m-27 10 41-6m-31 9 32-5m-17 9 31-4M163 262l306-43M178 268l318-41M264 246l232-31M362 225l119-16" weight={.55} />
    <path d="M68 195l18-6-3-4 49-17 5 5-48 19-2-1-18 6z" />
    <Cut d="M94 184l34-12" weight={.55} />
    <path d="M97 214L333 169 434 197 180 249 97 224Z" />
    <path d="M99 214L335 170 433 196 180 244Z" fill={paper} stroke={ink} strokeWidth="2.5" />
    <Cut d="M103 221L180 249 421 201" weight={.7} />
    {/* The shoulders of the iron frame, carved from a single silhouette. */}
    <path d="M145 207L157 112Q160 76 201 71L344 51Q391 45 395 91L401 185 379 188 371 94Q369 70 346 73L206 95Q186 98 183 117L174 196Z" />
    <Cut d="M152 200L163 112Q166 83 202 77L343 57Q384 52 388 91L394 174M158 195L170 115Q174 89 204 84L344 63Q378 59 381 94L383 107" weight={1.45} />
    <path d="M160 141L385 106 389 135 158 169Z" />
    <Cut d="M168 150L378 117M164 156L382 122M165 161L382 128" weight={.68} />
    <path d="M127 205L172 192 188 197 147 208ZM370 181L394 179 415 186 383 189Z" />
    {/* Gathered signatures under the platen, with a sewn red cover. */}
    <path d="M148 206L289 164 391 190V203L252 237 148 207Z" fill={paper} stroke={ink} strokeWidth="1.7" />
    <Cut d="M150 206L252 225 390 190M175 213l77 17 136-35M194 220l58 13 133-33M252 225v11" color={ink} weight={.85} />
    <path d="M153 202L293 165 390 190 252 225Z" fill={paper} stroke={ink} strokeWidth="2.2" />
    <path d="M192 194L303 166 376 190 262 217Z" fill={red} stroke={ink} strokeWidth="1.8" />
    <Cut d="M211 196L261 212 360 189M238 203l73-18" weight={.85} />
    <path d="M164 176L294 146 331 160V171L201 201 164 187Z" fill={paper} stroke={ink} strokeWidth="1.8" />
    <path d="M165 176L201 189 330 161V170L201 200 165 187Z" fill={hatch} />
    <path d="M163 176L292 144 332 160 201 189Z" />
    {/* Screw and sliding tommy bar. */}
    <path d="M244 31L278 25 282 151 247 157Z" />
    <g transform="rotate(-9 265 43)">
      <path d="M169 41H374V54H168Z" />
      <ellipse cx="164" cy="40" rx="16" ry="10.5" />
      <ellipse cx="378" cy="42" rx="16" ry="10.5" />
      <Cut d="M154 39Q160 32 173 37M186 44H241M284 44H355M368 40Q377 33 387 40" />
    </g>
    <Cut d="M249 35L273 31M250 40L273 36" weight={.9} />
    {range(12).map(i => <Cut key={i} d={`M${251 + i * .17} ${58 + i * 7.9}l23-4`} weight={1.52} />)}
    {/* Enamel ink pot. */}
    <path d="M422 174V206C422 218 469 217 469 205V174Z" fill={red} stroke={ink} strokeWidth="2.2" />
    <ellipse cx="445.5" cy="174" rx="23.5" ry="8.5" fill={paper} stroke={ink} strokeWidth="2" />
    <ellipse cx="445.5" cy="174" rx="18" ry="5.2" fill="none" stroke={ink} strokeWidth=".9" />
    <Cut d="M427 184v17m3-16v19m4-17v20m27-21v14m4-17v20" color={ink} weight={.85} />
  </>
}

function Workbench({ hatch, studio }: { hatch: string; studio: boolean }) {
  return <>
    {studio ? <g>
      <path d="M78 45H204V144H78Z" fill={red} opacity=".88" />
      <Cut d="M139 45v99M78 95h126M82 136l110-88M91 143l113-84" weight={2} color={mat} />
    </g> : <Sun x={131} y={91} r={53} />}
    <path d="M42 201L465 152 529 203V214L129 267 42 213Z" />
    <path d="M42 201L465 152 529 203 129 255Z" fill={paper} stroke={ink} strokeWidth="2" />
    <path d="M42 201L465 152 529 203 129 255Z" fill={hatch} />
    {/* Printer's proofs in the studio; an open reference book at the terminal. */}
    {studio ? <g stroke={ink} strokeLinejoin="round" strokeWidth="1.8">
      <path d="M85 177L179 164 219 189V202L134 217 85 193Z" fill={red} />
      <path d="M85 177L172 166 219 189 134 203Z" fill={paper} />
      <path d="M93 167L170 155 212 175V181L132 194 93 175Z" />
      <path d="M93 167L170 155 212 175 132 189Z" fill={paper} />
      <path d="M112 149L186 163 177 179 106 168Z" fill={paper} strokeWidth="1.4" />
      <Cut d="M116 155l61 12M113 161l62 12" color={ink} weight={.9} />
    </g> : <g transform="translate(145 183) rotate(-8)">
      <path d="M-78-21H53L80 36H-52Z" stroke={ink} fill={red} strokeWidth="2.5" />
      <path d="M-74-24Q-43-35-11-22Q17-36 49-26L73 27Q43 19 12 32Q-16 21-50 29Z" stroke={ink} fill={paper} strokeWidth="2.2" />
      <Cut d="M-11-22L12 32M8 27Q-17 17-52 26M17 27Q42 17 72 23" color={ink} weight={1.4} />
      {range(6).map(i => <Cut key={i} d={`M${-61 + i * 2.6} ${-17 + i * 6}q20-7 42 0m22 0q20-9 42-3`} color={ink} />)}
      <path d="M28 23l14 27 3-6 7 3-14-27Z" fill={red} stroke={ink} />
    </g>}
    {/* A bevelled CRT and four rows of keys. */}
    <path d="M224 46L379 33 419 55V173L261 198 224 170Z" />
    <path d="M224 46L379 33 389 154 231 175Z" fill={paper} stroke={ink} strokeWidth="3.2" />
    <path d="M236 60L369 49 375 136 240 153Z" />
    <circle cx="365" cy="145" r="2.6" fill={red} />
    <Cut d="M389 54l25 11m-25-4 24 11m-23-3 23 11M394 146l20 9m-20-3 20 9m-21-3 21 9M264 177l121-18M254 101l69-7m-66 41 30-4" weight={.9} />
    <Cut d="M253 78l9 5-8 8m13-1 12-2M255 108l68-7M255 117l60-7M256 127l42-5" color={red} weight={3} />
    <path d="M216 211L365 187 419 205V215L268 240 216 220Z" />
    <path d="M216 211L365 187 419 205 268 236Z" fill={paper} stroke={ink} strokeWidth="2" />
    <Cut d="M234 213L362 192 401 205 269 230Z M244 217L372 195M253 221L382 199M261 225L392 202M250 210l29 13m-8-17 31 13m-11-16 34 13m-14-16 37 13m-15-17 39 14m-20-16 38 13" color={ink} weight={.95} />
    {/* Coffee with a loop handle. */}
    <Cut d="M479 152Q504 142 498 160Q495 170 480 173" color={ink} weight={2.4} />
    <path d="M446 144L447 188C448 200 481 191 483 182L484 140Z" stroke={ink} fill={red} strokeWidth="2.4" />
    <ellipse cx="465" cy="143" rx="19.5" ry="7" fill={paper} stroke={ink} strokeWidth="2.4" transform="rotate(-8 465 143)" />
    <Cut d="M453 145Q462 139 478 140" color={ink} weight={1.6} />
    {!studio && <g transform="translate(421 207) rotate(-7)">
      <path d="M0 0H63L78 12H15Z" fill={paper} stroke={ink} strokeWidth="1.5" />
      <Cut d="M15 6h17m4 0h21" color={ink} />
    </g>}
  </>
}

function Train() {
  return <>
    <Sun x={407} y={77} r={44} />
    <path d="M32 120Q80 110 108 89L140 69 171 87 187 85 210 99 229 93 278 118 327 121 351 115 400 123 451 111 469 114 499 100 535 104V136H32Z" />
    <Cut d="M60 118l80-44-15 18 22-12 20 13-3-5 36 23M171 114l18-11 27 13 14-17 19 13M454 122l43-16 30 3" />
    <path d="M68 41l2 9 7 2-7 2-2 9-2-9-7-2 7-2ZM188 31l2 8 6 2-6 2-2 8-2-8-6-2 6-2ZM331 42l2 11 9 2-9 2-2 11-2-11-9-2 9-2Z" />
    {range(13).map(i => <Cut key={i} d={`M${35 + (i * 47) % 65} ${140 + 4 * i}h124m15 0h202m14 0h${74 - (i * 19) % 42}`} color={ink} weight={.75} />)}
    {/* Headland, lighthouse and reflected light. */}
    <path d="M459 143L468 129 483 124 492 114 515 110 532 117V143ZM487 73H503L508 121H482ZM484 68L495 59 506 68Z" />
    <path d="M486 84h18l1 12H485Z" fill={red} />
    <Cut d="M485 70h20m-17 2v-5m13 5v-5m-7 5v-5m-2-8v-5" color={ink} weight={2} />
    <path d="M389 139l47 2-28 2-25-2zm9 9h28l-8 3-34-1zm7 10 20-2-9 4h-29z" fill={red} />
    {/* Semaphore lights and a pair of passing trains. */}
    {[219, 278, 453].map(x => <g key={x} transform={`translate(${x} 86)`}>
      <path d="M-2 111V0Q-2-18 14-18H26V-14H14Q2-14 2 0V111Z" />
      <circle cx="22" cy="-7" r="7" fill={red} />
      <path d="M9-9L16-17H28L35-9Z" />
    </g>)}
    <path d="M34 200L527 182 535 212 36 236Z" fill={paper} stroke={ink} strokeWidth="2" />
    <Cut d="M34 206L530 187M41 210L530 192" color={ink} weight={1.6} />
    <g transform="translate(542 73) scale(-.56 .56)"><Railcars /></g>
    <path d="M32 213L466 191 535 201V231L63 254 32 243Z" />
    <Cut d="M42 219L526 199M45 224L530 204M75 248L527 225M98 242L520 220" />
    {range(20).map(i => <path key={i} d={`M${52 + i * 23} ${228 - i * 1.04}l7-.5 14 9-8 1Z`} fill={paper} />)}
    <g transform="translate(17 45) scale(.74 .85) rotate(-2.5 280 176)"><Railcars /></g>
  </>
}

function Railcars() {
  return <g>
      {[45, 196].map(x => <g key={x} transform={`translate(${x} 0)`}>
        <rect y="136" width="147" height="61" rx="7" />
        <path d="M0 176h147v8H0Z" fill={red} />
        {range(8).map(i => <rect key={i} x={8 + 17 * i} y="150" width="12" height="17" rx="1.6" fill={paper} />)}
        <Cut d="M6 142h133M7 190h130" />
        <path d="M12 196h30v8H12Zm93 0h30v8h-30Z" />
      </g>)}
      <path d="M347 197V142Q347 134 358 134H430Q447 134 457 148L487 183 485 196Z" />
      <path d="M350 176H475L483 185H350Z" fill={red} />
      <path d="M360 147h17v20h-17Zm24 0h21v20h-21Zm31 0h30l17 20h-47Z" fill={paper} />
      <path d="M362 196h30v8h-30zm76 0h30v8h-30Z" />
      <Cut d="M349 190h130M361 140h68M425 150l-6 10m16-10-8 13" />
      <circle cx="476" cy="180" r="3.2" fill={paper} />
  </g>
}

function Compass({ hatch }: { hatch: string }) {
  return <>
    <Sun x={435} y={87} r={47} />
    {/* A folded survey map, meandering contour lines and a dotted route. */}
    <path d="M49 213L99 65 201 94 340 61 504 131 467 239 324 207 171 256Z" fill={paper} stroke={ink} strokeWidth="2.8" />
    <path d="M201 94L340 61 324 207 171 256Z" fill={hatch} />
    <Cut d="M201 94L171 256M340 61L324 207" color={ink} weight={2} />
    {range(8).map(i => <g key={i} transform={`translate(${i * 6} ${i * 3.5})`}>
      <Cut d="M101 76Q80 137 127 137T113 209Q105 219 118 224M381 95C457 143 348 151 402 203" color={ink} weight={.8} />
    </g>)}
    <path d="M86 181C151 178 116 101 181 137S289 219 339 181Q391 135 455 180" fill="none" stroke={red} strokeWidth="3.6" strokeDasharray="6 4" />
    <path d="M445 169l23 22m-23 0 23-22M76 170l22 22m-22 0 22-22" fill="none" stroke={red} strokeWidth="3.6" />
    <g transform="translate(269 159) rotate(-21)">
      <circle cy="-113" r="17" stroke={ink} strokeWidth="6" fill="none" />
      <path d="M-12-94v-13h24v13Z" />
      <circle cy="7" r="99" />
      <circle r="97" fill={paper} stroke={ink} strokeWidth="4" />
      <circle r="89" stroke={ink} strokeWidth="2" fill="none" />
      {range(60).map(i => <path key={i} d={i % 5 ? 'M0-87v6' : 'M-2-87h4L0-69Z'} stroke={ink} transform={`rotate(${i * 6})`} />)}
      <circle r="47" fill="none" stroke={ink} strokeWidth="1.2" />
      {range(8).map(i => <g key={i} transform={`rotate(${45 * i}) scale(${i % 2 ? .76 : 1})`}>
        <path d="M-10-12L0-69 10-12 0 0Z" stroke={ink} strokeWidth="1.8" fill={paper} />
        <path d="M0-69L10-12 0 0Z" />
      </g>)}
      <g transform="rotate(35)">
        <path d="M-9 0L0-76 9 0Z" fill={red} />
        <path d="M-9 0L0 76 9 0Z" />
        <circle r="8" fill={paper} stroke={ink} strokeWidth="3" />
        <circle r="3" fill={red} />
      </g>
    </g>
  </>
}

export default function Figure({ kind }: { kind: Kind }) {
  const id = useId().replace(/:/g, '')
  const hatch = `url(#${id}-hatch)`
  return <svg xmlns="http://www.w3.org/2000/svg" width="100%" viewBox="0 0 568 284" aria-hidden="true"
    fill={ink} strokeLinejoin="round" style={{ display: 'block', height: 'auto' }}>
    <defs>
      <pattern id={`${id}-hatch`} width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
        <path d="M2 0v6" stroke={ink} opacity=".35" strokeWidth="1.1" />
      </pattern>
      <pattern id={`${id}-flecks`} width="77" height="53" patternUnits="userSpaceOnUse">
        <path d="M4 4h2M20 10h1M34 4h1M47 13h2M64 7h2M8 20h1M29 14h2M39 20h1M55 18h2M71 25h1M15 32h2M27 27h1M36 34h2M48 30h2M59 36h1M2 41h2M12 48h2M23 40h1M44 47h2M63 44h2M72 50h1" fill="none" stroke={ink} opacity=".18" strokeWidth=".8" />
        <path d="M10 8h2M36 14h1M53 6h2M31 22h2M58 27h1M10 37h2M27 44h2M53 41h1M64 50h2M69 15h1" fill="none" stroke={paper} opacity=".5" strokeWidth=".7" />
      </pattern>
    </defs>
    <rect width="568" height="284" fill={mat} />
    <rect x="18" y="17" width="532" height="250" stroke={ink} strokeWidth=".72" fill="none" opacity=".38" />
    {kind === 'press' && <Press hatch={hatch} />}
    {kind === 'train' && <Train />}
    {kind === 'compass' && <Compass hatch={hatch} />}
    {(kind === 'studio' || kind === 'bench') && <Workbench hatch={hatch} studio={kind === 'studio'} />}
    <rect width="568" height="284" fill={`url(#${id}-flecks)`} />
    {[[18, 17], [550, 17], [18, 267], [550, 267]].map(([x, y]) =>
      <g key={`${x}-${y}`} transform={`translate(${x} ${y})`} stroke={ink} fill="none" strokeWidth="1.2">
        <circle r="4.2" />
        <path d="M-10 0H10M0-10V10" />
      </g>)}
  </svg>
}
