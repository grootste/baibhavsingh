import { motion } from 'motion/react'
import type { ReactNode } from 'react'
import { baseTransition } from '../../lib/motion'

interface RevealProps {
  children: ReactNode
  className?: string
  delay?: number
  /** Render as a list item when used directly inside <ul>/<ol>. */
  as?: 'div' | 'li'
}

/** Fades content up once when it scrolls into view. */
export function Reveal({ children, className, delay = 0, as = 'div' }: RevealProps) {
  const Comp = as === 'li' ? motion.li : motion.div
  return (
    <Comp
      className={className}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ ...baseTransition, delay }}
    >
      {children}
    </Comp>
  )
}
