import type { Transition, Variants } from 'motion/react'

/** Shared animation timing — keep motion consistent across the site. */
export const easeOutExpo = [0.16, 1, 0.3, 1] as const

export const baseTransition: Transition = { duration: 0.8, ease: easeOutExpo }

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: baseTransition },
}

export const stagger = (staggerChildren = 0.08, delayChildren = 0): Variants => ({
  hidden: {},
  visible: { transition: { staggerChildren, delayChildren } },
})
