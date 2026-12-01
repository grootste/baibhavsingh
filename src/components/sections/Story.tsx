import { ArrowUpRight } from 'lucide-react'
import { chapters, credentials } from '../../data/story'
import { FLAG_CHIP } from '../../lib/flags'
import { Reveal } from '../ui/Reveal'
import { SectionIntro } from '../ui/SectionIntro'

/** Blue flag — the career told chapter by chapter. */
export function Story() {
  return (
    <section id="story" aria-labelledby="story-title" className="section bg-flag-blue text-white">
      <div className="container-x">
        <SectionIntro
          id="story-title"
          kicker="Chapter by chapter"
          title="The trail so far."
          lead="I’m Baibhav — a QA Automation Engineer from Kathmandu. This is how I got from running test cases by hand to building the frameworks that run them."
          kickerClass="text-[#bfd0ff]"
          leadClass="text-[#dce5ff]"
          aside
        />

        <ol className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {chapters.map((ch, i) => (
            <Reveal as="li" key={ch.id} delay={i * 0.08} className="flex flex-col gap-4 rounded-[var(--radius-card)] border border-white/20 bg-white/[0.08] p-7">
              <div className="flex items-center justify-between">
                <span className={`grid size-11 place-items-center rounded-xl font-display text-lg font-extrabold ${FLAG_CHIP[ch.flag]}`}>{i + 1}</span>
                <span className="font-mono text-sm text-[#bfd0ff]">{ch.when}</span>
              </div>
              <h3 className="text-[1.6rem] font-bold leading-[1.1]">{ch.title}</h3>
              <p className="font-mono text-[0.8rem] leading-relaxed text-flag-yellow">
                {ch.role}
                <br />
                {ch.companyUrl ? (
                  <a href={ch.companyUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 underline-offset-4 hover:underline">
                    {ch.company}
                    <ArrowUpRight size={12} aria-hidden="true" />
                    <span className="sr-only">(opens in a new tab)</span>
                  </a>
                ) : (
                  ch.company
                )}{' '}
                · {ch.period}
              </p>
              <p className="leading-relaxed text-[#e6ecff]">{ch.story}</p>
            </Reveal>
          ))}
        </ol>

        <Reveal className="mt-14 grid gap-x-10 gap-y-5 border-t border-white/20 pt-10 sm:grid-cols-2 lg:grid-cols-4">
          {credentials.map((c) => (
            <div key={c.title}>
              <p className="font-semibold">{c.title}</p>
              <p className="mt-1 text-sm leading-relaxed text-[#c9d6ff]">{c.detail}</p>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  )
}
