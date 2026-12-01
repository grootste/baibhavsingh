import { ArrowDown, ArrowRight } from 'lucide-react'
import { motion, useMotionValueEvent, useScroll, useTransform } from 'motion/react'
import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import { heroModel } from '../../data/hero'
import { profile } from '../../data/profile'
import { useInView } from '../../hooks/useInView'
import { useIsMobile, usePrefersReducedMotion } from '../../hooks/useMediaQuery'
import { cn } from '../../lib/cn'
import { SceneErrorBoundary } from '../three/SceneErrorBoundary'
import { hasWebGL } from '../three/webgl'
import { PrayerFlagMark } from '../ui/PrayerFlagMark'
import { StaticLandscape } from './StaticLandscape'

const MustangScene = lazy(() => import('../mustang/MustangScene'))

const STOPS = ['Kagbeni trailhead', 'Kali Gandaki valley', 'Closing in', 'Lo Manthang viewpoint', 'The work']

function isLowPower(): boolean {
  const nav = navigator as Navigator & { deviceMemory?: number; connection?: { saveData?: boolean } }
  return (nav.hardwareConcurrency ?? 8) <= 2 || (nav.deviceMemory ?? 8) <= 2 || !!nav.connection?.saveData
}

function Intro({ compact }: { compact?: boolean }) {
  return (
    <div className={cn('flex flex-col gap-6', compact ? 'max-w-xl' : 'max-w-2xl')}>
      <p className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.08em] text-sand-200 sm:text-[0.8rem]">
        <PrayerFlagMark />
        Upper Mustang, Nepal
      </p>
      <h1 id="hero-title" className="font-display text-[2.7rem] font-extrabold leading-[0.98] tracking-[-0.03em] text-snow sm:text-6xl lg:text-[5.25rem]">
        Driven by Curiosity.
        <br />
        <span className="text-flag-yellow">Engineered for Quality.</span>
      </h1>
      <p className="flex flex-wrap gap-x-2.5 gap-y-1 font-mono text-sm text-sand-100 sm:text-base">
        QA Automation Engineer <span className="text-ember">|</span> Playwright <span className="text-ember">|</span> TypeScript{' '}
        <span className="text-ember">|</span> Automation Lead
      </p>
      <div className="mt-2 flex flex-col gap-3 sm:flex-row">
        <a
          href="#work"
          className="group inline-flex min-h-13 items-center justify-center gap-2.5 rounded-full bg-ember px-7 font-semibold text-night transition-[transform,background-color] hover:-translate-y-0.5 hover:bg-[#ff8247]"
        >
          Explore My Work
          <ArrowRight size={18} aria-hidden="true" className="transition-transform group-hover:translate-x-0.5" />
        </a>
        <a
          href="#contact"
          className="inline-flex min-h-13 items-center justify-center rounded-full border border-snow/50 bg-snow/10 px-7 font-semibold text-snow backdrop-blur-sm transition-[transform,background-color] hover:-translate-y-0.5 hover:bg-snow/20"
        >
          Let&apos;s Connect
        </a>
      </div>
    </div>
  )
}

export function MustangHero() {
  const reduced = usePrefersReducedMotion()
  const compact = useIsMobile()
  // Capability is probed once; reduced motion is live (OS setting can flip).
  // `?ride=force` keeps the 3D ride on slow/software GPUs (used for screenshots and tests).
  const [force] = useState(() => new URLSearchParams(window.location.search).get('ride') === 'force')
  const [capable] = useState(() => hasWebGL() && (force || !isLowPower()))
  const [struggled, setStruggled] = useState(false)
  const [ready, setReady] = useState(false)

  if (reduced || !capable || struggled) return <StaticHero />
  return <RideHero compact={compact} ready={ready} onReady={() => setReady(true)} onStruggle={() => !force && setStruggled(true)} />
}

function StaticHero() {
  return (
    <section id="top" aria-labelledby="hero-title" className="relative isolate flex min-h-[100svh] items-end overflow-hidden bg-night md:items-center">
      <StaticLandscape className="absolute inset-0 -z-10 size-full" />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[linear-gradient(to_top,rgb(20_10_28/0.92)_10%,transparent_60%)] md:bg-[linear-gradient(90deg,rgb(20_10_28/0.85)_5%,rgb(20_10_28/0.35)_45%,transparent_70%)]" />
      <div className="container-x pb-16 pt-28 md:pb-0">
        <Intro />
      </div>
    </section>
  )
}

function RideHero({
  compact,
  ready,
  onReady,
  onStruggle,
}: {
  compact: boolean
  ready: boolean
  onReady: () => void
  onStruggle: () => void
}) {
  const section = useRef<HTMLElement>(null)
  const sticky = useRef<HTMLDivElement>(null)
  const inView = useInView(section, '100px')
  const progress = useRef(0)
  const pointer = useRef({ x: 0, y: 0 })
  const [stop, setStop] = useState(0)

  const { scrollYProgress } = useScroll({ target: section, offset: ['start start', 'end end'] })
  useMotionValueEvent(scrollYProgress, 'change', (v) => {
    progress.current = v
    setStop(Math.min(STOPS.length - 1, Math.floor(v * STOPS.length * 0.999)))
  })

  // Overlay choreography, matched to the five camera beats.
  const introOpacity = useTransform(scrollYProgress, [0, 0.12, 0.2], [1, 1, 0])
  const introY = useTransform(scrollYProgress, [0, 0.2], [0, -60])
  const lineOpacity = useTransform(scrollYProgress, [0.24, 0.3, 0.42, 0.48], [0, 1, 1, 0])
  const nameOpacity = useTransform(scrollYProgress, [0.7, 0.76, 0.9, 0.96], [0, 1, 1, 0])
  const veil = useTransform(scrollYProgress, [0.9, 1], [0, 0.75])

  useEffect(() => {
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches
    if (!fine) return
    const onMove = (e: PointerEvent) => {
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1
      pointer.current.y = (e.clientY / window.innerHeight) * 2 - 1
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => window.removeEventListener('pointermove', onMove)
  }, [])

  return (
    <section ref={section} id="top" aria-labelledby="hero-title" className="relative h-[340vh] bg-night md:h-[380vh]">
      <div ref={sticky} className="sticky top-0 h-[100svh] overflow-hidden">
        {/* static art paints instantly, the 3D ride fades in over it */}
        <StaticLandscape className="absolute inset-0 size-full" />
        {(
          <SceneErrorBoundary fallback={null}>
            <Suspense fallback={null}>
              <motion.div
                className="absolute inset-0"
                initial={{ opacity: 0 }}
                animate={{ opacity: ready ? 1 : 0 }}
                transition={{ duration: 1.6, ease: [0.16, 1, 0.3, 1] }}
              >
                <MustangScene progress={progress} pointer={pointer} active={inView} compact={compact} onReady={onReady} onStruggle={onStruggle} />
              </motion.div>
            </Suspense>
          </SceneErrorBoundary>
        )}

        {/* readability scrims */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_top,rgb(20_10_28/0.85)_8%,transparent_55%)] md:bg-[linear-gradient(90deg,rgb(20_10_28/0.78)_4%,rgb(20_10_28/0.3)_40%,transparent_62%)]" />
        <motion.div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-night" style={{ opacity: veil }} />

        {!ready && (
          <output className="absolute right-6 top-24 rounded-full bg-night/50 px-3 py-1.5 font-mono text-xs text-sand-200 backdrop-blur">
            Warming up the engine…
          </output>
        )}

        {/* beat 1: intro */}
        <motion.div style={{ opacity: introOpacity, y: introY }} className="absolute inset-x-0 bottom-24 md:bottom-auto md:top-1/2 md:-translate-y-1/2">
          <div className="container-x">
            <Intro />
          </div>
        </motion.div>

        {/* beat 2: one line */}
        <motion.p
          style={{ opacity: lineOpacity }}
          aria-hidden="true"
          className="container-x pointer-events-none absolute inset-x-0 bottom-28 font-display text-3xl font-bold leading-tight text-snow md:bottom-auto md:top-[22%] md:max-w-3xl md:text-5xl"
        >
          Every release is a trail.
          <br />
          <span className="text-flag-yellow">I map it before I ride it.</span>
        </motion.p>

        {/* beat 4: name at the viewpoint */}
        <motion.div style={{ opacity: nameOpacity }} aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-[18%]">
          <div className="container-x">
            <p className="font-mono text-xs uppercase tracking-[0.1em] text-sand-200">Lo Manthang · 3,840 m</p>
            <p className="mt-3 font-display text-4xl font-extrabold text-snow md:text-6xl">{profile.name}</p>
            <p className="mt-2 font-mono text-sm text-sand-100 md:text-base">{profile.role} · Automation Lead</p>
          </div>
        </motion.div>

        {/* journey progress */}
        <div className="container-x absolute inset-x-0 bottom-6 flex items-center gap-4 font-mono text-[0.7rem] text-sand-200 md:text-xs">
          <span className="flex shrink-0 items-center gap-2 text-snow">
            <ArrowDown size={14} aria-hidden="true" />
            <span className="hidden sm:inline">Scroll to ride</span>
            <span className="sm:hidden">
              {stop + 1} / {STOPS.length}
            </span>
          </span>
          <ol className="hidden flex-1 items-center gap-3 md:flex" aria-label="Journey progress">
            {STOPS.map((s, i) => (
              <li key={s} className="flex flex-1 items-center gap-3 last:flex-none" aria-current={i === stop ? 'step' : undefined}>
                <span
                  className={cn(
                    'size-2.5 shrink-0 rounded-full border transition-colors duration-500',
                    i <= stop ? 'border-flag-yellow bg-flag-yellow' : 'border-sand-200/70',
                  )}
                />
                <span className={cn('whitespace-nowrap transition-colors', i === stop ? 'text-snow' : 'text-sand-200/80')}>{s}</span>
                {i < STOPS.length - 1 && <span className="h-px flex-1 bg-sand-200/30" />}
              </li>
            ))}
          </ol>
          {heroModel.url && heroModel.credit && (
            <a href={heroModel.credit.href} target="_blank" rel="noopener noreferrer" className="ml-auto hidden text-sand-200/70 hover:text-snow lg:block">
              Model: {heroModel.credit.author} · {heroModel.credit.license}
            </a>
          )}
        </div>
      </div>
    </section>
  )
}
