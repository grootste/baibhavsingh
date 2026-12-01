import { MotionConfig } from 'motion/react'
import { MustangHero } from './components/hero/MustangHero'
import { Navbar } from './components/layout/Navbar'
import { Contact } from './components/sections/Contact'
import { FieldStories } from './components/sections/FieldStories'
import { Gear } from './components/sections/Gear'
import { Rules } from './components/sections/Rules'
import { Story } from './components/sections/Story'

export default function App() {
  return (
    // Honour the OS "reduce motion" setting across every Motion animation.
    <MotionConfig reducedMotion="user">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-flag-yellow focus:px-4 focus:py-2 focus:font-semibold focus:text-ink"
      >
        Skip to content
      </a>
      <Navbar />
      <main id="main">
        <MustangHero />
        <Story />
        <FieldStories />
        <Gear />
        <Rules />
        <Contact />
      </main>
    </MotionConfig>
  )
}
