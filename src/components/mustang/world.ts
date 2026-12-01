import { createNoise2D } from 'simplex-noise'
import { CatmullRomCurve3, Color, MathUtils, Vector3 } from 'three'

/**
 * Procedural Upper Mustang: a winding valley trail climbing from the
 * Kali Gandaki toward a viewpoint over Lo Manthang, eroded red-clay cliffs,
 * and the Himalaya on the horizon. Everything is deterministic (seeded).
 */

function mulberry32(seed: number) {
  return () => {
    seed |= 0
    seed = (seed + 0x6d2b79f5) | 0
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

export const rand = mulberry32(1987)
const noise = createNoise2D(mulberry32(42))

export function fbm(x: number, z: number, octaves = 5): number {
  let amp = 1
  let freq = 1
  let sum = 0
  let norm = 0
  for (let i = 0; i < octaves; i++) {
    sum += amp * noise(x * freq, z * freq)
    norm += amp
    amp *= 0.5
    freq *= 2.03
  }
  return sum / norm
}

export function ridged(x: number, z: number, octaves = 5): number {
  let amp = 0.5
  let freq = 1
  let sum = 0
  for (let i = 0; i < octaves; i++) {
    const n = 1 - Math.abs(noise(x * freq, z * freq))
    sum += amp * n * n
    amp *= 0.5
    freq *= 2.1
  }
  return sum
}

/* ---------------------------------------------------------------- trail */

/** Ground-plane path of the dirt trail (x, z). Ends at the viewpoint. */
const TRAIL_XZ: [number, number][] = [
  [-8, -24],
  [-4, -8],
  [6, 12],
  [12, 30],
  [4, 50],
  [-12, 68],
  [-14, 90],
  [-2, 110],
  [16, 128],
  [22, 150],
  [12, 172],
  [-2, 192],
  [2, 214],
  [16, 232],
  [26, 250],
  [30, 262],
]

/** Trail climbs gently: height as a function of normalised distance along it. */
export const trailHeight = (u: number) => 1.5 + u * 16 + Math.sin(u * Math.PI * 3) * 1.2

export const trailCurve = new CatmullRomCurve3(
  TRAIL_XZ.map(([x, z], i) => new Vector3(x, trailHeight(i / (TRAIL_XZ.length - 1)), z)),
  false,
  'centripetal',
  0.5,
)
trailCurve.arcLengthDivisions = 600

// Dense polyline for fast nearest-distance queries.
const DENSE = 360
const densePts: { x: number; z: number; y: number }[] = []
for (let i = 0; i <= DENSE; i++) {
  const p = trailCurve.getPointAt(i / DENSE)
  densePts.push({ x: p.x, z: p.z, y: p.y })
}

/** Distance from (x,z) to the trail, and the trail height at the nearest point. */
export function nearestTrail(x: number, z: number): { d: number; y: number } {
  let best = Infinity
  let by = 0
  for (let i = 0; i < densePts.length - 1; i++) {
    const a = densePts[i]
    const b = densePts[i + 1]
    const abx = b.x - a.x
    const abz = b.z - a.z
    const t = MathUtils.clamp(((x - a.x) * abx + (z - a.z) * abz) / (abx * abx + abz * abz || 1), 0, 1)
    const px = a.x + abx * t
    const pz = a.z + abz * t
    const d = (x - px) ** 2 + (z - pz) ** 2
    if (d < best) {
      best = d
      by = a.y + (b.y - a.y) * t
    }
  }
  return { d: Math.sqrt(best), y: by }
}

/* ------------------------------------------------------------- landmarks */

export const VIEWPOINT = trailCurve.getPointAt(1)
/** Lo Manthang: the walled city on a plateau beyond the viewpoint. */
export const CITY = new Vector3(58, 0, 330)
export const CITY_RADIUS = 26
/** A chorten (stupa) near the trailhead. */
export const CHORTEN = new Vector3(-16, 0, -6)

/* --------------------------------------------------------------- terrain */

const smooth = (e0: number, e1: number, x: number) => {
  const t = MathUtils.clamp((x - e0) / (e1 - e0), 0, 1)
  return t * t * (3 - 2 * t)
}

/** Natural ground height before the trail is carved in. */
function natural(x: number, z: number, dTrail: number): number {
  const walls = Math.max(0, dTrail - 16) * 0.55 // valley walls rise away from the trail
  const hills = fbm(x * 0.012, z * 0.012) * 10 + ridged(x * 0.006 + 3, z * 0.006) * 26
  let h = 4 + hills + walls * (0.8 + 0.4 * fbm(x * 0.02, z * 0.02))
  // Mustang's eroded cliffs: soft terracing of the higher slopes
  const step = 3.2
  const terraced = Math.floor(h / step) * step + smooth(0.55, 1, (h / step) % 1) * step
  h = MathUtils.lerp(h, terraced, smooth(8, 22, h) * 0.65)
  return h
}

export function terrainHeight(x: number, z: number): number {
  const { d, y } = nearestTrail(x, z)
  const nat = natural(x, z, d)
  // carve: flat road bed, gentle shoulders, then the valley walls
  const bed = y - 0.15 + fbm(x * 0.3, z * 0.3, 2) * 0.08
  let h = MathUtils.lerp(bed, Math.max(nat, bed + 0.5), smooth(2.6, 20, d))
  // plateau for Lo Manthang
  const dc = Math.hypot(x - CITY.x, z - CITY.z)
  const plateau = 22 + fbm(x * 0.05, z * 0.05, 2) * 0.4
  h = MathUtils.lerp(plateau, h, smooth(CITY_RADIUS, CITY_RADIUS + 26, dc))
  return h
}

/* ----------------------------------------------------------------- color */

export const PALETTE = {
  clay: new Color('#b5573a'),
  ochre: new Color('#c98a4b'),
  sand: new Color('#d8a86c'),
  rust: new Color('#8c3a27'),
  rock: new Color('#7e6a60'),
  dust: new Color('#e2b98a'),
  snow: new Color('#fff4ec'),
  farRock: new Color('#6f5f8a'),
}

const tmp = new Color()
/** Banded strata colouring by height, darker on steep faces. */
export function groundColor(x: number, z: number, h: number, slope: number, dTrail: number, out: Color): Color {
  const band = (h * 0.42 + fbm(x * 0.04, z * 0.04, 2) * 1.2) % 4
  const b = band < 0 ? band + 4 : band
  if (b < 1) out.copy(PALETTE.clay)
  else if (b < 2) out.copy(PALETTE.ochre)
  else if (b < 3) out.copy(PALETTE.sand)
  else out.copy(PALETTE.rust)
  // steep faces read as raw rock
  out.lerp(tmp.copy(PALETTE.rust).multiplyScalar(0.8), smooth(0.25, 0.7, slope) * 0.6)
  // the trail itself is pale dust
  out.lerp(PALETTE.dust, 1 - smooth(1.6, 4.2, dTrail))
  // a little per-vertex variation
  const v = 0.92 + fbm(x * 0.5, z * 0.5, 2) * 0.08
  return out.multiplyScalar(v)
}

/* ------------------------------------------------------------------ sun */

/** Low golden-hour sun, slightly right of the direction of travel. */
export const SUN_DIR = new Vector3(-1, 0.27, 0.42).normalize() // low, raking from the west-ish left of the ride
