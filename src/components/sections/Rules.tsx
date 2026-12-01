import { rules } from '../../data/story'
import { Reveal } from '../ui/Reveal'
import { SectionIntro } from '../ui/SectionIntro'

/** Green flag — engineering philosophy as rules of the road. */
export function Rules() {
  return (
    <section id="road" aria-labelledby="road-title" className="section bg-flag-green text-white">
      <div className="container-x">
        <SectionIntro id="road-title" kicker="How I ride" title="Rules of the road." kickerClass="text-[#bff0d4]" leadClass="" />
        <ol className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {rules.map((r, i) => (
            <Reveal
              as="li"
              key={r.title}
              delay={i * 0.07}
              className="group flex flex-col gap-4 rounded-[var(--radius-card)] border border-white/20 bg-white/[0.09] p-6 transition-colors hover:bg-white/[0.14]"
            >
              <span className="grid size-13 place-items-center rounded-full border-[3px] border-flag-yellow font-display text-xl font-extrabold text-flag-yellow transition-transform duration-500 group-hover:rotate-[360deg]">
                {i + 1}
              </span>
              <h3 className="text-xl font-bold leading-snug">{r.title}</h3>
              <p className="text-[0.95rem] leading-relaxed text-[#d7f5e4]">{r.body}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}
