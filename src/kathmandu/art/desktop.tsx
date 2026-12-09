// Generated once from the approved design canvas (board 01, Hero keyframe, desktop) by a one-off converter.
// Coordinates are design-stage pixels. Layers are composed in ../Hero.tsx; edit with care.

/** Gradients, patterns, filters and symbols shared by every desktop layer. */
export function DesktopDefs() {
  return (
    <>
      <linearGradient id="k-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#23243f"/><stop offset=".3" stopColor="#4b3f63"/><stop offset=".52" stopColor="#c47c6e"/><stop offset=".68" stopColor="#f0b98a"/><stop offset=".8" stopColor="#f7d8ab"/></linearGradient>
      <radialGradient id="k-sun" cx="556" cy="446" r="640" gradientUnits="userSpaceOnUse"><stop offset="0" stopColor="#fff4d8" stopOpacity=".95"/><stop offset=".14" stopColor="#ffc98a" stopOpacity=".55"/><stop offset="1" stopColor="#ffb06a" stopOpacity="0"/></radialGradient>
      <linearGradient id="k-mtn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#d6cfe6"/><stop offset=".35" stopColor="#ada5c6"/><stop offset="1" stopColor="#c9a9b0" stopOpacity=".4"/></linearGradient>
      <linearGradient id="k-glow2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff4ec"/><stop offset=".45" stopColor="#f7c6b2"/><stop offset="1" stopColor="#e5a493" stopOpacity=".5"/></linearGradient>
      <linearGradient id="k-haze" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f4c99f" stopOpacity="0"/><stop offset=".6" stopColor="#f4c99f" stopOpacity=".5"/><stop offset="1" stopColor="#eeb48a" stopOpacity=".25"/></linearGradient>
      <linearGradient id="k-road" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8f6f6c"/><stop offset=".25" stopColor="#4f3d46"/><stop offset="1" stopColor="#211a23"/></linearGradient>
      <linearGradient id="k-shadeL" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#140c18" stopOpacity=".5"/><stop offset="1" stopColor="#140c18" stopOpacity=".12"/></linearGradient>
      <linearGradient id="k-warmR" x1="1" y1="0" x2="0" y2="0"><stop offset="0" stopColor="#ffcf9a" stopOpacity=".05"/><stop offset="1" stopColor="#ffcf9a" stopOpacity=".3"/></linearGradient>
      <linearGradient id="k-glass" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#b4c3cf"/><stop offset="1" stopColor="#5d6f80"/></linearGradient>
      <radialGradient id="k-glow" cx=".5" cy=".5" r=".5"><stop offset="0" stopColor="#ff5a3c" stopOpacity=".8"/><stop offset="1" stopColor="#ff5a3c" stopOpacity="0"/></radialGradient>
      <radialGradient id="k-glint" cx=".5" cy=".5" r=".5"><stop offset="0" stopColor="#fffbe8"/><stop offset="1" stopColor="#ffd27a" stopOpacity="0"/></radialGradient>
      <pattern id="k-brick" width="12" height="6" patternUnits="userSpaceOnUse"><rect width="12" height="6" fill="#9b4733"/><path d="M0 2.75H12M0 5.75H12M3 0V2.75M9 2.75V5.75" stroke="#7a3526" strokeWidth=".5"/></pattern>
      <pattern id="k-brickL" width="24" height="12" patternUnits="userSpaceOnUse"><rect width="24" height="12" fill="#8f4130"/><path d="M0 5.5H24M0 11.5H24M6 0V5.5M18 5.5V11.5" stroke="#6b2c21" strokeWidth="1"/></pattern>
      <pattern id="k-tile" width="6" height="6" patternUnits="userSpaceOnUse"><rect width="6" height="6" fill="#45332e"/><path d="M0 0V6" stroke="#2f221f"/><path d="M0 5.5H6" stroke="#5a443c" strokeWidth=".6"/></pattern>
      <pattern id="k-tileL" width="14" height="14" patternUnits="userSpaceOnUse"><rect width="14" height="14" fill="#3f2f2b"/><path d="M0 0V14" stroke="#2a1f1c" strokeWidth="2"/><path d="M0 13H14" stroke="#55413a"/></pattern>
      <pattern id="k-lat" width="4" height="4" patternUnits="userSpaceOnUse"><rect width="4" height="4" fill="#1d120d"/><path d="M0 0L4 4M4 0L0 4" stroke="#6b4a2e" strokeWidth=".7"/></pattern>
      <pattern id="k-lat2" width="4" height="4" patternUnits="userSpaceOnUse"><rect width="4" height="4" fill="#22150f"/><path d="M2 0V4M0 2H4" stroke="#6b4a2e" strokeWidth=".7"/></pattern>
      <pattern id="k-latw" width="4" height="4" patternUnits="userSpaceOnUse"><rect width="4" height="4" fill="#f2b45e"/><path d="M0 0L4 4M4 0L0 4" stroke="#6b4a2e" strokeWidth=".7"/></pattern>
      <pattern id="k-plank" width="5" height="10" patternUnits="userSpaceOnUse"><rect width="5" height="10" fill="#5d3b26"/><path d="M0 0V10" stroke="#3f2718"/></pattern>
      <pattern id="k-shut" width="10" height="4" patternUnits="userSpaceOnUse"><rect width="10" height="4" fill="#8b9095"/><path d="M0 3.5H10" stroke="#6c7176"/></pattern>
      <filter id="k-forest" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".9 .55" numOctaves="3" seed="4" result="n"/><feColorMatrix in="n" values="0 0 0 0 .08 0 0 0 0 .12 0 0 0 0 .1 1.5 0 0 0 -.62" result="d"/><feComposite in="d" in2="SourceGraphic" operator="in" result="t"/><feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="t"/></feMerge></filter>
      <filter id="k-soft"><feGaussianBlur stdDeviation="6"/></filter>
      <filter id="k-cloud"><feGaussianBlur stdDeviation="4"/></filter>
      <path id="k-f1" d="M455 360 Q420 400 380 438"/>
      <path id="k-f2" d="M455 360 Q500 400 540 434"/>
      <symbol id="k-hA" viewBox="0 0 110 170" overflow="visible"><rect x="0" y="30" width="110" height="140" fill="url(#k-brick)"/><path d="M-6 30 L6 8 H104 L116 30 Z" fill="url(#k-tile)"/><rect x="-6" y="28" width="122" height="5" fill="#2a1b17"/><path d="M6 46 L0 33 M24 46 L20 33 M42 46 L40 33 M68 46 L70 33 M86 46 L90 33 M104 46 L110 33" stroke="#3a2418" strokeWidth="2"/><g fill="#3a2418"><rect x="12" y="36" width="16" height="18"/><rect x="47" y="36" width="16" height="18"/><rect x="82" y="36" width="16" height="18"/></g><rect x="14" y="38" width="12" height="14" fill="url(#k-lat)"/><rect x="49" y="38" width="12" height="14" fill="url(#k-latw)"/><rect x="84" y="38" width="12" height="14" fill="url(#k-lat)"/><rect x="0" y="58" width="110" height="3" fill="#6e2c20"/><rect x="22" y="62" width="66" height="5" fill="#3a2418"/><rect x="26" y="67" width="58" height="34" fill="#3a2418"/><g fill="url(#k-lat)"><rect x="29" y="70" width="16" height="28"/><rect x="47" y="70" width="16" height="28"/><rect x="65" y="70" width="16" height="28"/><rect x="6" y="72" width="10" height="20"/><rect x="94" y="72" width="10" height="20"/></g><rect x="0" y="105" width="110" height="3" fill="#6e2c20"/><g fill="#3a2418"><rect x="10" y="112" width="24" height="18"/><rect x="43" y="112" width="24" height="18"/><rect x="76" y="112" width="24" height="18"/></g><g fill="url(#k-lat2)"><rect x="12" y="114" width="20" height="14"/><rect x="45" y="114" width="20" height="14"/><rect x="78" y="114" width="20" height="14"/></g><rect x="0" y="134" width="110" height="3" fill="#6e2c20"/><rect x="6" y="140" width="30" height="30" fill="url(#k-plank)"/><rect x="74" y="140" width="30" height="30" fill="url(#k-plank)"/><rect x="42" y="138" width="26" height="32" fill="#3a2418"/><rect x="46" y="142" width="18" height="28" fill="#1c110c"/></symbol>
      <symbol id="k-hB" viewBox="0 0 100 150" overflow="visible"><rect x="0" y="26" width="100" height="124" fill="url(#k-brick)"/><rect x="0" y="26" width="100" height="30" fill="#e4d6c0"/><path d="M-6 26 L6 6 H94 L106 26 Z" fill="url(#k-tile)"/><rect x="-6" y="24" width="112" height="5" fill="#2a1b17"/><path d="M6 40 L0 29 M28 40 L24 29 M50 40 L50 29 M72 40 L76 29 M94 40 L100 29" stroke="#3a2418" strokeWidth="2"/><g fill="#3a2418"><rect x="14" y="34" width="14" height="16"/><rect x="43" y="34" width="14" height="16"/><rect x="72" y="34" width="14" height="16"/></g><g fill="url(#k-lat)"><rect x="16" y="36" width="10" height="12"/><rect x="45" y="36" width="10" height="12"/><rect x="74" y="36" width="10" height="12"/></g><rect x="0" y="56" width="100" height="3" fill="#6e2c20"/><g fill="#3a2418"><rect x="10" y="64" width="22" height="28"/><rect x="39" y="62" width="22" height="30"/><rect x="68" y="64" width="22" height="28"/></g><rect x="13" y="67" width="16" height="22" fill="url(#k-lat)"/><rect x="42" y="65" width="16" height="24" fill="url(#k-latw)"/><rect x="71" y="67" width="16" height="22" fill="url(#k-lat)"/><rect x="0" y="98" width="100" height="3" fill="#6e2c20"/><g fill="#3a2418"><rect x="12" y="105" width="18" height="14"/><rect x="41" y="105" width="18" height="14"/><rect x="70" y="105" width="18" height="14"/></g><g fill="url(#k-lat2)"><rect x="14" y="107" width="14" height="10"/><rect x="43" y="107" width="14" height="10"/><rect x="72" y="107" width="14" height="10"/></g><rect x="6" y="124" width="40" height="26" fill="url(#k-plank)"/><rect x="54" y="124" width="40" height="26" fill="url(#k-plank)"/></symbol>
      <symbol id="k-pag" viewBox="0 0 180 300" overflow="visible"><rect x="0" y="274" width="180" height="26" fill="#8a4230"/><rect x="0" y="274" width="180" height="3" fill="#b8664c"/><rect x="14" y="250" width="152" height="24" fill="#8f4532"/><rect x="14" y="250" width="152" height="3" fill="#bd6a50"/><rect x="28" y="228" width="124" height="22" fill="#944834"/><rect x="28" y="228" width="124" height="3" fill="#c26e53"/><rect x="52" y="170" width="76" height="58" fill="url(#k-brick)"/><g fill="#2a1a12"><rect x="60" y="188" width="16" height="40"/><rect x="82" y="184" width="16" height="44"/><rect x="104" y="188" width="16" height="40"/></g><path d="M80 184 Q90 168 100 184 Z" fill="#d8a63a"/><path d="M54 172 L30 150 M66 172 L50 150 M78 172 L70 150 M102 172 L110 150 M114 172 L130 150 M126 172 L150 150" stroke="#3a2418" strokeWidth="3"/><path d="M2 152 Q22 148 32 142 L72 112 H108 L148 142 Q158 148 178 152 L170 158 H10 Z" fill="#3d2f2b"/><path d="M2 152 Q22 148 32 142 L72 112" stroke="#f0b66a" strokeWidth="2" fill="none"/><rect x="64" y="98" width="52" height="16" fill="#3a2418"/><path d="M66 100 L52 86 M80 100 L72 86 M100 100 L108 86 M114 100 L128 86" stroke="#3a2418" strokeWidth="2.5"/><path d="M22 102 Q36 98 44 94 L76 70 H104 L136 94 Q144 98 158 102 L150 107 H30 Z" fill="#3d2f2b"/><path d="M22 102 Q36 98 44 94 L76 70" stroke="#f0b66a" strokeWidth="2" fill="none"/><rect x="74" y="56" width="32" height="16" fill="#3a2418"/><path d="M40 60 Q50 57 56 54 L82 34 H98 L124 54 Q130 57 140 60 L134 64 H46 Z" fill="#c9932f"/><path d="M84 34 Q90 12 96 34 Z" fill="#e2b04a"/><path d="M90 14 V2" stroke="#e2b04a" strokeWidth="2"/><path d="M84 6 H96 L90 0 Z" fill="#e2b04a"/><rect x="88" y="36" width="4" height="134" fill="#e0aa45" opacity=".9"/><g fill="#e2b04a"><circle cx="8" cy="156" r="2.5"/><circle cx="172" cy="156" r="2.5"/><circle cx="26" cy="106" r="2.2"/><circle cx="154" cy="106" r="2.2"/><circle cx="44" cy="62" r="2"/><circle cx="136" cy="62" r="2"/></g></symbol>
    </>
  )
}

/** Sky, clouds, low sun and sun rays. */
export function DesktopBack() {
  return (
    <>
      <rect x="-420" width="2280" height="660" fill="url(#k-sky)"/>
      <g filter="url(#k-cloud)"><ellipse cx="300" cy="190" rx="260" ry="9" fill="#f3b8a6" opacity=".45"/><ellipse cx="1100" cy="158" rx="300" ry="11" fill="#e9a7a0" opacity=".35"/><ellipse cx="760" cy="118" rx="200" ry="7" fill="#d99aa2" opacity=".3"/></g>
      <circle cx="556" cy="446" r="640" fill="url(#k-sun)"/>
      <g fill="#fff1d6" opacity=".06" filter="url(#k-soft)"><path d="M556 446 L120 0 L200 0 Z"/><path d="M556 446 L380 0 L440 0 Z"/><path d="M556 446 L620 0 L700 0 Z"/><path d="M556 446 L860 0 L960 0 Z"/></g>
    </>
  )
}

/** Himalaya ridge with alpenglow and haze. */
export function DesktopPeaks() {
  return (
    <>
      <path d="M-420 396 L-372 384 L-330 362 L-296 346 L-262 352 L-226 330 L-190 340 L-150 322 L-112 334 L-76 350 L-38 364 L0 372 L40 360 L78 344 L112 322 L138 306 L160 312 L186 296 L214 318 L246 300 L272 276 L296 288 L318 282 L346 300 L380 292 L410 306 L446 290 L478 304 L512 296 L548 312 L580 300 L612 284 L640 290 L668 262 L694 246 L716 232 L736 224 L752 236 L770 248 L796 262 L826 256 L852 272 L884 266 L912 250 L938 236 L962 226 L984 238 L1008 254 L1034 262 L1062 250 L1090 236 L1116 246 L1146 268 L1178 276 L1210 270 L1244 288 L1282 282 L1320 296 L1360 290 L1400 304 L1440 300 L1478 290 L1514 272 L1546 256 L1574 262 L1606 246 L1640 258 L1676 276 L1716 288 L1760 300 L1810 312 L1860 318 L1860 470 L-420 470 Z" fill="url(#k-mtn)"/>
      <g fill="url(#k-glow2)"><path d="M668 262 L694 246 L716 232 L736 224 L742 262 L726 300 L690 318 L660 300 Z"/><path d="M884 266 L912 250 L938 236 L962 226 L968 262 L950 300 L918 312 L890 296 Z"/><path d="M1034 262 L1062 250 L1090 236 L1094 272 L1076 304 L1046 310 Z"/><path d="M580 300 L612 284 L616 316 L590 326 Z"/><path d="M1178 276 L1210 270 L1214 300 L1190 310 Z"/><path d="M1244 288 L1282 282 L1284 310 L1258 316 Z"/></g>
      <path d="M744 240 L760 300 M772 252 L784 300 M968 240 L984 296 M992 248 L1002 290 M1098 252 L1110 296 M1216 282 L1226 306" stroke="#8e86ab" strokeWidth="1.2" opacity=".55"/>
      <path d="M0 372 L40 360 L78 344 L112 322 L138 306 L160 312 L186 296 L214 318 L246 300 L272 276 L296 288 L318 282 L346 300 L380 292 L410 306 L446 290 L478 304 L512 296 L548 312" stroke="#fff2df" strokeWidth="1.4" fill="none" opacity=".7"/>
      <rect x="-420" y="300" width="2280" height="200" fill="url(#k-haze)"/>
    </>
  )
}

/** Valley rim, forested hills, terraces and Swayambhu with its stupa. */
export function DesktopHills() {
  return (
    <>
      <path d="M-420 412 C-280 404 -140 416 0 420 C120 408 220 404 320 410 S520 402 640 412 S880 398 1000 406 S1260 396 1440 404 C1580 410 1720 398 1860 404 L1860 480 L-420 480 Z" fill="#8e86a2" opacity=".85"/>
      <path d="M-420 470 C-280 466 -120 452 0 440 C60 420 150 392 250 380 C330 372 400 388 470 404 C540 420 600 432 660 446 L660 520 L-420 520 Z" fill="#55607a" filter="url(#k-forest)"/>
      <path d="M600 452 C700 430 800 414 900 410 C1000 406 1100 400 1200 408 C1300 414 1380 410 1440 404 C1580 396 1720 406 1860 412 L1860 520 L600 520 Z" fill="#5d6179" filter="url(#k-forest)"/>
      <path d="M40 470 C150 456 260 452 380 460 M60 486 C180 474 300 470 420 478 M720 470 C860 456 1000 452 1160 458 M760 486 C900 474 1040 470 1200 476" stroke="#d8b089" strokeWidth="1.2" fill="none" opacity=".22"/>
      <rect x="-420" y="390" width="2280" height="140" fill="url(#k-haze)"/>
      <path d="M320 476 C360 448 400 428 440 420 C470 416 500 420 530 430 C560 440 590 458 610 476 Z" fill="#44524c" filter="url(#k-forest)"/>
      <g fill="#44524c"><circle cx="360" cy="447" r="6"/><circle cx="380" cy="437" r="7"/><circle cx="401" cy="429" r="6"/><circle cx="420" cy="424" r="5"/><circle cx="492" cy="422" r="5"/><circle cx="512" cy="426" r="6"/><circle cx="532" cy="432" r="7"/><circle cx="553" cy="442" r="6"/><circle cx="574" cy="453" r="6"/></g>
      <path d="M421 424 Q421 410 426 400 Q431 410 431 424 Z M479 424 Q479 410 484 400 Q489 410 489 424 Z" fill="#ece3d6"/>
      <path d="M426 400 V395 M484 400 V395" stroke="#e3ad45" strokeWidth="1.4"/>
      <path d="M437 421 A18 14 0 0 1 473 421 Z" fill="#efe7dc"/>
      <path d="M462 408 A18 14 0 0 1 473 421" stroke="#ffd9a0" strokeWidth="1.6" fill="none"/>
      <rect x="450" y="399" width="10" height="9" fill="#d9a03a"/>
      <path d="M451.5 403 q1.5 -1.5 3 0 M455.5 403 q1.5 -1.5 3 0" stroke="#2b1d18" strokeWidth=".8" fill="none"/>
      <path d="M455 356 L449.5 399 L460.5 399 Z" fill="#e3ad45"/>
      <path d="M451.6 372 H458.4 M450.8 382 H459.2 M450.2 391 H459.8" stroke="#b07524" strokeWidth=".9"/>
      <path d="M449 356 H461 L455 348 Z" fill="#e3ad45"/>
      <circle cx="455" cy="358" r="10" fill="url(#k-glint)"/>
    </>
  )
}

/** Prayer flags strung from the stupa. */
export function DesktopFlags() {
  return (
    <>
      <g fill="none" strokeWidth="4"><use href="#k-f1" stroke="#2f6fd6" strokeDasharray="4 16"/><use href="#k-f1" stroke="#f7f1e6" strokeDasharray="4 16" strokeDashoffset="-4"/><use href="#k-f1" stroke="#d93a2b" strokeDasharray="4 16" strokeDashoffset="-8"/><use href="#k-f1" stroke="#2f9a5a" strokeDasharray="4 16" strokeDashoffset="-12"/><use href="#k-f1" stroke="#f2c230" strokeDasharray="4 16" strokeDashoffset="-16"/><use href="#k-f2" stroke="#2f6fd6" strokeDasharray="4 16"/><use href="#k-f2" stroke="#f7f1e6" strokeDasharray="4 16" strokeDashoffset="-4"/><use href="#k-f2" stroke="#d93a2b" strokeDasharray="4 16" strokeDashoffset="-8"/><use href="#k-f2" stroke="#2f9a5a" strokeDasharray="4 16" strokeDashoffset="-12"/><use href="#k-f2" stroke="#f2c230" strokeDasharray="4 16" strokeDashoffset="-16"/></g>
    </>
  )
}

/** Newari street: houses, pagoda, road, facades, rooftop board frame, lamps, poles, wires, dust. */
export function DesktopStreet() {
  return (
    <>
      <use href="#k-hA" x="300" y="436" width="105" height="162"/>
      <use href="#k-hB" x="402" y="460" width="96" height="144"/>
      <use href="#k-hA" x="494" y="434" width="110" height="170"/>
      <use href="#k-hB" x="598" y="456" width="100" height="150"/>
      <use href="#k-hA" x="792" y="438" width="108" height="167"/>
      <use href="#k-hB" x="896" y="458" width="100" height="150"/>
      <use href="#k-hA" x="992" y="432" width="112" height="173"/>
      <rect x="280" y="428" width="860" height="180" fill="#f3c9a0" opacity=".14"/>
      <rect x="-420" y="604" width="2280" height="296" fill="#76625b"/>
      <rect x="290" y="600" width="840" height="28" fill="#9c5a44"/><rect x="290" y="600" width="840" height="2" fill="#b9725a"/>
      <use href="#k-pag" x="616" y="316" width="172" height="287"/>
      <path d="M0 900 L160 900 L590 614 L540 614 L300 777 Z" fill="#6f5e58"/>
      <path d="M1300 900 L1440 900 L1120 775 L840 614 L810 614 Z" fill="#6f5e58"/>
      <path d="M160 900 L1300 900 L810 614 L590 614 Z" fill="url(#k-road)"/>
      <path d="M700 616 L520 900 L880 900 Z" fill="#ffd9a8" opacity=".14" filter="url(#k-soft)"/>
      <g fill="#f2e6c9" opacity=".6"><path d="M699.5 622 L701.8 622 L702.6 630 L700.2 630 Z"/><path d="M701.8 645 L704.4 645 L706.2 660 L703 660 Z"/><path d="M705.1 685 L709.5 685 L712.5 710 L707.3 710 Z"/><path d="M710.6 750 L717.8 750 L722.6 790 L714.2 790 Z"/><path d="M719 845 L729.4 845 L736 900 L724 900 Z"/></g>
      <path d="M160 900 L590 614 M1300 900 L810 614" stroke="#3a3036" strokeWidth="5"/>
      <path d="M-419.4 -431.2L317.2 291.0L317.2 310.4L-371.4 -232.5L-419.4 -232.5Z" fill="url(#k-tileL)"/>
      <path d="M-419.4 -174.9L300 331.0L317.2 310.4L-371.4 -232.5Z" fill="#2a1b17"/>
      <path d="M-419.4 -174.9L300.0 331.0L300.0 777.0L-419.4 1071.9Z" fill="url(#k-brickL)"/>
      <path d="M-419.4 93.1L300.0 426.9L300.0 434.5L-419.4 114.3ZM-419.4 448.5L300.0 554.0L300.0 561.1L-419.4 468.4ZM-419.4 697.9L300.0 643.2L300.0 650.3L-419.4 717.8Z" fill="#6e2c20"/>
      <path d="M-244.1 216.5L-30.1 306.3L-30.1 330.7L-244.1 248.1ZM12.9 324.3L133.7 375.0L133.7 393.9L12.9 347.3ZM156.8 384.7L200.4 403.0L200.4 419.7L156.8 402.8ZM228.2 414.6L265.5 430.3L265.5 444.8L228.2 430.4Z" fill="#3a2418"/>
      <path d="M-203.0 37.6L-82.1 114.6L-82.1 210.4L-203.0 148.2ZM30.1 186.0L91.3 224.9L91.3 299.5L30.1 268.1ZM161.5 269.6L190.9 288.3L190.9 350.7L161.5 335.6ZM236.4 317.3L258.3 331.2L258.3 385.4L236.4 374.1ZM-220.8 262.2L-44.6 329.2L-44.6 478.6L-220.8 446.8ZM20.4 354.0L128.5 395.1L128.5 509.7L20.4 490.3ZM161.5 407.6L196.4 420.9L196.4 522.0L161.5 515.7ZM231.7 434.4L262.5 446.1L262.5 533.9L231.7 528.3ZM-203.0 530.5L-82.1 541.5L-82.1 637.4L-203.0 641.2ZM30.1 551.7L99.1 558.0L99.1 631.7L30.1 633.9ZM161.5 563.7L190.9 566.4L190.9 628.8L161.5 629.7ZM236.4 570.5L258.3 572.5L258.3 626.7L236.4 627.4ZM161.5 680.7L196.4 676.3L196.4 819.5L161.5 833.8Z" fill="#3a2418"/>
      <path d="M-194.4 59.0L-88.7 124.4L-88.7 193.0L-194.4 136.7ZM34.9 200.9L87.3 233.3L87.3 286.5L34.9 258.7ZM164.6 281.1L188.1 295.6L188.1 340.2L164.6 327.7ZM238.7 327.0L256.2 337.8L256.2 376.4L238.7 367.1ZM-213.6 278.0L-159.8 297.7L-159.8 445.6L-213.6 435.1ZM-139.7 305.0L-100.8 319.3L-100.8 457.0L-139.7 449.5ZM-83.4 325.7L-49.4 338.1L-49.4 467.0L-83.4 460.4ZM29.2 366.9L54.2 376.0L54.2 487.2L29.2 482.3ZM65.6 380.2L88.1 388.4L88.1 493.7L65.6 489.4ZM98.3 392.2L122.2 400.9L122.2 500.4L98.3 495.7ZM164.0 416.2L194.2 427.3L194.2 514.3L164.0 508.5ZM233.6 441.7L260.8 451.7L260.8 527.3L233.6 522.0Z" fill="url(#k-lat)"/>
      <path d="M-194.4 547.3L-88.7 555.0L-88.7 623.5L-194.4 625.0ZM34.9 564.0L95.2 568.4L95.2 621.0L34.9 621.8ZM164.6 573.5L188.1 575.2L188.1 619.8L164.6 620.1ZM238.7 578.9L256.2 580.2L256.2 618.8L238.7 619.1Z" fill="url(#k-lat2)"/>
      <path d="M-344.3 762.0L-56.7 720.9L-56.7 923.3L-344.3 1041.2ZM15.4 710.6L128.5 694.4L128.5 847.3L15.4 893.7ZM222.1 681.1L274.5 673.6L274.5 787.5L222.1 808.9Z" fill="url(#k-plank)"/>
      <path d="M167.6 694.8L190.9 691.2L190.9 821.7L167.6 831.3Z" fill="#1c110c"/>
      <path d="M-419.4 -160.0L-381.0 -207.9M-299.6 -77.4L-265.4 -120.2M-203.0 -10.7L-172.1 -49.4M-123.4 44.2L-95.2 8.9M-56.7 90.2L-30.8 57.8M0.0 129.4L24.0 99.4M48.8 163.0L71.1 135.1M91.3 192.3L112.1 166.2M128.5 218.0L148.1 193.5M161.5 240.8L180.0 217.7M190.9 261.1L208.3 239.2M217.2 279.2L233.8 258.5M241.0 295.6L256.7 275.9M262.5 310.5L277.5 291.7M282.1 324.0L296.4 306.1M300.0 336.4L313.7 319.2" stroke="#3a2418" strokeWidth="4" fill="none"/>
      <path d="M-419.4 -174.9L300.0 331.0L300.0 777.0L-419.4 1071.9Z" fill="url(#k-shadeL)"/>
      <g fill="#2b2428"><path d="M1156 368 H1166 V492 H1156 Z"/><path d="M1360 380 H1368 V440 H1360 Z"/><path d="M992 359 L1396 380 L1396 388 L992 367 Z"/></g>
      <path d="M1166 400 L1360 430 M1166 460 L1360 400" stroke="#2b2428" strokeWidth="3"/>
      <path d="M1897.1 262.6L1120.0 489.4L1120.0 503.0L1897.1 301.4Z" fill="#b9a189"/>
      <path d="M1897.1 301.4L1120.0 503.0L1120.0 775.0L1897.1 1078.6Z" fill="#d2bba3"/>
      <path d="M1659.8 406.6L1514.6 437.6L1514.6 506.3L1659.8 487.6ZM1412.8 459.4L1333.7 476.3L1333.7 529.8L1412.8 519.5ZM1280.6 487.7L1229.9 498.5L1229.9 543.2L1280.6 536.6ZM1192.3 506.6L1159.7 513.5L1159.7 552.3L1192.3 548.0ZM1659.8 549.8L1514.6 559.2L1514.6 627.9L1659.8 630.8ZM1412.8 565.8L1333.7 570.8L1333.7 624.3L1412.8 625.9ZM1280.6 574.3L1229.9 577.5L1229.9 622.2L1280.6 623.2ZM1192.3 579.9L1159.7 582.0L1159.7 620.8L1192.3 621.4ZM1659.8 693.1L1514.6 680.8L1514.6 749.5L1659.8 774.1ZM1412.8 672.1L1333.7 665.3L1333.7 718.8L1412.8 732.2ZM1280.6 660.8L1229.9 656.5L1229.9 701.2L1280.6 709.8ZM1192.3 653.3L1159.7 650.5L1159.7 689.3L1192.3 694.8Z" fill="url(#k-glass)"/>
      <path d="M1423.4 762.1L1260.5 728.1L1260.5 746.3L1423.4 785.6Z" fill="#b8322a"/>
      <path d="M1235.7 723.0L1135.0 702.0L1135.0 716.1L1235.7 740.3Z" fill="#2f5fa8"/>
      <path d="M1827.4 846.4L1469.4 771.7L1469.4 796.7L1827.4 883.0Z" fill="#2e7d4f"/>
      <path d="M1789.4 888.0L1475.5 808.2L1475.5 913.9L1789.4 1036.5ZM1418.1 793.6L1260.5 753.6L1260.5 829.9L1418.1 891.4ZM1235.7 747.3L1139.0 722.7L1139.0 782.4L1235.7 820.2Z" fill="url(#k-shut)"/>
      <path d="M1897.1 301.4L1120.0 503.0L1120.0 775.0L1897.1 1078.6Z" fill="url(#k-warmR)"/>
      <path d="M1060 117 V102 L1040 98 M1230 108 V96 L1212 92 M1370 101 V92 L1354 88" stroke="#2b2428" strokeWidth="3" fill="none"/>
      <g fill="#40373c"><rect x="1026" y="94" width="16" height="7" rx="2"/><rect x="1198" y="88" width="15" height="7" rx="2"/><rect x="1342" y="84" width="13" height="6" rx="2"/></g>
      <g fill="#7a6e70"><path d="M337 430 H343 L345 752 H335 Z"/><path d="M1091 340 H1099 L1101 765 H1089 Z"/></g>
      <g fill="#4d4448"><rect x="322" y="438" width="40" height="4"/><rect x="1068" y="350" width="56" height="5"/><rect x="1076" y="420" width="34" height="40" rx="3"/></g>
      <g fill="none" stroke="#1a1418"><path d="M322 440 Q180 420 0 340 M330 440 Q190 448 0 380 M362 440 Q330 470 300 468" strokeWidth="1.6"/><path d="M1124 352 Q1290 432 1440 414 M1116 352 Q1290 456 1440 448 M1072 352 Q1098 420 1122 480" strokeWidth="1.8"/></g>
      <g fill="#ffe3b0"><circle cx="590" cy="500" r="2" opacity=".6"/><circle cx="640" cy="560" r="1.6" opacity=".5"/><circle cx="560" cy="590" r="2.2" opacity=".45"/><circle cx="680" cy="640" r="1.6" opacity=".45"/><circle cx="610" cy="680" r="2" opacity=".35"/><circle cx="740" cy="700" r="1.6" opacity=".35"/></g>
    </>
  )
}

/** Himalayan 450 in Slate Poppy Blue, seen from behind, riding on the left. */
export function DesktopBike() {
  return (
    <>
      <g transform="translate(-470 0)">
      <path d="M880 888 L1040 888 L990 900 L760 900 Z" fill="#0d0a10" opacity=".5"/>
      <rect x="936" y="828" width="48" height="68" rx="18" fill="#121114"/>
      <path d="M936 846 V880 M984 846 V880" stroke="#2c2a30" strokeWidth="5" strokeDasharray="5 5"/>
      <path d="M880 760 L912 770 L905 812 L872 800 Z M1040 760 L1008 770 L1015 812 L1048 800 Z" fill="#3e6ea8"/>
      <path d="M1040 760 L1048 800" stroke="#ffcf8a" strokeWidth="1.6" opacity=".8"/>
      <path d="M925 770 L995 770 L1012 806 L908 806 Z" fill="#1c1a20"/>
      <rect x="914" y="770" width="92" height="22" rx="4" fill="none" stroke="#2a272c" strokeWidth="3"/>
      <ellipse cx="960" cy="806" rx="58" ry="26" fill="url(#k-glow)"/>
      <rect x="942" y="800" width="36" height="9" rx="4" fill="#ff3b2f"/>
      <rect x="932" y="812" width="56" height="30" rx="3" fill="#c8102e" stroke="#f7f1e6" strokeWidth="1.2"/>
      <text x="960" y="825" textAnchor="middle" fontFamily="Rajdhani, sans-serif" fontWeight="700" fontSize="10" fill="#fff7ea">BA 99 PA</text>
      <text x="960" y="838" textAnchor="middle" fontFamily="Rajdhani, sans-serif" fontWeight="700" fontSize="10" fill="#fff7ea">0450</text>
      <path d="M1008 792 L1066 776 Q1078 774 1080 786 L1082 794 Q1082 802 1072 804 L1014 814 Z" fill="#2c2c30"/>
      <path d="M1018 796 L1068 783" stroke="#ffd9a0" strokeWidth="1.6" opacity=".6"/>
      <path d="M888 790 Q878 816 884 838 M1032 790 Q1042 816 1036 838" stroke="#2b2b30" strokeWidth="28" strokeLinecap="round" fill="none"/>
      <rect x="868" y="828" width="28" height="40" rx="8" fill="#151517"/><rect x="1024" y="828" width="28" height="40" rx="8" fill="#151517"/>
      <path d="M902 648 Q960 626 1018 648 L1012 760 Q960 774 908 760 Z" fill="#34392f"/>
      <path d="M906 700 Q960 690 1014 700" stroke="#d9d2c0" strokeWidth="5" opacity=".5" fill="none"/>
      <path d="M1018 648 L1012 760" stroke="#ffcf8a" strokeWidth="3" opacity=".85"/>
      <path d="M906 660 Q870 690 852 722 M1014 660 Q1050 690 1068 722" stroke="#30342c" strokeWidth="26" strokeLinecap="round" fill="none"/>
      <path d="M835 726 H1085" stroke="#222" strokeWidth="6"/>
      <path d="M860 722 L846 682 M1060 722 L1074 682" stroke="#222" strokeWidth="3"/>
      <circle cx="843" cy="673" r="12" fill="#1d1d22"/><circle cx="1077" cy="673" r="12" fill="#1d1d22" stroke="#ffcf8a" strokeWidth="1.5"/>
      <circle cx="852" cy="724" r="10" fill="#18171a"/><circle cx="1068" cy="724" r="10" fill="#18171a"/>
      <rect x="946" y="622" width="28" height="22" fill="#2a2b27"/>
      <ellipse cx="960" cy="600" rx="38" ry="42" fill="#1e1b24"/>
      <path d="M994 588 Q992 566 972 560" stroke="#ffcf8a" strokeWidth="3.5" fill="none"/>
      <path d="M928 610 Q960 626 992 610" stroke="#3a3542" strokeWidth="3" fill="none"/>
      </g>
    </>
  )
}
