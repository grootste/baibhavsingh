import { expect, test, type Page } from '@playwright/test'

/**
 * The Kathmandu ride at /kathmandu/: page 1 (hero) and page 2 (route), then
 * the old page on the same page: the home page's Upper Mustang ride and its sections.
 */
const PAGE = '/kathmandu/'

/** Route stops on page 2 and the old-page section each one scrolls to. */
const STOPS = [
  { title: 'Ignition', link: 'Start the full ride', id: 'top', heading: '' },
  { title: 'The trail so far', link: 'Read the story', id: 'story', heading: 'The trail so far.' },
  { title: 'Six hoardings', link: 'See the work', id: 'work', heading: 'The rides that taught me the most.' },
  { title: 'The workshop', link: 'Open the toolbox', id: 'gear', heading: 'Gear I trust on any trail.' },
  { title: 'Papers, please', link: 'Read the rules', id: 'road', heading: 'Rules of the road.' },
  { title: 'The viewpoint', link: 'Get in touch', id: 'contact', heading: "Let's Build Reliable Software Together." },
]

/** The old page's sections after the Mustang ride, in page order. */
const SECTIONS = STOPS.filter((s) => s.heading)

/** Console errors worth failing on (GPU driver chatter in headless Chromium is not). */
function collectErrors(page: Page) {
  const errors: string[] = []
  page.on('pageerror', (e) => errors.push(`pageerror: ${e.message}`))
  page.on('console', (m) => {
    if (m.type() === 'error' && !/GL Driver|WebGL|GPU stall/i.test(m.text())) errors.push(m.text())
  })
  return errors
}

/**
 * In-page links jump at once instead of with the page's smooth scroll. On CI the 3D ride renders
 * in software, and a smooth scroll can still be running when a test follows the next link, which
 * then gets lost. Where a link lands is the same either way; "Scroll to ride" keeps the smooth scroll.
 */
async function jumpInstantly(page: Page) {
  await page.addInitScript(() =>
    document.addEventListener('DOMContentLoaded', () => {
      const style = document.createElement('style')
      style.textContent = 'html { scroll-behavior: auto !important; }'
      document.head.append(style)
    }),
  )
}

/** The section heading a link should land on, checked in the viewport. */
async function expectSection(page: Page, id: string, heading: string, path = PAGE) {
  await expect(page).toHaveURL(new RegExp(`${path}#${id}$`))
  const h2 = page.locator(`section#${id}`).getByRole('heading', { level: 2 })
  await expect(h2).toHaveText(heading)
  await expect(h2).toBeInViewport()
}

/** The Mustang ride's headline (the home page's h1), in view. */
async function expectMustangRide(page: Page) {
  await expect(page).toHaveURL(new RegExp(`${PAGE}#top$`))
  const h1 = page.locator('#top').getByRole('heading', { level: 1 })
  await expect(h1).toContainText('Driven by Curiosity.')
  await expect(h1).toBeInViewport()
}

test.describe('kathmandu ride', () => {
  test('page 1: the rooftop board carries the name, role and slogan', async ({ page }) => {
    await page.goto(PAGE)
    await expect(page).toHaveTitle(/Kathmandu Ride · Baibhav Singh/)
    const hero = page.locator('section.k-hero')
    await expect(hero.getByRole('heading', { level: 1 })).toHaveText('Baibhav Singh')
    await expect(hero).toContainText('Senior QA Engineer')
    await expect(hero).toContainText('Driven by curiosity. Engineered for quality.')
    await expect(hero).toContainText('Test automation · AI-agent tooling · CI/CD')
    await expect(hero).toContainText('Kathmandu, Nepal')
    await expect(hero.getByRole('link', { name: /Scroll to ride/ })).toHaveAttribute('href', '#route')
  })

  test('scroll to ride takes the visitor to page 2, the route, at the top of the screen', async ({ page }) => {
    await page.goto(PAGE)
    await page.getByRole('link', { name: /Scroll to ride/ }).click()
    await expect(page).toHaveURL(/#route$/)
    const title = page.locator('section#route').getByRole('heading', { level: 2 })
    await expect(title).toHaveText('Thamel to Swayambhu in one scroll')
    await expect(title).toBeInViewport()
    await expect.poll(() => page.locator('#route').evaluate((el) => Math.abs(el.getBoundingClientRect().top) <= 1)).toBe(true)
  })

  test('page 2: map, legend and six stops, each linking further down the page', async ({ page }) => {
    await page.goto(`${PAGE}#route`)
    const route = page.locator('section#route')
    await expect(route.getByRole('img', { name: /Map of the ride/ })).toBeVisible()
    await expect(route.locator('.k-legend li')).toHaveCount(5)
    const stops = route.locator('ol > li')
    await expect(stops).toHaveCount(STOPS.length)
    for (const [i, stop] of STOPS.entries()) {
      await expect(stops.nth(i).getByRole('heading', { level: 3 })).toContainText(stop.title)
      await expect(stops.nth(i).getByRole('link', { name: stop.link })).toHaveAttribute('href', `#${stop.id}`)
    }
  })

  test('each stop scrolls to its section of the old page', async ({ page }) => {
    await jumpInstantly(page)
    for (const stop of SECTIONS) {
      await page.goto(`${PAGE}#route`)
      await expect(page.locator('#route h2')).toBeInViewport()
      // scoped: the old page's Contact section has its own "Get in touch"
      await page.locator('#route').getByRole('link', { name: stop.link }).click()
      await expectSection(page, stop.id, stop.heading)
    }
  })

  test('the first stop starts the Mustang ride', async ({ page }) => {
    await jumpInstantly(page)
    await page.goto(`${PAGE}#route`)
    await page.locator('#route').getByRole('link', { name: 'Start the full ride' }).click()
    await expectMustangRide(page)
  })

  test('after page 2 the road goes on into the old page, in order', async ({ page }) => {
    await jumpInstantly(page)
    await page.goto(PAGE)
    const order = ['start', 'route', 'top', ...SECTIONS.map((s) => s.id)]
    const tops = await page.evaluate((ids) => ids.map((id) => document.getElementById(id)!.getBoundingClientRect().top + window.scrollY), order)
    expect(tops).toEqual([...tops].sort((a, b) => a - b))
    for (const s of SECTIONS) await expect(page.locator(`section#${s.id}`).getByRole('heading', { level: 2 })).toHaveText(s.heading)

    const onward = page.getByRole('link', { name: 'Ride on to Upper Mustang' })
    await expect(onward).toHaveAttribute('href', '#top')
    await onward.click()
    await expectMustangRide(page)
  })

  test('one top bar at a time: the old navbar takes over at the Mustang ride', async ({ page }) => {
    await page.goto(PAGE)
    const kathmanduBar = page.locator('header.k-nav')
    const oldBar = page.locator('.k-oldbar > header')
    await expect(kathmanduBar).toBeVisible()
    await expect(oldBar).toBeHidden()

    await page.evaluate(() => document.getElementById('top')!.scrollIntoView({ behavior: 'instant' }))
    await expect(oldBar).toBeVisible()
    await expect(kathmanduBar).toBeHidden()
    await expect(oldBar.getByRole('link', { name: /back to top/ })).toHaveAttribute('href', '#top')

    await page.evaluate(() => document.getElementById('route')!.scrollIntoView({ behavior: 'instant' }))
    await expect(kathmanduBar).toBeVisible()
    await expect(oldBar).toBeHidden()
  })

  test('navigation reaches the old page sections', async ({ page, isMobile }) => {
    await jumpInstantly(page)
    await page.goto(PAGE)
    if (isMobile) await page.getByRole('button', { name: 'Open menu' }).click()
    const nav = isMobile ? page.locator('#k-menu') : page.getByRole('navigation', { name: 'Primary' })
    for (const [label, id] of [
      ['Story', 'story'],
      ['Work', 'work'],
      ['Gear', 'gear'],
      ['Principles', 'road'],
      ['Contact', 'contact'],
    ]) {
      await expect(nav.getByRole('link', { name: label, exact: true })).toHaveAttribute('href', `#${id}`)
    }
    await nav.getByRole('link', { name: 'Gear', exact: true }).click()
    await expectSection(page, 'gear', 'Gear I trust on any trail.')
  })

  test('the old page works here as on the home page: field story dialog and its own menu', async ({ page, isMobile }) => {
    await page.goto(`${PAGE}#work`)
    await page.getByRole('button', { name: /Read the full story: A framework from a blank page/ }).click()
    const dialog = page.getByRole('dialog', { name: 'A framework from a blank page' })
    await expect(dialog).toBeVisible()
    await expect(dialog.getByRole('button', { name: 'Close story' })).toBeFocused()
    await page.keyboard.press('Escape')
    await expect(dialog).toBeHidden()
    if (isMobile) {
      await page.locator('.k-oldbar').getByRole('button', { name: 'Open menu' }).click()
      await expect(page.locator('#mobile-menu')).toBeVisible()
      await page.keyboard.press('Escape')
      await expect(page.locator('#mobile-menu')).toBeHidden()
    }
  })

  test('a shared deep link lands on its section of the old page', async ({ page }) => {
    await page.goto(`${PAGE}#gear`)
    await expectSection(page, 'gear', 'Gear I trust on any trail.')
  })

  test('the 3D Mustang ride loads only as the visitor nears it, without moving the page', async ({ page }) => {
    const scene: string[] = []
    page.on('request', (r) => /MustangScene/.test(r.url()) && scene.push(r.url()))
    await page.goto(`${PAGE}?ride=force`)
    await page.waitForTimeout(1500)
    expect(scene).toEqual([])
    await expect(page.locator('#top canvas')).toHaveCount(0)
    const storyTop = () => page.evaluate(() => document.getElementById('story')!.getBoundingClientRect().top + window.scrollY)
    const before = await storyTop()

    await page.evaluate(() => document.getElementById('route')!.scrollIntoView({ behavior: 'instant' }))
    await expect(page.locator('#top canvas')).toHaveCount(1, { timeout: 20_000 })
    expect(scene).toHaveLength(1)
    expect(await storyTop()).toBeCloseTo(before, 0)
  })

  test('resume link downloads the real PDF', async ({ page, request, isMobile }) => {
    await page.goto(PAGE)
    if (isMobile) await page.getByRole('button', { name: 'Open menu' }).click()
    const link = isMobile ? page.locator('#k-menu').getByRole('link', { name: /Download Resume/ }) : page.getByRole('navigation', { name: 'Primary' }).getByRole('link', { name: /Resume/ })
    await expect(link).toHaveAttribute('download', '')
    const href = await link.getAttribute('href')
    expect(href).toMatch(/\.pdf$/)
    const res = await request.get(href!)
    expect(res.status()).toBe(200)
    expect(res.headers()['content-type']).toContain('pdf')
  })

  test('mobile menu covers the screen and closes with Escape', async ({ page, isMobile }) => {
    test.skip(!isMobile, 'mobile only')
    await page.goto(PAGE)
    await page.getByRole('button', { name: 'Open menu' }).click()
    const menu = page.locator('#k-menu')
    await expect(menu.getByRole('link', { name: 'Contact', exact: true })).toBeInViewport()
    const box = await menu.boundingBox()
    expect(box!.height).toBeGreaterThan(0.5 * page.viewportSize()!.height)
    await page.keyboard.press('Escape')
    await expect(menu).toBeHidden()
  })

  test('the ride: scrolling the hero moves the odometer from 0.0 to 3.0 km', async ({ page }) => {
    await page.goto(PAGE)
    const odometer = page.locator('.k-dash__odo > span')
    await expect(odometer).toHaveText('0.0')
    const pinned = await page.locator('section.k-hero').evaluate((el) => el.getBoundingClientRect().height)
    expect(pinned).toBeGreaterThan(1.5 * page.viewportSize()!.height)
    await page.evaluate(() => {
      const hero = document.querySelector<HTMLElement>('section.k-hero')!
      window.scrollTo({ top: hero.offsetHeight - window.innerHeight, behavior: 'instant' })
    })
    await expect(odometer).toHaveText('3.0')
  })

  test('the engine hint shows at the top of the ride and fades once riding', async ({ page, isMobile }) => {
    test.skip(isMobile, 'the hint is part of the desktop composition')
    await page.goto(PAGE)
    const hint = page.locator('.k-hint')
    await expect(hint).toHaveText('Scroll to start the engine')
    await expect.poll(() => hint.evaluate((el) => Number(getComputedStyle(el).opacity))).toBe(1)
    await page.evaluate(() => window.scrollTo({ top: 400, behavior: 'instant' }))
    await expect.poll(() => hint.evaluate((el) => Number(getComputedStyle(el).opacity))).toBe(0)
  })

  test('reduced motion gets a still page: no pinned ride, no 3D', async ({ browser }) => {
    const context = await browser.newContext({ reducedMotion: 'reduce' })
    const page = await context.newPage()
    await page.goto(PAGE)
    await expect(page.locator('section.k-hero').getByRole('heading', { level: 1 })).toBeVisible()
    const h = await page.locator('section.k-hero').evaluate((el) => el.getBoundingClientRect().height)
    expect(h).toBeLessThan(1.2 * (await page.evaluate(() => window.innerHeight)))
    await page.waitForTimeout(300)
    expect(await page.evaluate(() => document.getAnimations().length)).toBe(0)
    // the old page's still hero, as on the home page
    await expect(page.locator('section#top h1')).toBeAttached()
    await expect(page.locator('#top canvas')).toHaveCount(0)
    await context.close()
  })

  test('the page is in English only', async ({ page }) => {
    await page.goto(PAGE)
    await expect(page.locator('html')).toHaveAttribute('lang', 'en')
    const text = await page.locator('body').innerText()
    expect(text).not.toMatch(/[ऀ-ॿ]/)
  })

  test('no horizontal overflow and no console errors after a full scroll', async ({ page }) => {
    const errors = collectErrors(page)
    await page.goto(PAGE)
    const height = await page.evaluate(() => document.documentElement.scrollHeight)
    for (let y = 0; y < height; y += 500) await page.evaluate((top) => window.scrollTo({ top, behavior: 'instant' }), y)
    await page.waitForTimeout(500)
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)
    expect(overflow).toBeLessThanOrEqual(0)
    expect(errors).toEqual([])
  })

  test('link preview image and sitemap entry are served', async ({ page, request }) => {
    await page.goto(PAGE)
    await expect(page.locator('meta[property="og:image"]')).toHaveAttribute('content', /\/kathmandu\/og-image\.png$/)
    const image = await request.get(`${PAGE}og-image.png`)
    expect(image.status()).toBe(200)
    expect(image.headers()['content-type']).toContain('png')
    const sitemap = await request.get('/sitemap.xml')
    expect(await sitemap.text()).toContain('/kathmandu/</loc>')
  })
})

test.describe('links into the home page', () => {
  test('a shared deep link lands on its section', async ({ page }) => {
    await page.goto('/#contact')
    await expectSection(page, 'contact', "Let's Build Reliable Software Together.", '/')
  })
})
