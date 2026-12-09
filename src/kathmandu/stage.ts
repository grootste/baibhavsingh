/**
 * Stage geometry for the Kathmandu hero. Each composition is drawn on a fixed
 * design stage (board 01 for landscape screens, board 06 for portrait ones)
 * and then scaled to the screen by `fitStage`.
 */
export type Kind = 'desktop' | 'phone'

export type Composition = {
  kind: Kind
  /** Design stage size, in design pixels. */
  width: number
  height: number
  /** Art drawn past the left and right edges, for screens wider than the design. */
  bleed: number
  /** Top colour of the sky, shown if the screen is taller than the stage. */
  sky: string
  /** Region that must stay on screen: the rooftop board and the bike. */
  focus: { x1: number; y1: number; x2: number; y2: number }
  /** Vanishing point of the street, used as the camera dolly origin. */
  vp: { x: number; y: number }
  /** Where the rear tyre meets the road. */
  bike: { x: number; y: number }
}

export const DESKTOP: Composition = {
  kind: 'desktop',
  width: 1440,
  height: 900,
  bleed: 420,
  sky: '#23243f',
  focus: { x1: 340, y1: 100, x2: 1410, y2: 890 },
  vp: { x: 700, y: 612 },
  bike: { x: 490, y: 896 },
}

export const PHONE: Composition = {
  kind: 'phone',
  width: 390,
  height: 844,
  // Facades continue toward the viewer on both sides, so tablets get street, not blur.
  bleed: 300,
  sky: '#211838',
  focus: { x1: 60, y1: 92, x2: 372, y2: 830 },
  vp: { x: 195, y: 486 },
  bike: { x: 135, y: 844 },
}

/** Landscape screens wide enough to hold the board and the bike side by side get the desktop art. */
export const pickComposition = (width: number, height: number): Composition => (width / height >= 1.17 ? DESKTOP : PHONE)

export type Fit = {
  /** Design pixels to CSS pixels. */
  scale: number
  /** Screen position of the stage origin, in CSS pixels. */
  x: number
  y: number
  /** Visible part of the stage, in design pixels. */
  view: { x: number; y: number; width: number; height: number }
  /** False when part of the screen falls outside the drawn art (a backdrop fills it). */
  covers: boolean
}

/**
 * Scale and place a stage on a screen. It covers the screen when the focus
 * region still fits below the nav; otherwise it shrinks until the focus fits.
 * The crop keeps the design's centre where it can, trims the bottom before the
 * top, keeps the board clear of the nav's buttons and never cuts off the bike.
 */
export function fitStage(c: Composition, screenWidth: number, screenHeight: number, navHeight: number): Fit {
  const focusWidth = c.focus.x2 - c.focus.x1
  const focusHeight = c.focus.y2 - c.focus.y1
  const minX = -c.bleed
  const maxX = c.width + c.bleed

  let scale = Math.max(screenWidth / c.width, screenHeight / c.height)
  if (screenWidth / scale < focusWidth || screenHeight / scale < focusHeight + navHeight / scale) {
    scale = Math.min(screenWidth / focusWidth, (screenHeight - navHeight) / focusHeight)
  }
  const w = screenWidth / scale
  const h = screenHeight / scale

  let x = c.width / 2 - w / 2
  x = Math.min(Math.max(x, c.focus.x2 - w), c.focus.x1)
  x = w >= maxX - minX ? minX - (w - (maxX - minX)) / 2 : Math.min(Math.max(x, minX), maxX - w)

  let y = h <= c.height ? Math.min(Math.max(c.focus.y2 - h, 0), c.height - h) : c.height - h
  y = Math.min(y, c.focus.y1 - navHeight / scale)
  // A sliver of backdrop above the art reads as a seam; let the board tuck a few
  // pixels into the (empty) bottom of the nav band instead.
  if (y < 0 && -y * scale <= 12 && h <= c.height) y = 0

  const covers = x >= minX - 0.5 && x + w <= maxX + 0.5 && y >= -0.5 && y + h <= c.height + 0.5
  return { scale, x: -x * scale, y: -y * scale, view: { x, y, width: w, height: h }, covers }
}
