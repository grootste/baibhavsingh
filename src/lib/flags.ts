import type { FlagColor } from '../data/types'

/** Prayer-flag colour → chip classes (each pair meets WCAG AA contrast). */
export const FLAG_CHIP: Record<FlagColor, string> = {
  blue: 'bg-flag-blue-bright text-white',
  white: 'bg-snow text-flag-blue',
  red: 'bg-flag-red-bright text-white',
  green: 'bg-flag-green-bright text-[#0b2416]',
  yellow: 'bg-flag-yellow text-ink',
}

/** Small swatch background for a flag colour. */
export const FLAG_SWATCH: Record<FlagColor, string> = {
  blue: 'bg-flag-blue-bright',
  white: 'bg-sand-400',
  red: 'bg-flag-red-bright',
  green: 'bg-flag-green-bright',
  yellow: 'bg-flag-yellow',
}
