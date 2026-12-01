/**
 * Generates static brand assets with Playwright's Chromium:
 *   public/resume/Baibhav-Singh-QA-Automation-Resume.pdf  (from scripts/templates/resume.html)
 *   public/og-image.png                                   (1200×630 social preview)
 *   public/apple-touch-icon.png                           (180×180)
 *
 * Usage: npm run assets
 */
import { chromium } from '@playwright/test'
import { mkdir, readFile } from 'node:fs/promises'
import { dirname, resolve } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const font = (pkg, file) => pathToFileURL(resolve(root, 'node_modules/@fontsource-variable', pkg, 'files', file)).href
const fonts = {
  '{{FONT_INTER}}': font('inter', 'inter-latin-wght-normal.woff2'),
  '{{FONT_DISPLAY}}': font('bricolage-grotesque', 'bricolage-grotesque-latin-wght-normal.woff2'),
  '{{FONT_MONO}}': font('jetbrains-mono', 'jetbrains-mono-latin-wght-normal.woff2'),
}

async function template(name) {
  let html = await readFile(resolve(root, 'scripts/templates', name), 'utf8')
  for (const [key, value] of Object.entries(fonts)) html = html.replaceAll(key, value)
  return html
}

// Locally use the installed Google Chrome; in CI use Playwright's bundled Chromium.
const browser = await chromium.launch(process.env.CI ? {} : { channel: 'chrome' })
try {
  // Resume PDF
  const resume = await browser.newPage()
  await resume.goto(pathToFileURL(resolve(root, 'scripts/templates/resume.html')).href)
  await resume.setContent(await template('resume.html'), { waitUntil: 'load' })
  await resume.evaluate(() => document.fonts.ready)
  await mkdir(resolve(root, 'public/resume'), { recursive: true })
  await resume.pdf({ path: resolve(root, 'public/resume/Baibhav-Singh-QA-Automation-Resume.pdf'), format: 'A4', printBackground: true, preferCSSPageSize: true })
  console.log('✓ resume PDF')

  // Open Graph image
  const og = await browser.newPage({ viewport: { width: 1200, height: 630 } })
  await og.goto(pathToFileURL(resolve(root, 'scripts/templates/og.html')).href)
  await og.setContent(await template('og.html'), { waitUntil: 'load' })
  await og.evaluate(() => document.fonts.ready)
  await og.screenshot({ path: resolve(root, 'public/og-image.png') })
  console.log('✓ og-image.png')

  // Apple touch icon from the SVG favicon
  const icon = await browser.newPage({ viewport: { width: 180, height: 180 } })
  const svg = await readFile(resolve(root, 'public/favicon.svg'), 'utf8')
  await icon.setContent(`<style>*{margin:0}body{width:180px;height:180px;background:#ff6b2c}svg{width:180px;height:180px;display:block}</style>${svg}`)
  await icon.screenshot({ path: resolve(root, 'public/apple-touch-icon.png') })
  console.log('✓ apple-touch-icon.png')
} finally {
  await browser.close()
}
