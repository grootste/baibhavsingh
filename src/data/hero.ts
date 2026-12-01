/**
 * Hero 3D model configuration.
 *
 * The hero renders a hand-built placeholder bike + rider until `url` points at
 * an optimised glTF (run `npm run optimize:model` after dropping the source
 * file in assets-src/). Keep the credit line — the model is CC BY 4.0.
 */
export const heroModel: {
  url: string | null
  /** Rotation (radians) to make the model face +Z if it was exported facing another way. */
  yaw: number
  /** Length (metres) the model is scaled to, nose to tail. */
  length: number
  credit: { title: string; author: string; href: string; license: string; licenseHref: string } | null
} = {
  url: null,
  yaw: 0,
  length: 2.25,
  credit: {
    title: 'Aprilia Tuareg 660 – Blue Driver',
    author: 'TG13730',
    href: 'https://sketchfab.com/3d-models/aprilia-tuareg-660-blue-driver-low-poly-9ed0f8e96f2142e284055e2860472576',
    license: 'CC BY 4.0',
    licenseHref: 'https://creativecommons.org/licenses/by/4.0/',
  },
}
