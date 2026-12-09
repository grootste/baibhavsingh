import { motion, useTransform, type MotionValue } from 'motion/react'
import type { Kind } from './stage'

/**
 * Round dash from design board 01 (and its smaller phone version from board 06).
 * The odometer and gear follow the ride. It repeats what the page already says,
 * so it is hidden from screen readers.
 */
export function Dash({ kind, progress }: { kind: Kind; progress: MotionValue<number> }) {
  const odometer = useTransform(progress, (v) => (v * 3).toFixed(1))
  const gear = useTransform(progress, (v): string => (v < 0.04 ? 'N' : v < 0.36 ? '1' : v < 0.7 ? '2' : '3'))
  const arc = useTransform(progress, (v) => `${22 + 518 * v} 540`)
  const desktop = kind === 'desktop'

  return (
    <div className={`k-dash k-dash--${kind}`} aria-hidden="true">
      {desktop && (
        <svg className="k-dash__ring" width="196" height="196" viewBox="0 0 196 196">
          <circle cx="98" cy="98" r="86" fill="none" stroke="rgba(255,241,214,.12)" strokeWidth="6" />
          <motion.circle
            className="k-dash__arc"
            cx="98"
            cy="98"
            r="86"
            fill="none"
            stroke="#f2b33d"
            strokeWidth="6"
            strokeLinecap="round"
            transform="rotate(-90 98 98)"
            style={{ strokeDasharray: arc }}
          />
        </svg>
      )}
      {desktop && <span className="k-dash__route">Thamel → Swayambhu</span>}
      <span className="k-dash__odo">
        <motion.span>{odometer}</motion.span>
        <small>km</small>
      </span>
      <span className="k-dash__row">
        <motion.span className="k-dash__gear">{gear}</motion.span>
        {desktop ? 'Story 0 / 6' : '0 / 6'}
      </span>
    </div>
  )
}
