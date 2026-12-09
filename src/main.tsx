import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.tsx'
import './styles/index.css'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)

// Deep links such as /#gear (a shared or bookmarked URL): React renders the
// sections after the browser's own jump has given up, so jump once they exist and again when
// the fonts settle, unless the visitor has already started to scroll.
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
