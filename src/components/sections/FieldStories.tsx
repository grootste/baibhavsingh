import { ArrowUpRight, X } from 'lucide-react'
import { useCallback, useEffect, useRef, useState } from 'react'
import { earlierWork, stories } from '../../data/projects'
import type { FieldStory } from '../../data/types'
import { cn } from '../../lib/cn'
import { FLAG_SWATCH } from '../../lib/flags'
import { Reveal } from '../ui/Reveal'
import { SectionIntro } from '../ui/SectionIntro'

const BEATS = [
  { key: 'situation', label: 'The situation', color: 'text-clay' },
  { key: 'did', label: 'What I did', color: 'text-flag-blue' },
  { key: 'landed', label: 'Where it landed', color: 'text-flag-green' },
] as const

function StoryCard({ story, onOpen }: { story: FieldStory; onOpen: (s: FieldStory) => void }) {
  if (story.placeholder) {
    return (
      <article className="flex h-full flex-col justify-center gap-3 rounded-[var(--radius-card)] border-2 border-dashed border-sand-400 bg-[#fff1dc] p-8">
        <p className="kicker text-[#8a5a1c]">{story.kicker}</p>
        <h3 className="text-[1.6rem] font-bold leading-tight text-ink">{story.title}</h3>
        <p className="leading-relaxed text-ink-muted">Story in progress — the next ride is still being written.</p>
      </article>
    )
  }
  return (
    <article className="group relative flex h-full flex-col gap-5 rounded-[var(--radius-card)] border border-sand-300 bg-white p-8 shadow-[0_18px_40px_-28px_rgb(90_40_20/0.45)] transition-[transform,box-shadow] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1.5 hover:shadow-[0_28px_50px_-28px_rgb(90_40_20/0.55)]">
      <div className="flex items-center gap-2.5">
        <span aria-hidden="true" className={cn('h-4 w-3 rounded-[2px]', FLAG_SWATCH[story.flag])} />
        <span className="kicker text-ink-subtle">{story.kicker}</span>
      </div>
      <h3 className="text-[1.6rem] font-bold leading-[1.12] text-ink">{story.title}</h3>
      <dl className="flex flex-col gap-4">
        {BEATS.map((b) => (
          <div key={b.key}>
            <dt className={cn('text-xs font-semibold uppercase tracking-[0.05em]', b.color)}>{b.label}</dt>
            <dd className="mt-1 leading-relaxed text-ink-soft">{story[b.key]}</dd>
          </div>
        ))}
      </dl>
      {story.details && (
        <button
          type="button"
          onClick={() => onOpen(story)}
          className="mt-auto inline-flex min-h-11 items-center gap-2 self-start font-semibold text-clay after:absolute after:inset-0 after:rounded-[var(--radius-card)] after:content-[''] hover:text-[#8f3015]"
          aria-label={`Read the full story: ${story.title}`}
        >
          Read the full story
          <ArrowUpRight size={16} aria-hidden="true" className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </button>
      )}
    </article>
  )
}

function StoryDialog({ story, onClose }: { story: FieldStory | null; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const d = ref.current
    if (!d) return
    if (story && !d.open) d.showModal()
    if (!story && d.open) d.close()
  }, [story])
  useEffect(() => {
    const d = ref.current
    if (!d) return
    // Click on the backdrop (the dialog element itself, outside the content) closes it.
    const onBackdrop = (e: MouseEvent) => e.target === d && d.close()
    d.addEventListener('close', onClose)
    d.addEventListener('click', onBackdrop)
    return () => {
      d.removeEventListener('close', onClose)
      d.removeEventListener('click', onBackdrop)
    }
  }, [onClose])

  return (
    <dialog
      ref={ref}
      aria-labelledby="story-dialog-title"
      className="m-auto max-h-[min(88vh,56rem)] w-[min(92vw,46rem)] overflow-y-auto overscroll-contain rounded-3xl bg-snow p-0 text-ink shadow-2xl backdrop:bg-night/70 backdrop:backdrop-blur-sm open:animate-[dialog-in_400ms_cubic-bezier(0.16,1,0.3,1)]"
    >
      {story?.details && (
        <div className="p-7 md:p-10">
          <div className="mb-6 flex items-start justify-between gap-6">
            <div>
              <p className="kicker flex items-center gap-2 text-ink-subtle">
                <span aria-hidden="true" className={cn('h-4 w-3 rounded-[2px]', FLAG_SWATCH[story.flag])} />
                {story.kicker}
              </p>
              <h3 id="story-dialog-title" className="mt-3 text-3xl font-extrabold leading-tight">
                {story.title}
              </h3>
              <p className="mt-2 font-mono text-sm text-ink-subtle">
                {story.context} · {story.period}
              </p>
            </div>
            <button
              type="button"
              onClick={() => ref.current?.close()}
              aria-label="Close story"
              autoFocus
              className="grid size-11 shrink-0 place-items-center rounded-full border border-sand-400 text-ink-muted hover:border-ink hover:text-ink"
            >
              <X size={18} aria-hidden="true" />
            </button>
          </div>

          <div className="space-y-7">
            <div className="grid gap-5 sm:grid-cols-3">
              {BEATS.map((b) => (
                <div key={b.key} className="rounded-2xl bg-white p-5">
                  <p className={cn('text-xs font-semibold uppercase tracking-[0.05em]', b.color)}>{b.label}</p>
                  <p className="mt-2 text-[0.95rem] leading-relaxed text-ink-soft">{story[b.key]}</p>
                </div>
              ))}
            </div>
            <section>
              <h4 className="kicker mb-2 text-clay">My role</h4>
              <p className="leading-relaxed text-ink-soft">{story.details.role}</p>
            </section>
            <section>
              <h4 className="kicker mb-3 text-clay">How I approached it</h4>
              <ul className="space-y-2.5">
                {story.details.approach.map((a) => (
                  <li key={a} className="flex gap-3 leading-relaxed text-ink-soft">
                    <span aria-hidden="true" className="mt-2.5 size-1.5 shrink-0 rounded-full bg-ember" />
                    {a}
                  </li>
                ))}
              </ul>
            </section>
            <section>
              <h4 className="kicker mb-3 text-clay">The hard parts</h4>
              <ul className="space-y-2.5">
                {story.details.challenges.map((c) => (
                  <li key={c} className="flex gap-3 leading-relaxed text-ink-soft">
                    <span aria-hidden="true" className="mt-2.5 size-1.5 shrink-0 rounded-full bg-flag-blue-bright" />
                    {c}
                  </li>
                ))}
              </ul>
            </section>
            <ul className="flex flex-wrap gap-2" aria-label="Tools and techniques">
              {story.details.tools.map((t) => (
                <li key={t} className="rounded-full bg-sand-100 px-3 py-1.5 font-mono text-xs text-ink-soft">
                  {t}
                </li>
              ))}
            </ul>
            <p className="border-t border-sand-300 pt-5 text-xs leading-relaxed text-ink-subtle">
              Work performed for {story.context}. No proprietary code or confidential client data is shown.
            </p>
          </div>
        </div>
      )}
    </dialog>
  )
}

/** White flag — projects told as stories. */
export function FieldStories() {
  const [open, setOpen] = useState<FieldStory | null>(null)
  const close = useCallback(() => setOpen(null), [])

  return (
    <section id="work" aria-labelledby="work-title" className="section bg-snow text-ink">
      <div className="container-x">
        <SectionIntro
          id="work-title"
          kicker="Stories from the field"
          title="The rides that taught me the most."
          lead="Real products in payments, healthcare and property management — told as what happened, what I did, and where it landed."
          kickerClass="text-clay"
          leadClass="text-ink-muted"
        />
        <ul className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {stories.map((s, i) => (
            <Reveal as="li" key={s.id} delay={(i % 3) * 0.07}>
              <StoryCard story={s} onOpen={setOpen} />
            </Reveal>
          ))}
        </ul>

        <Reveal className="mt-16">
          <h3 className="kicker mb-5 text-ink-subtle">Earlier rides · university</h3>
          <ul className="grid gap-4 md:grid-cols-2">
            {earlierWork.map((w) => (
              <li key={w.title}>
                <a
                  href={w.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex h-full items-start justify-between gap-6 rounded-2xl border border-sand-300 p-6 transition-colors hover:border-clay/50 hover:bg-white"
                >
                  <div>
                    <p className="font-display text-lg font-bold text-ink">{w.title}</p>
                    <p className="mb-2 mt-1 font-mono text-xs text-ink-subtle">{w.meta}</p>
                    <p className="text-sm leading-relaxed text-ink-muted">{w.description}</p>
                  </div>
                  <ArrowUpRight size={18} aria-hidden="true" className="shrink-0 text-ink-subtle group-hover:text-clay" />
                  <span className="sr-only">(GitHub, opens in a new tab)</span>
                </a>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
      <StoryDialog story={open} onClose={close} />
    </section>
  )
}
