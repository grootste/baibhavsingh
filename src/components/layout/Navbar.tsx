import { Download, Menu, X } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useState } from 'react'
import { profile, resumeUrl } from '../../data/profile'
import { cn } from '../../lib/cn'
import { easeOutExpo } from '../../lib/motion'
import { LogoMark } from '../ui/Icons'

const NAV_ITEMS = [
  { id: 'story', label: 'Story' },
  { id: 'work', label: 'Work' },
  { id: 'gear', label: 'Gear' },
  { id: 'road', label: 'Principles' },
  { id: 'contact', label: 'Contact' },
] as const

/** Transparent over the ride; turns solid night once the hero is behind us. */
export function Navbar() {
  const [solid, setSolid] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      const hero = document.getElementById('top')
      const end = hero ? hero.offsetTop + hero.offsetHeight - 80 : 80
      setSolid(window.scrollY > end)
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
    <header className="fixed inset-x-0 top-0 z-50">
      <div
        className={cn(
          'transition-[background-color,box-shadow] duration-500',
          solid || open ? 'bg-night/90 shadow-[0_10px_30px_-20px_rgb(0_0_0/0.6)] backdrop-blur-xl' : 'bg-gradient-to-b from-night/55 to-transparent',
        )}
      >
        <nav aria-label="Primary" className="container-x flex h-16 items-center justify-between md:h-18">
          <a href="#top" className="flex items-center gap-3 rounded-xl" aria-label={`${profile.name} — back to top`}>
            <LogoMark />
            <span className="hidden font-display text-[1.02rem] font-bold tracking-tight text-snow sm:inline">{profile.name}</span>
          </a>

          <ul className="hidden items-center gap-1 lg:flex">
            {NAV_ITEMS.map((item) => (
              <li key={item.id}>
                <a href={`#${item.id}`} className="rounded-full px-4 py-2 text-sm font-medium text-sand-100 transition-colors hover:bg-snow/10 hover:text-snow">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <a
              href={resumeUrl}
              download
              className="hidden min-h-11 items-center gap-2 rounded-full bg-snow px-5 text-sm font-semibold text-ink transition-transform hover:-translate-y-0.5 sm:inline-flex"
            >
              <Download size={15} aria-hidden="true" />
              Resume
            </a>
            <button
              type="button"
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? 'Close menu' : 'Open menu'}
              className="grid size-11 place-items-center rounded-full text-snow transition-colors hover:bg-snow/10 lg:hidden"
            >
              {open ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
            </button>
          </div>
        </nav>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            className="fixed inset-x-0 bottom-0 top-16 bg-night/97 backdrop-blur-xl lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            <ul className="container-x flex flex-col pt-6">
              {NAV_ITEMS.map((item, i) => (
                <motion.li
                  key={item.id}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.04 * i, duration: 0.5, ease: easeOutExpo }}
                >
                  <a
                    href={`#${item.id}`}
                    onClick={() => setOpen(false)}
                    className="flex items-center gap-4 border-b border-snow/10 py-4 font-display text-2xl font-bold text-snow"
                  >
                    <span aria-hidden="true" className={cn('h-5 w-3.5 rounded-[2px]', ['bg-flag-blue-bright', 'bg-snow', 'bg-flag-red-bright', 'bg-flag-green-bright', 'bg-flag-yellow'][i])} />
                    {item.label}
                  </a>
                </motion.li>
              ))}
            </ul>
            <div className="container-x mt-8">
              <a href={resumeUrl} download className="inline-flex min-h-13 w-full items-center justify-center gap-2 rounded-full bg-ember font-semibold text-night">
                <Download size={17} aria-hidden="true" /> Download Resume
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
