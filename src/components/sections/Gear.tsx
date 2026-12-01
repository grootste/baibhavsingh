import { gear } from '../../data/story'
import { cn } from '../../lib/cn'
import { Reveal } from '../ui/Reveal'

const TONE = {
  light: 'bg-snow text-[#7a1a14]',
  yellow: 'bg-flag-yellow text-ink',
  ghost: 'bg-white/15 text-white',
} as const

/** Red flag — skills as the gear I pack. */
export function Gear() {
  return (
    <section id="gear" aria-labelledby="gear-title" className="section bg-flag-red text-white">
      <div className="container-x grid gap-14 lg:grid-cols-2 lg:items-start">
        <Reveal className="flex flex-col gap-4 lg:sticky lg:top-28">
          <p className="kicker text-[#ffd3cc]">What’s in the saddlebag</p>
          <h2 id="gear-title" className="display">
            Gear I trust on any trail.
          </h2>
          <p className="max-w-md text-lg leading-relaxed text-[#ffe3de]">No skill bars, no percentages — just the tools I reach for, and the terrain I know.</p>
        </Reveal>
        <div className="flex flex-col gap-6">
          {gear.map((g, i) => (
            <Reveal key={g.group} delay={i * 0.06} className="flex flex-col gap-3 border-b border-white/25 pb-6">
              <h3 className="kicker font-normal text-[#ffd3cc]">{g.group}</h3>
              <ul className="flex flex-wrap gap-2">
                {g.items.map((it) => (
                  <li
                    key={it}
                    className={cn('rounded-full px-4 py-2 text-[0.95rem] font-medium transition-transform duration-300 hover:-translate-y-0.5 hover:rotate-[-1.5deg]', TONE[g.tone])}
                  >
                    {it}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
