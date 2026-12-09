import { useEffect, useState } from 'react'

/**
 * True once the Mustang ride (#top) reaches the top bar: from there on the old
 * page's own navbar shows. The line is the Kathmandu bar's height, or the page's
 * scroll-padding-top if larger (the phone bar is 60px, but a jump to #top stops
 * 72px down), so the old navbar is on wherever a link to the old page lands.
 */
export function useOnOldPage(): boolean {
  const [on, setOn] = useState(false)

  useEffect(() => {
    const check = () => {
      const ride = document.getElementById('top')
      const bar = document.querySelector<HTMLElement>('.k-nav__bar')?.offsetHeight ?? 84
      const padding = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0
      setOn(!!ride && ride.getBoundingClientRect().top <= Math.max(bar, padding) + 1)
    }
    check()
    window.addEventListener('scroll', check, { passive: true })
    window.addEventListener('resize', check)
    return () => {
      window.removeEventListener('scroll', check)
      window.removeEventListener('resize', check)
    }
  }, [])

  return on
}
