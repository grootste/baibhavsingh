// Generated once from the approved design canvas (board 06, phone 1) by a one-off converter.
// Coordinates are design-stage pixels. Layers are composed in ../Hero.tsx; edit with care.

/** Gradients, patterns, filters and symbols shared by every phone layer. */
export function PhoneDefs() {
  return (
    <>
      <linearGradient id="kp-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#211838"/><stop offset=".3" stopColor="#4b3f63"/><stop offset=".48" stopColor="#c47c6e"/><stop offset=".58" stopColor="#f0b98a"/><stop offset=".66" stopColor="#f7d8ab"/></linearGradient>
      <radialGradient id="kp-sun" cx="150" cy="430" r="300" gradientUnits="userSpaceOnUse"><stop offset="0" stopColor="#fff4d8" stopOpacity=".95"/><stop offset=".15" stopColor="#ffc98a" stopOpacity=".5"/><stop offset="1" stopColor="#ffb06a" stopOpacity="0"/></radialGradient>
      <linearGradient id="kp-mtn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#d6cfe6"/><stop offset=".4" stopColor="#ada5c6"/><stop offset="1" stopColor="#c9a9b0" stopOpacity=".4"/></linearGradient>
      <linearGradient id="kp-glow2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff4ec"/><stop offset=".45" stopColor="#f7c6b2"/><stop offset="1" stopColor="#e5a493" stopOpacity=".5"/></linearGradient>
      <linearGradient id="kp-haze" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f4c99f" stopOpacity="0"/><stop offset=".6" stopColor="#f4c99f" stopOpacity=".5"/><stop offset="1" stopColor="#eeb48a" stopOpacity=".25"/></linearGradient>
      <linearGradient id="kp-road" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8f6f6c"/><stop offset=".25" stopColor="#4f3d46"/><stop offset="1" stopColor="#211a23"/></linearGradient>
      <linearGradient id="kp-shadeL" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#140c18" stopOpacity=".5"/><stop offset="1" stopColor="#140c18" stopOpacity=".12"/></linearGradient>
      <linearGradient id="kp-warmR" x1="1" y1="0" x2="0" y2="0"><stop offset="0" stopColor="#ffcf9a" stopOpacity=".05"/><stop offset="1" stopColor="#ffcf9a" stopOpacity=".3"/></linearGradient>
      <linearGradient id="kp-glass" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#b4c3cf"/><stop offset="1" stopColor="#5d6f80"/></linearGradient>
      <filter id="kp-soft"><feGaussianBlur stdDeviation="5"/></filter>
      <filter id="kp-forest" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".9 .55" numOctaves="3" seed="4" result="n"/><feColorMatrix in="n" values="0 0 0 0 .08 0 0 0 0 .12 0 0 0 0 .1 1.5 0 0 0 -.62" result="d"/><feComposite in="d" in2="SourceGraphic" operator="in" result="t"/><feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="t"/></feMerge></filter>
      <path id="kp-f1" d="M145 382 Q128 396 110 412"/><path id="kp-f2" d="M145 382 Q162 396 182 410"/>
      <pattern id="kp-brick" width="12" height="6" patternUnits="userSpaceOnUse"><rect width="12" height="6" fill="#9b4733"/><path d="M0 2.75H12M0 5.75H12M3 0V2.75M9 2.75V5.75" stroke="#7a3526" strokeWidth=".5"/></pattern>
      <pattern id="kp-tile" width="6" height="6" patternUnits="userSpaceOnUse"><rect width="6" height="6" fill="#45332e"/><path d="M0 0V6" stroke="#2f221f"/><path d="M0 5.5H6" stroke="#5a443c" strokeWidth=".6"/></pattern>
      <pattern id="kp-lat" width="4" height="4" patternUnits="userSpaceOnUse"><rect width="4" height="4" fill="#1d120d"/><path d="M0 0L4 4M4 0L0 4" stroke="#6b4a2e" strokeWidth=".7"/></pattern>
      <pattern id="kp-lat2" width="4" height="4" patternUnits="userSpaceOnUse"><rect width="4" height="4" fill="#22150f"/><path d="M2 0V4M0 2H4" stroke="#6b4a2e" strokeWidth=".7"/></pattern>
      <pattern id="kp-latw" width="4" height="4" patternUnits="userSpaceOnUse"><rect width="4" height="4" fill="#f2b45e"/><path d="M0 0L4 4M4 0L0 4" stroke="#6b4a2e" strokeWidth=".7"/></pattern>
      <pattern id="kp-plank" width="5" height="10" patternUnits="userSpaceOnUse"><rect width="5" height="10" fill="#5d3b26"/><path d="M0 0V10" stroke="#3f2718"/></pattern>
      <pattern id="kp-shut" width="10" height="4" patternUnits="userSpaceOnUse"><rect width="10" height="4" fill="#8b9095"/><path d="M0 3.5H10" stroke="#6c7176"/></pattern>
      <symbol id="kp-hA" viewBox="0 0 110 170" overflow="visible"><rect x="0" y="30" width="110" height="140" fill="url(#kp-brick)"/><path d="M-6 30 L6 8 H104 L116 30 Z" fill="url(#kp-tile)"/><rect x="-6" y="28" width="122" height="5" fill="#2a1b17"/><path d="M6 46 L0 33 M24 46 L20 33 M42 46 L40 33 M68 46 L70 33 M86 46 L90 33 M104 46 L110 33" stroke="#3a2418" strokeWidth="2"/><g fill="#3a2418"><rect x="12" y="36" width="16" height="18"/><rect x="47" y="36" width="16" height="18"/><rect x="82" y="36" width="16" height="18"/></g><rect x="14" y="38" width="12" height="14" fill="url(#kp-lat)"/><rect x="49" y="38" width="12" height="14" fill="url(#kp-latw)"/><rect x="84" y="38" width="12" height="14" fill="url(#kp-lat)"/><rect x="0" y="58" width="110" height="3" fill="#6e2c20"/><rect x="22" y="62" width="66" height="5" fill="#3a2418"/><rect x="26" y="67" width="58" height="34" fill="#3a2418"/><g fill="url(#kp-lat)"><rect x="29" y="70" width="16" height="28"/><rect x="47" y="70" width="16" height="28"/><rect x="65" y="70" width="16" height="28"/><rect x="6" y="72" width="10" height="20"/><rect x="94" y="72" width="10" height="20"/></g><rect x="0" y="105" width="110" height="3" fill="#6e2c20"/><g fill="#3a2418"><rect x="10" y="112" width="24" height="18"/><rect x="43" y="112" width="24" height="18"/><rect x="76" y="112" width="24" height="18"/></g><g fill="url(#kp-lat2)"><rect x="12" y="114" width="20" height="14"/><rect x="45" y="114" width="20" height="14"/><rect x="78" y="114" width="20" height="14"/></g><rect x="0" y="134" width="110" height="3" fill="#6e2c20"/><rect x="6" y="140" width="30" height="30" fill="url(#kp-plank)"/><rect x="74" y="140" width="30" height="30" fill="url(#kp-plank)"/><rect x="42" y="138" width="26" height="32" fill="#3a2418"/><rect x="46" y="142" width="18" height="28" fill="#1c110c"/></symbol>
      <symbol id="kp-hB" viewBox="0 0 100 150" overflow="visible"><rect x="0" y="26" width="100" height="124" fill="url(#kp-brick)"/><rect x="0" y="26" width="100" height="30" fill="#e4d6c0"/><path d="M-6 26 L6 6 H94 L106 26 Z" fill="url(#kp-tile)"/><rect x="-6" y="24" width="112" height="5" fill="#2a1b17"/><path d="M6 40 L0 29 M28 40 L24 29 M50 40 L50 29 M72 40 L76 29 M94 40 L100 29" stroke="#3a2418" strokeWidth="2"/><g fill="#3a2418"><rect x="14" y="34" width="14" height="16"/><rect x="43" y="34" width="14" height="16"/><rect x="72" y="34" width="14" height="16"/></g><g fill="url(#kp-lat)"><rect x="16" y="36" width="10" height="12"/><rect x="45" y="36" width="10" height="12"/><rect x="74" y="36" width="10" height="12"/></g><rect x="0" y="56" width="100" height="3" fill="#6e2c20"/><g fill="#3a2418"><rect x="10" y="64" width="22" height="28"/><rect x="39" y="62" width="22" height="30"/><rect x="68" y="64" width="22" height="28"/></g><rect x="13" y="67" width="16" height="22" fill="url(#kp-lat)"/><rect x="42" y="65" width="16" height="24" fill="url(#kp-latw)"/><rect x="71" y="67" width="16" height="22" fill="url(#kp-lat)"/><rect x="0" y="98" width="100" height="3" fill="#6e2c20"/><g fill="#3a2418"><rect x="12" y="105" width="18" height="14"/><rect x="41" y="105" width="18" height="14"/><rect x="70" y="105" width="18" height="14"/></g><g fill="url(#kp-lat2)"><rect x="14" y="107" width="14" height="10"/><rect x="43" y="107" width="14" height="10"/><rect x="72" y="107" width="14" height="10"/></g><rect x="6" y="124" width="40" height="26" fill="url(#kp-plank)"/><rect x="54" y="124" width="40" height="26" fill="url(#kp-plank)"/></symbol>
      <symbol id="kp-pag" viewBox="0 0 180 300" overflow="visible"><rect x="0" y="274" width="180" height="26" fill="#8a4230"/><rect x="0" y="274" width="180" height="3" fill="#b8664c"/><rect x="14" y="250" width="152" height="24" fill="#8f4532"/><rect x="14" y="250" width="152" height="3" fill="#bd6a50"/><rect x="28" y="228" width="124" height="22" fill="#944834"/><rect x="28" y="228" width="124" height="3" fill="#c26e53"/><rect x="52" y="170" width="76" height="58" fill="url(#kp-brick)"/><g fill="#2a1a12"><rect x="60" y="188" width="16" height="40"/><rect x="82" y="184" width="16" height="44"/><rect x="104" y="188" width="16" height="40"/></g><path d="M80 184 Q90 168 100 184 Z" fill="#d8a63a"/><path d="M54 172 L30 150 M66 172 L50 150 M78 172 L70 150 M102 172 L110 150 M114 172 L130 150 M126 172 L150 150" stroke="#3a2418" strokeWidth="3"/><path d="M2 152 Q22 148 32 142 L72 112 H108 L148 142 Q158 148 178 152 L170 158 H10 Z" fill="#3d2f2b"/><path d="M2 152 Q22 148 32 142 L72 112" stroke="#f0b66a" strokeWidth="2" fill="none"/><rect x="64" y="98" width="52" height="16" fill="#3a2418"/><path d="M66 100 L52 86 M80 100 L72 86 M100 100 L108 86 M114 100 L128 86" stroke="#3a2418" strokeWidth="2.5"/><path d="M22 102 Q36 98 44 94 L76 70 H104 L136 94 Q144 98 158 102 L150 107 H30 Z" fill="#3d2f2b"/><path d="M22 102 Q36 98 44 94 L76 70" stroke="#f0b66a" strokeWidth="2" fill="none"/><rect x="74" y="56" width="32" height="16" fill="#3a2418"/><path d="M40 60 Q50 57 56 54 L82 34 H98 L124 54 Q130 57 140 60 L134 64 H46 Z" fill="#c9932f"/><path d="M84 34 Q90 12 96 34 Z" fill="#e2b04a"/><path d="M90 14 V2" stroke="#e2b04a" strokeWidth="2"/><path d="M84 6 H96 L90 0 Z" fill="#e2b04a"/><rect x="88" y="36" width="4" height="134" fill="#e0aa45" opacity=".9"/><g fill="#e2b04a"><circle cx="8" cy="156" r="2.5"/><circle cx="172" cy="156" r="2.5"/><circle cx="26" cy="106" r="2.2"/><circle cx="154" cy="106" r="2.2"/><circle cx="44" cy="62" r="2"/><circle cx="136" cy="62" r="2"/></g></symbol>
    </>
  )
}

/** Sky, clouds and low sun. */
export function PhoneBack() {
  return (
    <>
      <rect x="-300" width="990" height="844" fill="url(#kp-sky)"/>
      <ellipse cx="120" cy="160" rx="120" ry="5" fill="#f3b8a6" opacity=".35" filter="url(#kp-soft)"/><ellipse cx="300" cy="200" rx="110" ry="5" fill="#e9a7a0" opacity=".3" filter="url(#kp-soft)"/>
      <circle cx="150" cy="430" r="300" fill="url(#kp-sun)"/>
    </>
  )
}

/** Himalaya ridge with alpenglow and haze. */
export function PhonePeaks() {
  return (
    <>
      <path d="M-300 330 L0 330 L22 318 L40 300 L58 306 L76 288 L92 296 L110 276 L126 264 L140 270 L156 284 L172 278 L190 262 L204 252 L216 258 L230 272 L246 266 L262 280 L280 270 L296 258 L310 264 L326 280 L344 286 L362 296 L390 304 L690 304 L690 430 L-300 430 Z" fill="url(#kp-mtn)"/>
      <g fill="url(#kp-glow2)"><path d="M172 278 L190 262 L204 252 L208 282 L196 302 L176 298 Z"/><path d="M280 270 L296 258 L300 286 L286 298 Z"/><path d="M246 266 L262 280 L250 300 L240 292 Z"/></g>
      <path d="M0 330 L22 318 L40 300 L58 306 L76 288 L92 296 L110 276 L126 264 L140 270" stroke="#fff2df" strokeWidth="1.2" fill="none" opacity=".7"/>
      <rect x="-300" y="270" width="990" height="160" fill="url(#kp-haze)"/>
    </>
  )
}

/** Valley rim, forested hills and Swayambhu with its stupa. */
export function PhoneHills() {
  return (
    <>
      <path d="M-300 404 L0 404 C60 396 120 392 200 398 S320 390 390 394 L690 394 L690 460 L-300 460 Z" fill="#8e86a2" opacity=".85"/>
      <path d="M-300 402 L0 402 C40 388 90 376 140 384 C180 390 210 402 240 416 L240 480 L-300 480 Z" fill="#55607a" filter="url(#kp-forest)"/>
      <path d="M200 420 C260 404 320 396 390 398 L690 398 L690 480 L200 480 Z" fill="#5d6179" filter="url(#kp-forest)"/>
      <rect x="-300" y="380" width="990" height="110" fill="url(#kp-haze)"/>
      <path d="M86 452 C102 430 124 412 145 406 C166 410 188 426 208 452 Z" fill="#44524c" filter="url(#kp-forest)"/>
      <path d="M126 411 Q126 404 128.5 399 Q131 404 131 411 Z M159 411 Q159 404 161.5 399 Q164 404 164 411 Z" fill="#ece3d6"/>
      <path d="M137 411 A8 6.5 0 0 1 153 411 Z" fill="#efe7dc"/><rect x="142" y="402" width="6" height="5" fill="#d9a03a"/>
      <path d="M145 381 L142 402 H148 Z" fill="#e3ad45"/><path d="M142 381 H148 L145 376 Z" fill="#e3ad45"/>
    </>
  )
}

/** Prayer flags strung from the stupa. */
export function PhoneFlags() {
  return (
    <>
      <g fill="none" strokeWidth="2.4"><use href="#kp-f1" stroke="#2f6fd6" strokeDasharray="2.4 9.6"/><use href="#kp-f1" stroke="#f7f1e6" strokeDasharray="2.4 9.6" strokeDashoffset="-2.4"/><use href="#kp-f1" stroke="#d93a2b" strokeDasharray="2.4 9.6" strokeDashoffset="-4.8"/><use href="#kp-f1" stroke="#2f9a5a" strokeDasharray="2.4 9.6" strokeDashoffset="-7.2"/><use href="#kp-f1" stroke="#f2c230" strokeDasharray="2.4 9.6" strokeDashoffset="-9.6"/><use href="#kp-f2" stroke="#2f6fd6" strokeDasharray="2.4 9.6"/><use href="#kp-f2" stroke="#f7f1e6" strokeDasharray="2.4 9.6" strokeDashoffset="-2.4"/><use href="#kp-f2" stroke="#d93a2b" strokeDasharray="2.4 9.6" strokeDashoffset="-4.8"/><use href="#kp-f2" stroke="#2f9a5a" strokeDasharray="2.4 9.6" strokeDashoffset="-7.2"/><use href="#kp-f2" stroke="#f2c230" strokeDasharray="2.4 9.6" strokeDashoffset="-9.6"/></g>
    </>
  )
}

/** Newari street, pagoda, road, facades, rooftop board frame, pole and wires. */
export function PhoneStreet() {
  return (
    <>
      <use href="#kp-hA" x="104" y="410" width="52" height="80.4"/><use href="#kp-hB" x="228" y="415" width="50" height="75"/><use href="#kp-hA" x="274" y="407" width="54" height="83.5"/>
      <rect x="100" y="400" width="200" height="92" fill="#f3c9a0" opacity=".14"/>
      <rect x="-300" y="488" width="990" height="356" fill="#76625b"/><rect x="100" y="486" width="200" height="8" fill="#9c5a44"/>
      <use href="#kp-pag" x="160" y="368" width="72" height="120"/>
      <path d="M-153.8 844 L180 488 L210 488 L543.8 844 Z" fill="url(#kp-road)"/>
      <path d="M195 490 L120 844 L270 844 Z" fill="#ffd9a8" opacity=".12" filter="url(#kp-soft)"/>
      <g fill="#f2e6c9" opacity=".6"><rect x="194.4" y="496" width="1.2" height="5"/><rect x="194.2" y="510" width="1.6" height="8"/><rect x="193.9" y="532" width="2.2" height="13"/><rect x="193.5" y="566" width="3" height="20"/><rect x="192.9" y="616" width="4.2" height="30"/><rect x="192.0" y="690" width="6" height="44"/><rect x="191.0" y="790" width="8" height="54"/></g>
      <path d="M-153.8 844 L180 488 M543.8 844 L210 488" stroke="#3a3036" strokeWidth="3"/>
      <path d="M-314.3 -344.2L116.1 360.0L116.1 366.6L-277.8 -225.7L-314.3 -225.7Z" fill="url(#kp-tile)"/><path d="M-314.3 -181.4L110 374.0L116.1 366.6L-277.8 -225.7Z" fill="#2a1b17"/><path d="M-314.3 -181.4L110.0 374.0L110.0 536.0L-314.3 782.9Z" fill="url(#kp-brick)"/>
      <path d="M-314.3 25.9L110.0 408.8L110.0 411.6L-314.3 42.3ZM-314.3 300.7L110.0 455.0L110.0 457.6L-314.3 316.1ZM-314.3 493.6L110.0 487.4L110.0 490.0L-314.3 509.0Z" fill="#6e2c20"/><path d="M-155.6 195.7L-14.9 312.1L-14.9 324.0L-155.6 215.6ZM6.1 329.4L58.9 373.0L58.9 380.8L6.1 340.1ZM73.2 384.8L87.1 396.4L87.1 402.5L73.2 391.8ZM94.3 402.4L103.5 410.0L103.5 415.2L94.3 408.1Z" fill="#3a2418"/><path d="M-122.6 105.6L-42.9 200.9L-42.9 250.5L-122.6 171.8ZM14.0 268.9L43.1 303.7L43.1 335.5L14.0 306.7ZM68.6 334.2L80.1 348.0L80.1 372.0L68.6 360.6ZM94.0 364.6L101.5 373.6L101.5 393.2L94.0 385.7ZM-136.5 233.5L-22.4 320.3L-22.4 394.5L-136.5 346.5ZM9.6 344.6L57.0 380.6L57.0 427.9L9.6 407.9ZM74.6 394.1L85.1 402.1L85.1 439.7L74.6 435.3ZM95.3 409.8L102.7 415.4L102.7 447.1L95.3 444.0ZM-122.6 400.5L-42.9 422.0L-42.9 471.6L-122.6 466.7ZM14.0 437.3L43.1 445.1L43.1 476.8L14.0 475.1ZM68.6 451.9L80.1 455.1L80.1 479.1L68.6 478.4ZM94.0 458.8L101.5 460.8L101.5 480.4L94.0 479.9ZM66.4 499.0L78.3 497.8L78.3 554.4L66.4 561.4Z" fill="#3a2418"/>
      <path d="M-114.8 126.2L-47.4 204.3L-47.4 237.2L-114.8 168.2ZM16.6 278.5L41.2 307.1L41.2 328.0L16.6 302.8ZM69.8 340.2L79.1 351.0L79.1 366.7L69.8 357.3ZM94.8 369.2L100.8 376.2L100.8 389.0L94.8 382.9ZM-130.8 245.7L-91.4 274.7L-91.4 358.5L-130.8 341.0ZM-78.0 284.6L-53.8 302.4L-53.8 375.2L-78.0 364.5ZM-43.6 309.9L-24.9 323.7L-24.9 388.1L-43.6 379.8ZM13.6 352.0L26.5 361.6L26.5 410.9L13.6 405.2ZM31.2 365.0L41.9 372.9L41.9 417.8L31.2 413.1ZM45.8 375.8L54.7 382.3L54.7 423.5L45.8 419.5ZM75.4 397.6L84.5 404.3L84.5 436.7L75.4 432.7ZM95.9 412.6L102.2 417.3L102.2 444.6L95.9 441.8Z" fill="url(#kp-lat)"/><path d="M-114.8 413.9L-47.4 429.6L-47.4 462.5L-114.8 455.9ZM16.6 444.5L41.2 450.2L41.2 471.1L16.6 468.7ZM69.8 456.9L79.1 459.0L79.1 474.8L69.8 473.9ZM94.8 462.7L100.8 464.1L100.8 476.9L94.8 476.3Z" fill="url(#kp-lat2)"/><path d="M-254.1 543.7L-28.8 514.9L-28.8 616.8L-254.1 747.8ZM7.3 510.3L54.4 504.2L54.4 568.3L7.3 595.8ZM86.7 500.1L104.9 497.8L104.9 539.0L86.7 549.5Z" fill="url(#kp-plank)"/><path d="M68.6 504.8L76.5 503.7L76.5 555.5L68.6 560.1Z" fill="#1c110c"/>
      <path d="M-146.4 46.1L-125.4 19.9M-53.3 165.9L-38.0 146.8M0.0 234.4L12.0 219.4M34.5 278.8L44.4 266.5M58.6 309.9L67.0 299.4M76.5 332.9L83.8 323.7M90.2 350.5L96.7 342.4M101.1 364.6L106.9 357.3M110.0 375.9L115.3 369.4" stroke="#3a2418" strokeWidth="2.5" fill="none"/><path d="M-314.3 -181.4L110.0 374.0L110.0 536.0L-314.3 782.9Z" fill="url(#kp-shadeL)"/>
      <g fill="#2b2428"><path d="M318 248 H324 V326 H318 Z"/><path d="M359 250 H364 V272 H359 Z"/><path d="M109 243 L368 250 L368 254 L109 247 Z"/></g>
      <path d="M200 247 L300 350" stroke="#2b2428" strokeWidth="2.5"/>
      <path d="M701.3 -210.8L296.0 347.0L296.0 356.5L701.3 -163.0Z" fill="#b9a189"/><path d="M701.3 -163.0L296.0 356.5L296.0 547.0L701.3 792.7Z" fill="#d2bba3"/><path d="M587.4 34.9L488.4 148.7L488.4 220.7L587.4 131.1ZM452.3 190.1L401.5 248.5L401.5 299.2L452.3 253.3ZM379.7 273.6L347.4 310.7L347.4 348.1L379.7 318.9ZM335.2 324.8L318.6 343.8L318.6 374.1L335.2 359.2ZM311.8 351.7L301.1 364.0L301.1 390.0L311.8 380.4ZM587.4 205.2L488.4 276.0L488.4 348.0L587.4 301.5ZM452.3 301.8L401.5 338.1L401.5 388.8L452.3 365.0ZM379.7 353.8L347.4 376.9L347.4 414.2L379.7 399.1ZM335.2 385.6L318.6 397.5L318.6 427.8L335.2 420.0ZM311.8 402.4L301.1 410.0L301.1 436.0L311.8 431.0ZM587.4 375.6L488.4 403.4L488.4 475.4L587.4 471.8ZM452.3 413.5L401.5 427.8L401.5 478.5L452.3 476.7ZM379.7 433.9L347.4 443.0L347.4 480.4L379.7 479.2ZM335.2 446.4L318.6 451.1L318.6 481.4L335.2 480.8ZM311.8 453.0L301.1 456.0L301.1 482.0L311.8 481.7Z" fill="url(#kp-glass)"/>
      <path d="M384.7 500.5L331.5 496.4L331.5 509.3L384.7 518.4Z" fill="#b8322a"/><path d="M326.4 496.0L299.0 493.9L299.0 503.7L326.4 508.4Z" fill="#2f5fa8"/><path d="M560.0 514.2L397.5 501.5L397.5 520.7L560.0 548.6Z" fill="#2e7d4f"/><path d="M701.3 525.1L602.6 517.5L602.6 555.9L701.3 572.9Z" fill="#b8322a"/><path d="M677.9 587.1L602.6 571.3L602.6 732.9L677.9 778.6ZM560.0 562.4L401.5 529.1L401.5 611.0L560.0 707.1ZM383.0 525.3L333.3 514.8L333.3 569.6L383.0 599.8ZM326.4 513.4L300.0 507.8L300.0 549.5L326.4 565.4Z" fill="url(#kp-shut)"/><path d="M701.3 -163.0L296.0 356.5L296.0 547.0L701.3 792.7Z" fill="url(#kp-warmR)"/>
      <path d="M119 380 H123 L124 548 H118 Z" fill="#7a6e70"/><rect x="108" y="384" width="26" height="3" fill="#4d4448"/>
      <g fill="none" stroke="#1a1418" strokeWidth="1.3"><path d="M108 386 Q60 380 0 334 M134 386 Q70 398 0 366"/></g>
    </>
  )
}

/** Himalayan 450, seen from behind, riding on the left. */
export function PhoneBike() {
  return (
    <>
      <g transform="translate(-60 0)">
      <path d="M150 838 L240 838 L330 844 L120 844 Z" fill="#0d0a10" opacity=".5"/>
      <path d="M160 720 Q195 706 230 720 L226 790 Q195 798 164 790 Z" fill="#34392f"/>
      <path d="M163 730 Q140 748 128 768 M227 730 Q250 748 262 768" stroke="#30342c" strokeWidth="16" strokeLinecap="round" fill="none"/>
      <ellipse cx="195" cy="690" rx="23" ry="26" fill="#1e1b24"/><path d="M174 682 Q176 668 188 664" stroke="#ffcf8a" strokeWidth="2.5" fill="none"/>
      <rect x="178" y="796" width="34" height="9" rx="4" fill="#ff3b2f"/><rect x="180" y="808" width="30" height="36" rx="10" fill="#121114"/>
      </g>
    </>
  )
}
