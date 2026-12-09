/**
 * Copy for the Kathmandu pages. Every fact here already appears on the home
 * page (src/data/*) or in the December 2026 résumé. English only.
 *
 * The old page (the Upper Mustang ride and its sections) follows page 2 on the
 * same page, so every link below is an in-page anchor into it.
 */
import { profile } from '../data/profile'

/** The old page's Mustang ride: `id="top"` on the home page's hero section. */
export const mustang = '#top'

/** Rooftop board on page 1 (design board 01). */
export const board = {
  eyebrow: 'Senior QA Engineer',
  name: profile.name,
  slogan: 'Driven by curiosity. Engineered for quality.',
  line: 'Test automation · AI-agent tooling · CI/CD',
  place: 'Kathmandu, Nepal',
  cta: 'Scroll to ride',
} as const

/** Same items, labels and targets as the home page's navbar. */
export const navItems = [
  { href: '#story', label: 'Story' },
  { href: '#work', label: 'Work' },
  { href: '#gear', label: 'Gear' },
  { href: '#road', label: 'Principles' },
  { href: '#contact', label: 'Contact' },
] as const

export type Stop = {
  n: string
  title: string
  place: string
  line: string
  link: { href: string; label: string }
  color: string
  main?: boolean
}

/** Page 2 (design board 02), rewritten for visitors. */
export const route = {
  eyebrow: 'Route · A composite of real streets, not to scale',
  title: 'Thamel to Swayambhu in one scroll',
  lead: 'Six stops, one ride at golden hour. Each stop is a part of my portfolio: pick one and read on.',
} as const

export const stops: Stop[] = [
  {
    n: '01',
    title: 'Ignition',
    place: 'Thamel lane',
    line: 'A brick Newari lane, a pagoda closing the street, my name on the rooftop board. The ride starts here.',
    link: { href: mustang, label: 'Start the full ride' },
    color: '#f2b33d',
  },
  {
    n: '02',
    title: 'The trail so far',
    place: 'Chhetrapati chowk',
    line: 'Cedar Gate, from manual testing to automation, then Senior QA Engineer at Propertystack.',
    link: { href: '#story', label: 'Read the story' },
    color: '#6f9ce6',
  },
  {
    n: '03',
    title: 'Six hoardings',
    place: 'Bishnumati bridge',
    line: 'One board per field story: a framework from a blank page, payments, an AI assistant, a ledger, a team that learned to automate, and one still being written.',
    link: { href: '#work', label: 'See the work' },
    color: '#f2b33d',
    main: true,
  },
  {
    n: '04',
    title: 'The workshop',
    place: 'roadside mechanic',
    line: 'The tools I trust on any trail.',
    link: { href: '#gear', label: 'Open the toolbox' },
    color: '#c9bfd8',
  },
  {
    n: '05',
    title: 'Papers, please',
    place: 'traffic police chowk',
    line: 'Every rider gets stopped. These are the five rules I ride by.',
    link: { href: '#road', label: 'Read the rules' },
    color: '#ef6b5d',
  },
  {
    n: '06',
    title: 'The viewpoint',
    place: 'Swayambhu',
    line: "The road ends at the stupa, with the Himalaya in view. Let's build reliable software together.",
    link: { href: '#contact', label: 'Get in touch' },
    color: '#fff7ea',
  },
]

export const legend = [
  { label: 'Hoarding (H = headline, 1–6 = stories)', color: '#f2b33d', round: false },
  { label: 'Road signs', color: '#2f6fd6', round: false },
  { label: 'Workshop', color: '#c9bfd8', round: true },
  { label: 'Traffic police', color: '#d93a2b', round: true },
  { label: 'Newari temple square', color: '#d98a4a', round: false },
] as const

export const credit = 'Bike: Royal Enfield Himalayan 450, my dream bike. Original illustration; not affiliated with Royal Enfield.'

/** The band between page 2 and the old page: the road goes on to Upper Mustang. */
export const onward = { href: mustang, label: 'Ride on to Upper Mustang' } as const
