import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { KathmanduPage } from './KathmanduPage'
// The old page below page 2 is the home page's own components, so it needs the home stylesheet.
import '../styles/index.css'
import './kathmandu.css'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <KathmanduPage />
  </StrictMode>,
)

// Deep links such as /kathmandu/#gear: React renders the sections after the browser's own jump
// has given up, so jump once they exist and again when the fonts settle, unless the visitor has
// already started to scroll. Same as the home page's entry (src/main.tsx).
let target = ''
try {
  target = decodeURIComponent(location.hash.slice(1))
} catch {
  // malformed hash: stay at the top
}
if (target) {
  let moved = false
  const stop = () => (moved = true)
  addEventListener('wheel', stop, { once: true, passive: true })
  addEventListener('touchmove', stop, { once: true, passive: true })
  const jump = () => !moved && document.getElementById(target)?.scrollIntoView({ behavior: 'instant', block: 'start' })
  let frames = 0
  const wait = () => {
    if (document.getElementById(target)) {
      jump()
      void document.fonts.ready.then(jump)
    } else if (frames++ < 300) requestAnimationFrame(wait)
  }
  requestAnimationFrame(wait)
}
