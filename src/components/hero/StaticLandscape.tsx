/**
 * Lightweight fallback for reduced motion, no WebGL or low-power devices:
 * the same golden-hour Mustang composition as layered vector shapes.
 */
export function StaticLandscape({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true" className={className}>
      <defs>
        <linearGradient id="sl-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2B1B4A" />
          <stop offset="0.35" stopColor="#7A3C6E" />
          <stop offset="0.62" stopColor="#F0764A" />
          <stop offset="0.8" stopColor="#FFC56E" />
        </linearGradient>
        <radialGradient id="sl-sun" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#FFF4D6" />
          <stop offset="0.25" stopColor="#FFD98A" stopOpacity="0.9" />
          <stop offset="1" stopColor="#FFB25A" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="sl-cliff" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#D0673F" />
          <stop offset="1" stopColor="#8E3626" />
        </linearGradient>
        <linearGradient id="sl-ridge" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#7A3426" />
          <stop offset="1" stopColor="#3E1A1C" />
        </linearGradient>
      </defs>
      <rect width="1440" height="900" fill="url(#sl-sky)" />
      <circle cx="1080" cy="430" r="230" fill="url(#sl-sun)" />
      <circle cx="1080" cy="430" r="44" fill="#FFF1C9" />
      <path d="M0,520 L90,452 L150,480 L240,392 L300,432 L380,342 L450,410 L520,372 L600,440 L700,362 L780,300 L860,380 L940,332 L1020,410 L1120,322 L1200,382 L1290,350 L1360,420 L1440,382 L1440,900 L0,900 Z" fill="#B9A0D6" opacity="0.8" />
      <path d="M780,300 L748,334 L766,326 L780,340 L796,328 L816,336 Z" fill="#FFF6EE" />
      <path d="M380,342 L352,372 L370,366 L382,378 L396,366 L412,372 Z" fill="#FFF6EE" />
      <path d="M1120,322 L1092,352 L1108,346 L1122,358 L1136,346 L1152,352 Z" fill="#FFF6EE" />
      <path d="M0,612 C120,560 200,540 300,560 L360,520 L420,540 C520,500 600,520 680,560 L760,528 L860,560 C960,520 1060,500 1160,540 L1240,508 L1340,550 L1440,530 L1440,900 L0,900 Z" fill="url(#sl-cliff)" />
      <g fill="#F2D3A8" opacity="0.85">
        <rect x="590" y="512" width="44" height="14" />
        <rect x="600" y="502" width="12" height="10" />
      </g>
      <path d="M0,700 C200,650 380,642 560,690 C720,732 900,702 1060,662 C1220,622 1340,640 1440,660 L1440,900 L0,900 Z" fill="url(#sl-ridge)" />
      <path d="M300,900 C460,838 700,812 880,772 C1010,744 1110,708 1230,690 C1300,680 1360,676 1440,672" fill="none" stroke="#E9B27A" strokeWidth="30" strokeLinecap="round" />
      <path d="M0,812 C240,778 420,806 600,866 L620,900 L0,900 Z" fill="#26121A" />
      <g fill="#F6D2A6">
        <circle cx="812" cy="770" r="22" opacity="0.25" />
        <circle cx="776" cy="778" r="30" opacity="0.18" />
        <circle cx="734" cy="786" r="38" opacity="0.12" />
      </g>
      <g transform="translate(838,786) scale(1.55)" fill="#1B0F14">
        <circle cx="0" cy="0" r="20" fill="none" stroke="#1B0F14" strokeWidth="6" />
        <circle cx="80" cy="0" r="20" fill="none" stroke="#1B0F14" strokeWidth="6" />
        <path d="M0,0 L34,-16 L38,-12 L4,4 Z" />
        <path d="M22,-18 L60,-22 L68,-36 L40,-42 L18,-34 Z" />
        <path d="M14,-38 L44,-48 L74,-44 L66,-34 L28,-32 Z" />
        <path d="M78,0 L66,-48 L71,-49 L83,-1 Z" />
        <path d="M66,-46 L88,-40 L76,-30 Z" />
        <path d="M34,-48 L44,-88 L60,-90 L64,-78 L52,-46 Z" />
        <path d="M36,-48 L48,-30 L56,-12 L48,-10 L38,-28 L30,-44 Z" />
        <path d="M52,-82 L70,-58 L64,-54 L48,-74 Z" />
        <rect x="30" y="-86" width="14" height="22" rx="3" />
        <circle cx="56" cy="-100" r="12" />
      </g>
      <path d="M1010,64 Q1230,170 1440,128" fill="none" stroke="#FFF6EA" strokeOpacity="0.55" strokeWidth="1.5" />
      {[
        ['#2F6BFF', 1030, 74, 14],
        ['#FFF6EA', 1068, 92, 12],
        ['#F0433A', 1106, 108, 9],
        ['#1FB86A', 1144, 120, 6],
        ['#FFC531', 1182, 129, 3],
        ['#2F6BFF', 1220, 134, 0],
        ['#FFF6EA', 1258, 135, -2],
        ['#F0433A', 1296, 133, -4],
        ['#1FB86A', 1334, 130, -5],
        ['#FFC531', 1372, 128, -6],
      ].map(([c, x, y, r]) => (
        <rect key={`${x}`} x={x as number} y={y as number} width="22" height="28" fill={c as string} transform={`rotate(${r} ${x} ${y})`} />
      ))}
    </svg>
  )
}
