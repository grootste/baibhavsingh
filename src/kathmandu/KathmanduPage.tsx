import { MotionConfig } from 'motion/react'
import { credit, onward } from './content'
import { Hero } from './Hero'
import { KathmanduNav } from './KathmanduNav'
import { OldNavbar, OldPage } from './OldPage'
import { Route } from './Route'
import { useOnOldPage } from './useOnOldPage'

/**
 * /kathmandu/: page 1 (hero) and page 2 (route) of the Kathmandu ride, then
 * the road goes on into the old page: the Upper Mustang ride and its sections.
 * One top bar at a time: the Kathmandu bar over pages 1 and 2, the old page's
 * own navbar from the Mustang ride on.
 */
export function KathmanduPage() {
  const onOldPage = useOnOldPage()

  return (
    <MotionConfig reducedMotion="user">
      <a href="#main" className="k-skip">
        Skip to content
      </a>
      <KathmanduNav away={onOldPage} />
      <OldNavbar on={onOldPage} />
      <main id="main">
        <Hero />
        <Route />
        <div className="k-foot">
          <p>{credit}</p>
          <a href={onward.href}>
            {onward.label} <span aria-hidden="true">↓</span>
          </a>
        </div>
        <OldPage />
      </main>
    </MotionConfig>
  )
}
