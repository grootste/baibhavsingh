import { ArrowUp, ArrowUpRight, Check, Copy, Download, Mail } from 'lucide-react'
import { useState } from 'react'
import { heroModel } from '../../data/hero'
import { profile, resumeUrl } from '../../data/profile'
import { GitHubIcon, LinkedInIcon } from '../ui/Icons'
import { PrayerFlagMark } from '../ui/PrayerFlagMark'
import { Reveal } from '../ui/Reveal'

const YEAR = new Date().getFullYear()

/** Yellow flag — end of the trail, for now. */
export function Contact() {
  const [copied, setCopied] = useState(false)

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2000)
    } catch {
      window.location.href = `mailto:${profile.email}`
    }
  }

  const channels = [
    { label: 'LinkedIn', value: 'baibhav-singh-grootste', href: profile.links.linkedin, icon: <LinkedInIcon size={20} /> },
    { label: 'GitHub', value: 'github.com/grootste', href: profile.links.github, icon: <GitHubIcon size={20} /> },
    { label: 'Resume', value: 'One-page PDF', href: resumeUrl, icon: <Download size={20} aria-hidden="true" />, download: true },
  ]

  return (
    <section id="contact" aria-labelledby="contact-title" className="bg-flag-yellow pt-[clamp(5rem,10vw,8rem)] text-ink">
      <div className="container-x">
        <div className="grid gap-14 lg:grid-cols-2 lg:items-end">
          <Reveal className="flex flex-col gap-6">
            <p className="kicker text-[#6b3d06]">End of the trail — for now</p>
            <h2 id="contact-title" className="font-display text-[clamp(2.75rem,6.5vw,4.75rem)] font-extrabold leading-[0.98] tracking-[-0.025em]">
              Let&apos;s Build Reliable Software Together.
            </h2>
            <p className="max-w-xl text-lg leading-relaxed text-[#4a2e0c]">
              Hiring for QA automation, SDET or an automation lead — or need a Playwright framework built? I&apos;d love to hear the story of your
              product. {profile.availability}.
            </p>
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href={`mailto:${profile.email}?subject=${encodeURIComponent('Hello Baibhav')}`}
                className="inline-flex min-h-13 items-center justify-center gap-2.5 rounded-full bg-ink px-7 font-semibold text-snow transition-transform hover:-translate-y-0.5"
              >
                <Mail size={18} aria-hidden="true" />
                Get in touch
              </a>
              <button
                type="button"
                onClick={copyEmail}
                className="inline-flex min-h-13 items-center justify-center gap-2 rounded-full border-2 border-ink px-6 font-mono text-sm font-medium transition-colors hover:bg-ink hover:text-snow"
              >
                {copied ? <Check size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}
                {profile.email}
              </button>
              <output aria-live="polite" className="sr-only">
                {copied ? 'Email address copied to clipboard' : ''}
              </output>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <ul className="flex flex-col gap-3">
              {channels.map((c) => (
                <li key={c.label}>
                  <a
                    href={c.href}
                    {...(c.download ? { download: true } : { target: '_blank', rel: 'noopener noreferrer' })}
                    className="group flex min-h-18 items-center gap-4 rounded-2xl bg-snow px-5 transition-transform duration-300 hover:-translate-y-0.5"
                  >
                    <span className="grid size-11 place-items-center rounded-xl bg-sand-100 text-ink">{c.icon}</span>
                    <span className="flex-1">
                      <span className="block font-semibold">{c.label}</span>
                      <span className="block font-mono text-sm text-ink-muted">{c.value}</span>
                    </span>
                    <ArrowUpRight size={18} aria-hidden="true" className="text-ink-subtle transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </a>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <footer className="mt-20 flex flex-col items-start justify-between gap-4 border-t border-ink/20 py-8 text-sm text-[#4a2e0c] md:flex-row md:items-center">
          <p>
            © {YEAR} {profile.name} · Built with React Three Fiber, tested with Playwright.
            {heroModel.url && heroModel.credit && (
              <>
                {' '}
                3D bike &amp; rider:{' '}
                <a href={heroModel.credit.href} className="underline underline-offset-2" target="_blank" rel="noopener noreferrer">
                  “{heroModel.credit.title}”
                </a>{' '}
                by {heroModel.credit.author},{' '}
                <a href={heroModel.credit.licenseHref} className="underline underline-offset-2" target="_blank" rel="noopener noreferrer">
                  {heroModel.credit.license}
                </a>
                .
              </>
            )}
          </p>
          <div className="flex items-center gap-4">
            <PrayerFlagMark size="md" />
            <a href="#top" aria-label="Back to top" className="grid size-11 place-items-center rounded-full border-2 border-ink/70 transition-colors hover:bg-ink hover:text-snow">
              <ArrowUp size={16} aria-hidden="true" />
            </a>
          </div>
        </footer>
      </div>
    </section>
  )
}
