import { expect, test, type Page } from '@playwright/test'

const SECTIONS = [
  { id: 'story', heading: 'The trail so far.' },
  { id: 'work', heading: 'The rides that taught me the most.' },
  { id: 'gear', heading: 'Gear I trust on any trail.' },
  { id: 'road', heading: 'Rules of the road.' },
  { id: 'contact', heading: "Let's Build Reliable Software Together." },
]

/** Console errors worth failing on (GPU driver chatter in headless Chromium is not). */
function collectErrors(page: Page) {
  const errors: string[] = []
  page.on('pageerror', (e) => errors.push(`pageerror: ${e.message}`))
  page.on('console', (m) => {
    if (m.type() === 'error' && !/GL Driver|WebGL|GPU stall/i.test(m.text())) errors.push(m.text())
  })
  return errors
}

test.describe('portfolio', () => {
  test('hero shows the headline, role line and both calls to action', async ({ page }) => {
    await page.goto('/')
    await expect(page).toHaveTitle(/Baibhav Singh/)
    const hero = page.locator('#top')
    await expect(hero.getByRole('heading', { level: 1 })).toContainText('Driven by Curiosity.')
    await expect(hero.getByRole('heading', { level: 1 })).toContainText('Engineered for Quality.')
    await expect(hero).toContainText('QA Automation Engineer')
    await expect(hero.getByRole('link', { name: /Explore My Work/ })).toHaveAttribute('href', '#work')
    await expect(hero.getByRole('link', { name: /Let.s Connect/ })).toHaveAttribute('href', '#contact')
  })

  test('every story section renders with a heading', async ({ page }) => {
    await page.goto('/')
    for (const s of SECTIONS) {
      const section = page.locator(`section#${s.id}`)
      await section.scrollIntoViewIfNeeded()
      const heading = section.getByRole('heading', { level: 2 })
      await expect(heading).toBeVisible()
      await expect(heading).toHaveText(s.heading)
    }
  })

  test('primary navigation jumps to each section', async ({ page, isMobile }) => {
    await page.goto('/')
    for (const [label, id] of [
      ['Work', 'work'],
      ['Contact', 'contact'],
    ] as const) {
      if (isMobile) await page.getByRole('button', { name: 'Open menu' }).click()
      const nav = isMobile ? page.locator('#mobile-menu') : page.getByRole('navigation', { name: 'Primary' })
      await nav.getByRole('link', { name: label, exact: true }).click()
      await expect(page).toHaveURL(new RegExp(`#${id}$`))
      await expect(page.locator(`section#${id}`)).toBeInViewport()
    }
  })

  test('mobile menu closes with Escape', async ({ page, isMobile }) => {
    test.skip(!isMobile, 'mobile only')
    await page.goto('/')
    const toggle = page.getByRole('button', { name: 'Open menu' })
    await toggle.click()
    await expect(page.locator('#mobile-menu')).toBeVisible()
    await page.keyboard.press('Escape')
    await expect(page.locator('#mobile-menu')).toBeHidden()
  })

  test('a field story opens in an accessible dialog and closes with Escape', async ({ page }) => {
    await page.goto('/#work')
    await page.getByRole('button', { name: /Read the full story: A framework from a blank page/ }).click()
    const dialog = page.getByRole('dialog', { name: 'A framework from a blank page' })
    await expect(dialog).toBeVisible()
    await expect(dialog).toContainText('No proprietary code or confidential client data is shown.')
    await expect(dialog.getByRole('button', { name: 'Close story' })).toBeFocused()
    await page.keyboard.press('Escape')
    await expect(dialog).toBeHidden()
  })

  test('resume download is a real PDF', async ({ page, request }) => {
    await page.goto('/')
    const href = await page.locator('#contact').getByRole('link', { name: /Resume/ }).getAttribute('href')
    expect(href).toMatch(/\.pdf$/)
    const res = await request.get(href!)
    expect(res.status()).toBe(200)
    expect(res.headers()['content-type']).toContain('pdf')
  })

  test('contact channels point at the right places', async ({ page }) => {
    await page.goto('/#contact')
    const contact = page.locator('#contact')
    await expect(contact.getByRole('link', { name: /Get in touch/ })).toHaveAttribute('href', /^mailto:singh\.baibhav321@gmail\.com/)
    for (const [name, url] of [
      ['LinkedIn', 'https://www.linkedin.com/in/baibhav-singh-grootste/'],
      ['GitHub', 'https://github.com/grootste'],
    ]) {
      const link = contact.getByRole('link', { name: new RegExp(name) })
      await expect(link).toHaveAttribute('href', url)
      await expect(link).toHaveAttribute('rel', /noopener/)
    }
  })

  test('no horizontal overflow and no console errors after a full scroll', async ({ page }) => {
    const errors = collectErrors(page)
    await page.goto('/')
    const height = await page.evaluate(() => document.documentElement.scrollHeight)
    for (let y = 0; y < height; y += 600) await page.evaluate((top) => window.scrollTo(0, top), y)
    await page.waitForTimeout(500)
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)
    expect(overflow).toBeLessThanOrEqual(0)
    expect(errors).toEqual([])
  })

  test('static assets referenced by the page are served', async ({ request }) => {
    for (const path of ['/favicon.svg', '/apple-touch-icon.png', '/og-image.png', '/site.webmanifest', '/robots.txt', '/sitemap.xml']) {
      const res = await request.get(path)
      expect(res.status(), path).toBe(200)
    }
  })

  test('skip link moves focus past the navigation', async ({ page, isMobile }) => {
    test.skip(isMobile, 'keyboard flow')
    await page.goto('/')
    await page.keyboard.press('Tab')
    const skip = page.getByRole('link', { name: 'Skip to content' })
    await expect(skip).toBeFocused()
    await expect(skip).toHaveAttribute('href', '#main')
  })
})

test.describe('hero modes', () => {
  test('reduced motion gets the static illustrated hero and no WebGL', async ({ browser }) => {
    const context = await browser.newContext({ reducedMotion: 'reduce' })
    const page = await context.newPage()
    await page.goto('/')
    await expect(page.locator('#top h1')).toBeVisible()
    await expect(page.locator('#top canvas')).toHaveCount(0)
    // static hero is a single screen, not the long scroll-pinned ride
    const h = await page.locator('#top').evaluate((el) => el.getBoundingClientRect().height)
    expect(h).toBeLessThan(1.2 * (await page.evaluate(() => window.innerHeight)))
    await context.close()
  })

  test('the 3D ride mounts a canvas and pins the hero for scrolling', async ({ page }) => {
    const errors = collectErrors(page)
    await page.goto('/?ride=force')
    await expect(page.locator('#top canvas')).toHaveCount(1, { timeout: 20_000 })
    const h = await page.locator('#top').evaluate((el) => el.getBoundingClientRect().height)
    expect(h).toBeGreaterThan(3 * (await page.evaluate(() => window.innerHeight)))
    await page.evaluate(() => window.scrollTo(0, document.getElementById('top')!.offsetHeight * 0.5))
    await page.waitForTimeout(800)
    expect(errors).toEqual([])
  })
})
