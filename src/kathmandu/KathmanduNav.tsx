import { Download, Menu, X } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useState } from 'react'
import { profile, resumeUrl } from '../data/profile'
import { cn } from '../lib/cn'
import { easeOutExpo } from '../lib/motion'
import { navItems } from './content'

/**
 * Nav for the Kathmandu pages. Same items, labels and résumé as the home
 * page's navbar; every link jumps to the old page's sections further down.
 * `away` hides it once the old page's own navbar has taken over.
 */
export function KathmanduNav({ away = false }: { away?: boolean }) {
  const [solid, setSolid] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      const route = document.getElementById('route')
      setSolid(route ? window.scrollY >= route.offsetTop - 90 : false)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    document.documentElement.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      document.documentElement.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  return (
    <header className={cn('k-nav', (solid || open) && 'is-solid', away && !open && 'is-away')}>
      <nav aria-label="Primary" className="k-nav__bar">
        <a href="#start" className="k-brand" aria-label={`${profile.name} — back to top`}>
          <span className="k-tile" aria-hidden="true">
            {profile.initials}
          </span>
          <span className="k-brand__name">{profile.name}</span>
        </a>

        <ul className="k-links">
          {navItems.map((item) => (
            <li key={item.href}>
              <a href={item.href}>{item.label}</a>
            </li>
          ))}
        </ul>

        <div className="k-nav__end">
          <a href={resumeUrl} download className="k-resume">
            <Download size={15} aria-hidden="true" />
            Resume
          </a>
          <button
            type="button"
            className="k-menu-btn"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="k-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
          >
            {open ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div id="k-menu" className="k-menu" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }}>
            <ul>
              {navItems.map((item, i) => (
                <motion.li
                  key={item.href}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.04 * i, duration: 0.5, ease: easeOutExpo }}
                >
                  <a href={item.href} onClick={() => setOpen(false)}>
                    {item.label}
                  </a>
                </motion.li>
              ))}
            </ul>
            <a href={resumeUrl} download className="k-menu__resume">
              <Download size={17} aria-hidden="true" /> Download Resume
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
