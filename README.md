# Baibhav Singh — QA Automation Portfolio

**Driven by Curiosity. Engineered for Quality.**

A story-driven portfolio for a QA Automation Engineer / Automation Lead. The hero is a
scroll-driven 3D ride along a dirt trail through Upper Mustang, Nepal, at golden hour.
The rest of the page follows the five colours of a prayer-flag string, one per section:
the career story, field stories from real projects, the skills toolkit, working principles,
and contact.

> Live: https://grootste.github.io/qa-automation-portfolio/ _(after GitHub Pages is enabled; see Deploy below)_

## Stack

| Area | Tools |
| --- | --- |
| App | Vite 8, React 19, TypeScript (strict) |
| Styling | Tailwind CSS v4 (`@theme` tokens in `src/styles/index.css`) |
| 3D | three.js r182, React Three Fiber 9, drei 10, simplex-noise |
| Motion | Motion (`motion/react`), with OS reduced-motion respected everywhere |
| Icons / fonts | lucide-react, Inter, Bricolage Grotesque, JetBrains Mono (self-hosted via Fontsource) |
| Quality | oxlint, `tsc -b`, Playwright e2e (desktop + mobile), GitHub Actions |

## Getting started

```bash
npm install
npm run dev          # http://localhost:5173
```

| Script | What it does |
| --- | --- |
| `npm run dev` | Dev server with HMR |
| `npm run build` | Type-check and production build into `dist/` |
| `npm run preview` | Serve the production build |
| `npm run lint` / `npm run typecheck` | oxlint / TypeScript |
| `npm test` | Playwright e2e suite (builds and serves the app itself) |
| `npm run check` | Lint, build and test in one go |
| `npm run assets` | Regenerate the resume PDF, OG image and touch icon from `scripts/templates/` |
| `npm run optimize:model` | Optimise `assets-src/rider.glb` into `public/models/rider.glb` |

Locally, Playwright and the asset script use your installed Google Chrome (`channel: 'chrome'`).
CI uses Playwright's bundled Chromium.

## How the hero works

- **World** (`src/components/mustang/world.ts`): seeded noise terrain with a carved trail
  (Catmull-Rom curve), terraced cliff strata, a far Himalayan ring with a snow line, and
  landmarks: a chorten at the trailhead, a prayer-flag viewpoint, and the walled city of Lo Manthang.
- **Ride** (`Ride.tsx`): scroll progress through a pinned, 340–380vh section moves the bike
  along the trail. Lean comes from turn rate × speed, wheels spin with distance travelled,
  and dust is emitted from the rear tyre. The camera blends between five storyboard beats
  (ride in → chase → over the shoulder → viewpoint reveal → tilt to the sky) with damping, plus
  subtle pointer parallax on fine pointers.
- **Fallbacks** (`MustangHero.tsx`): an illustrated SVG landscape (`StaticLandscape.tsx`) is shown
  when the visitor prefers reduced motion, WebGL is unavailable, the device looks low-power
  (≤ 2 cores, ≤ 2 GB memory, or Save-Data), or drei's `PerformanceMonitor` reports the frame
  rate can't be held. The canvas pauses when the hero is off-screen.
- `?ride=force` keeps the 3D ride on slow or software GPUs. Tests and screenshots use it.

### Using the licensed 3D bike + rider

Until a model is added, the hero renders a hand-built stand-in bike and rider. To use the
recommended free model:

1. Download **"Aprilia Tuareg 660 – Blue Driver" by TG13730** (CC BY 4.0) from Sketchfab as **GLB**:
   https://sketchfab.com/3d-models/aprilia-tuareg-660-blue-driver-low-poly-9ed0f8e96f2142e284055e2860472576
2. Save it as `assets-src/rider.glb`. This folder is git-ignored, so raw downloads are never committed.
3. Run `npm run optimize:model`. This uses meshopt compression and WebP textures, and keeps named
   nodes so the wheels can still spin.
4. In `src/data/hero.ts`, set `url: \`${import.meta.env.BASE_URL}models/rider.glb\``. Adjust `yaw` if the
   bike faces the wrong way.
5. Keep the credit. The footer shows it automatically whenever `url` is set, as CC BY requires.

## Updating content

All copy lives in `src/data/`. You never need to touch components to change it.

| File | Contents |
| --- | --- |
| `profile.ts` | Name, role, location, availability, email, LinkedIn/GitHub, resume file |
| `story.ts` | Career chapters, credentials, gear (skills) and the five rules |
| `projects.ts` | Field stories (situation → what I did → where it landed, plus dialog details) and earlier university work |
| `hero.ts` | 3D model URL, orientation, scale and credit |

Editing rules: keep every fact verifiable against the resume, tell the story rather than leading
with numbers, and never include confidential client data, internal URLs or proprietary code.

To update the resume PDF, edit `scripts/templates/resume.html` and run `npm run assets`.

## Placeholders to fill in

- **Analytics & reporting story** (`src/data/projects.ts`, `id: 'analytics'`): it renders as a
  dashed "next story" card until `placeholder: true` is removed and the three beats are written.
- **3D model**: see above. The procedural stand-in is used until then.

## Deploy (GitHub Pages)

`.github/workflows/ci.yml` runs lint, type-check and the Playwright suite on every push and PR.
On `main` it also builds with `BASE_PATH=/<repo-name>/` and deploys to GitHub Pages.

One-time setup: **Settings → Pages → Build and deployment → Source: GitHub Actions**.

If you rename the repo or use a custom domain, update the absolute URLs in `index.html`
(canonical, Open Graph, JSON-LD), `public/robots.txt` and `public/sitemap.xml`.

## Accessibility & performance notes

- Skip link, landmark structure, one `h1`, labelled sections and native `<dialog>` for stories.
- Every Motion animation follows `prefers-reduced-motion`, which also switches the hero to the static illustration.
- The 3D scene is lazy-loaded into its own chunk. DPR is capped (1.25 on phones, 1.75 on desktop),
  shadows are desktop-only, and terrain and particle detail drop on small screens.

## Credits

- Optional 3D model: "Aprilia Tuareg 660 – Blue Driver" by TG13730, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
- Everything else (terrain, sky, props, stand-in rider, illustration) is generated in code for this project.
