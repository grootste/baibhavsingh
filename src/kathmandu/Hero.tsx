import { motion, useMotionValue, useScroll, useSpring, useTransform } from 'motion/react'
import { useEffect, useLayoutEffect, useRef, useState, type ComponentType, type ReactNode } from 'react'
import { useFinePointer, usePrefersReducedMotion } from '../hooks/useMediaQuery'
import { cn } from '../lib/cn'
import { DesktopBack, DesktopBike, DesktopDefs, DesktopFlags, DesktopHills, DesktopPeaks, DesktopStreet } from './art/desktop'
import { PhoneBack, PhoneBike, PhoneDefs, PhoneFlags, PhoneHills, PhonePeaks, PhoneStreet } from './art/phone'
import { board } from './content'
import { Dash } from './Dash'
import { DESKTOP, fitStage, pickComposition, type Composition, type Kind } from './stage'

type Art = Record<'Defs' | 'Back' | 'Peaks' | 'Hills' | 'Flags' | 'Street' | 'Bike', ComponentType>

const ART: Record<Kind, Art> = {
  desktop: { Defs: DesktopDefs, Back: DesktopBack, Peaks: DesktopPeaks, Hills: DesktopHills, Flags: DesktopFlags, Street: DesktopStreet, Bike: DesktopBike },
  phone: { Defs: PhoneDefs, Back: PhoneBack, Peaks: PhonePeaks, Hills: PhoneHills, Flags: PhoneFlags, Street: PhoneStreet, Bike: PhoneBike },
}

/** Height of the fixed nav over the hero, in CSS pixels (kept in step with kathmandu.css). */
const navHeight = (screenWidth: number) => (screenWidth >= 1024 ? 84 : 60)

const easeInOut = (t: number) => (t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2)

/** One art layer, drawn across the stage and its bleed. */
function Layer({ c, children }: { c: Composition; children: ReactNode }) {
  const width = c.width + 2 * c.bleed
  return (
    <svg className="k-art" viewBox={`${-c.bleed} 0 ${width} ${c.height}`} width={width} height={c.height} style={{ left: -c.bleed }} aria-hidden="true">
      {children}
    </svg>
  )
}

/** The rooftop board: the page's real headline, printed on the hoarding. */
function Board({ kind }: { kind: Kind }) {
  return (
    <div className={`k-board k-board--${kind}`}>
      <div className="k-board__copy">
        <p className="k-board__eyebrow">{board.eyebrow}</p>
        <h1 id="k-title">{board.name}</h1>
        <p className="k-board__slogan">{board.slogan}</p>
        <p className="k-board__line">{board.line}</p>
      </div>
      <div className="k-board__strip">
        <span>{board.place}</span>
        <a href="#route">
          {board.cta} <span aria-hidden="true">↓</span>
        </a>
      </div>
    </div>
  )
}

/** Blurred copy of the scene behind the stage, for screens the drawn art does not reach. */
function Backdrop({ c, art, width, height }: { c: Composition; art: Art; width: number; height: number }) {
  const artWidth = c.width + 2 * c.bleed
  const scale = Math.max(width / artWidth, height / c.height) * 1.08
  const x = (width - artWidth * scale) / 2 + c.bleed * scale
  const y = (height - c.height * scale) / 2
  return (
    <div className="k-backdrop" aria-hidden="true">
      <div className="k-stage" style={{ width: c.width, height: c.height, transform: `translate(${x}px, ${y}px) scale(${scale})` }}>
        <div className="k-layer">
          <Layer c={c}>
            <art.Back />
            <art.Peaks />
            <art.Hills />
            <art.Street />
          </Layer>
        </div>
      </div>
    </div>
  )
}

/**
 * Page 1: the hero keyframe (design board 01; board 06 on portrait screens).
 * The scene is an SVG stage scaled to the screen. On scroll the hero stays
 * pinned while the bike rides off toward the pagoda and the dash counts.
 */
export function Hero() {
  const reduced = usePrefersReducedMotion()
  const finePointer = useFinePointer()
  const section = useRef<HTMLElement>(null)
  const view = useRef<HTMLDivElement>(null)
  const [screen, setScreen] = useState<{ width: number; height: number } | null>(null)

  useLayoutEffect(() => {
    const el = view.current
    if (!el) return
    const measure = () => {
      const width = el.clientWidth
      const height = el.clientHeight
      setScreen((s) => (s && s.width === width && s.height === height ? s : { width, height }))
    }
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  const ride = !reduced
  const c = screen ? pickComposition(screen.width, screen.height) : null
  const fit = screen && c ? fitStage(c, screen.width, screen.height, navHeight(screen.width)) : null
  const g = c ?? DESKTOP

  // Scroll ride
  const { scrollYProgress } = useScroll({ target: section, offset: ['start start', 'end end'] })
  const progress = useTransform(scrollYProgress, (v) => (ride ? easeInOut(v) : 0))
  const peaksScale = useTransform(progress, (v) => 1 + 0.006 * v)
  const hillsScale = useTransform(progress, (v) => 1 + 0.015 * v)
  const streetScale = useTransform(progress, (v) => 1 + 0.04 * v)
  // The bike rides away from us, so it shrinks toward the street's vanishing point.
  const bikeScale = useTransform(progress, (v) => 1 - 0.55 * v)
  const bikeX = useTransform(progress, (v) => (g.bike.x - g.vp.x) * -0.55 * v)
  const bikeY = useTransform(progress, (v) => (g.bike.y - g.vp.y) * -0.55 * v)
  // A function, not [0, 0.08] -> [1, 0]: Motion would hand that range to a native
  // ViewTimeline, which counts the home sheet's scroll-padding-top and so starts
  // 72px in, with the hint already faded out at the top of the page.
  const hintOpacity = useTransform(scrollYProgress, (v) => Math.max(0, 1 - v / 0.08))

  // Pointer parallax on the far layers (mouse and trackpad only)
  const pointerX = useMotionValue(0)
  const pointerY = useMotionValue(0)
  const smoothX = useSpring(pointerX, { stiffness: 50, damping: 18 })
  const smoothY = useSpring(pointerY, { stiffness: 50, damping: 18 })
  const peaksX = useTransform(smoothX, (v) => v * -5)
  const peaksY = useTransform(smoothY, (v) => v * -2)
  const hillsX = useTransform(smoothX, (v) => v * -9)
  const hillsY = useTransform(smoothY, (v) => v * -3)
  useEffect(() => {
    pointerX.set(0)
    pointerY.set(0)
    if (!finePointer || reduced) return
    const onMove = (e: PointerEvent) => {
      pointerX.set((e.clientX / window.innerWidth) * 2 - 1)
      pointerY.set((e.clientY / window.innerHeight) * 2 - 1)
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => window.removeEventListener('pointermove', onMove)
  }, [finePointer, reduced, pointerX, pointerY])

  const art = c ? ART[c.kind] : null
  const vpOrigin = `${g.vp.x}px ${g.vp.y}px`
  const bikeOrigin = `${g.bike.x}px ${g.bike.y}px`

  return (
    <section ref={section} id="start" className={cn('k-hero', ride && 'is-riding')} aria-labelledby="k-title" style={{ backgroundColor: g.sky }}>
      <div ref={view} className="k-hero__view">
        {screen && c && fit && art && (
          <>
            {!fit.covers && <Backdrop c={c} art={art} width={screen.width} height={screen.height} />}
            <div
              className={`k-stage k-stage--${c.kind}`}
              style={{ width: c.width, height: c.height, transform: `translate(${fit.x}px, ${fit.y}px) scale(${fit.scale})` }}
            >
              <svg className="k-defs" aria-hidden="true">
                <defs>
                  <art.Defs />
                </defs>
              </svg>
              <div className="k-layer">
                <Layer c={c}>
                  <art.Back />
                </Layer>
              </div>
              <motion.div className="k-layer" style={ride ? { x: peaksX, y: peaksY, scale: peaksScale, transformOrigin: vpOrigin } : undefined}>
                <Layer c={c}>
                  <art.Peaks />
                </Layer>
              </motion.div>
              <motion.div className="k-layer" style={ride ? { x: hillsX, y: hillsY, scale: hillsScale, transformOrigin: vpOrigin } : undefined}>
                <Layer c={c}>
                  <art.Hills />
                </Layer>
                <Layer c={c}>
                  <g className={`k-flags k-flags--${c.kind}`}>
                    <art.Flags />
                  </g>
                </Layer>
              </motion.div>
              <motion.div className="k-layer" style={ride ? { scale: streetScale, transformOrigin: vpOrigin } : undefined}>
                <Layer c={c}>
                  <art.Street />
                </Layer>
                <Board kind={c.kind} />
              </motion.div>
              <motion.div className="k-layer" style={ride ? { x: bikeX, y: bikeY, scale: bikeScale, transformOrigin: bikeOrigin } : undefined}>
                <div className="k-bike">
                  <Layer c={c}>
                    <art.Bike />
                  </Layer>
                </div>
              </motion.div>
              <div className="k-vignette" style={{ left: fit.view.x, top: fit.view.y, width: fit.view.width, height: fit.view.height }} />
              <Dash kind={c.kind} progress={progress} />
              {c.kind === 'desktop' && (
                <motion.p className="k-hint" style={ride ? { opacity: hintOpacity } : undefined}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#ffd58a" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                    <path d="M6 9l6 6 6-6" />
                  </svg>
                  Scroll to start the engine
                </motion.p>
              )}
            </div>
          </>
        )}
      </div>
    </section>
  )
}
