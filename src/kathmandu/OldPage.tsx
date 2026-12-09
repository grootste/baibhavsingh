import { useEffect, useRef, useState } from 'react'
import { MustangHero } from '../components/hero/MustangHero'
import { Navbar } from '../components/layout/Navbar'
import { Contact } from '../components/sections/Contact'
import { FieldStories } from '../components/sections/FieldStories'
import { Gear } from '../components/sections/Gear'
import { Rules } from '../components/sections/Rules'
import { Story } from '../components/sections/Story'
import { hasWebGL } from '../components/three/webgl'
import { usePrefersReducedMotion } from '../hooks/useMediaQuery'
import { cn } from '../lib/cn'

/**
 * The old page after page 2: the home page's Upper Mustang ride and every
 * section after it, rendered from the home page's own components, unchanged.
 */
export function OldPage() {
  return (
    <>
      <MustangRide />
      <Story />
      <FieldStories />
      <Gear />
      <Rules />
      <Contact />
    </>
  )
}

/** The old page's navbar, as deployed; hidden while the Kathmandu pages are under the bar. */
export function OldNavbar({ on }: { on: boolean }) {
  return (
    <div className={cn('k-oldbar', on && 'is-on')}>
      <Navbar />
    </div>
  )
}

/** MustangHero's own test, repeated: will it mount the 3D ride rather than the still picture? */
function willRide(): boolean {
  const nav = navigator as Navigator & { deviceMemory?: number; connection?: { saveData?: boolean } }
  const lowPower = (nav.hardwareConcurrency ?? 8) <= 2 || (nav.deviceMemory ?? 8) <= 2 || !!nav.connection?.saveData
  const force = new URLSearchParams(window.location.search).get('ride') === 'force'
  return hasWebGL() && (force || !lowPower)
}

/**
 * The Mustang ride, mounted when the visitor nears it: its 3D scene pulls in
 * about 1 MB of three.js that the Kathmandu pages above should not wait for.
 * Until then an empty block of the ride's exact height (RideHero in
 * MustangHero: h-[340vh] md:h-[380vh]) holds its place, so links further down
 * land where they should. The still hero (reduced motion, no WebGL, low power)
 * is light and mounts at once.
 */
function MustangRide() {
  const reduced = usePrefersReducedMotion()
  const [ride] = useState(willRide)
  const [near, setNear] = useState(false)
  const spot = useRef<HTMLDivElement>(null)
  const waiting = ride && !reduced && !near

  useEffect(() => {
    const el = spot.current
    if (!waiting || !el) return
    const io = new IntersectionObserver((entries) => entries.some((e) => e.isIntersecting) && setNear(true), { rootMargin: '200% 0px' })
    io.observe(el)
    return () => io.disconnect()
  }, [waiting])

  if (!waiting) return <MustangHero />
  return <div ref={spot} id="top" className="relative h-[340vh] bg-night md:h-[380vh]" />
}
