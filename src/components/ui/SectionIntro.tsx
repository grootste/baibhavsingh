import type { ReactNode } from 'react'
import { cn } from '../../lib/cn'
import { Reveal } from './Reveal'

interface SectionIntroProps {
  kicker: string
  title: ReactNode
  lead?: ReactNode
  id: string
  /** Colour classes for the kicker and lead on this section's ground. */
  kickerClass: string
  leadClass: string
  aside?: boolean
}

export function SectionIntro({ kicker, title, lead, id, kickerClass, leadClass, aside }: SectionIntroProps) {
  return (
    <Reveal className={cn('mb-12 flex flex-col gap-5 md:mb-16', aside ? 'lg:flex-row lg:items-end lg:justify-between lg:gap-16' : 'max-w-3xl')}>
      <div className="flex max-w-3xl flex-col gap-4">
        <p className={cn('kicker', kickerClass)}>{kicker}</p>
        <h2 id={id} className="display">
          {title}
        </h2>
      </div>
      {lead && <p className={cn('max-w-md text-lg leading-relaxed', leadClass)}>{lead}</p>}
    </Reveal>
  )
}
