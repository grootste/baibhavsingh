import { useFrame, useThree } from '@react-three/fiber'
import { Suspense, useEffect, useMemo, useRef } from 'react'
import { MathUtils, Vector3, type DirectionalLight, type Group, type PerspectiveCamera } from 'three'
import { heroModel } from '../../data/hero'
import { ProceduralBike, type BikeMotion } from './Bike'
import { Dust, WindMotes, type DustSource } from './Props'
import { RiderModel } from './RiderModel'
import { CITY, SUN_DIR, trailCurve } from './world'

/** Fraction of scroll at which the bike arrives at the viewpoint. */
const ARRIVE = 0.8
/** How far along the trail the bike travels over the hero (rest is pre-roll). */
const U_START = 0.02
const U_END = 0.995

interface Key {
  at: number
  /** Camera offset in the bike frame: [right, up, back] (metres). */
  cam: [number, number, number]
  /** Look target: blend from bike (0) toward city (1), plus extra height. */
  lookCity: number
  lookUp: number
  lookAhead: number
  fov: number
  /** Desktop: shift the look target to screen-left so the bike sits right of the headline. */
  frame: number
}

// The five storyboard beats.
const KEYS: Key[] = [
  { at: 0.0, cam: [-3.6, 2.9, 9.5], lookCity: 0, lookUp: 1.3, lookAhead: 5, fov: 38, frame: 4.4 }, // 1 riding in, beside the headline
  { at: 0.3, cam: [-2.4, 2.4, 6.8], lookCity: 0, lookUp: 1.1, lookAhead: 6, fov: 42, frame: 1.2 }, // 2 chase, closer
  { at: 0.56, cam: [1.25, 1.95, 3.3], lookCity: 0, lookUp: 1.4, lookAhead: 9, fov: 46, frame: 0 }, // 3 over the shoulder, valley opens
  { at: 0.82, cam: [2.6, 2.3, 6.8], lookCity: 0.38, lookUp: 2.2, lookAhead: 0, fov: 46, frame: 0 }, // 4 viewpoint reveal
  { at: 1.0, cam: [2.6, 4.6, 7.6], lookCity: 0.8, lookUp: 70, lookAhead: 0, fov: 48, frame: 0 }, // 5 tilt to the sky
]

const ease = (t: number) => t * t * (3 - 2 * t)

function sampleKeys(p: number) {
  let i = 0
  while (i < KEYS.length - 2 && p > KEYS[i + 1].at) i++
  const a = KEYS[i]
  const b = KEYS[i + 1]
  const t = ease(MathUtils.clamp((p - a.at) / (b.at - a.at), 0, 1))
  return {
    cam: a.cam.map((v, k) => MathUtils.lerp(v, b.cam[k], t)) as [number, number, number],
    lookCity: MathUtils.lerp(a.lookCity, b.lookCity, t),
    lookUp: MathUtils.lerp(a.lookUp, b.lookUp, t),
    lookAhead: MathUtils.lerp(a.lookAhead, b.lookAhead, t),
    fov: MathUtils.lerp(a.fov, b.fov, t),
    frame: MathUtils.lerp(a.frame, b.frame, t),
  }
}

export interface RideProps {
  progress: { current: number }
  pointer: { current: { x: number; y: number } }
  warmth: { current: number }
  compact: boolean
  shadows: boolean
}

export function Ride({ progress, pointer, warmth, compact, shadows }: RideProps) {
  const camera = useThree((s) => s.camera) as PerspectiveCamera
  const bike = useRef<Group>(null)
  const sun = useRef<DirectionalLight>(null)

  const motion = useRef<BikeMotion>({ speed: 0, travel: 0, lean: 0, bounce: 0 })
  const dust = useRef<DustSource>({ position: new Vector3(), back: new Vector3(0, 0, -1), speed: 0 })
  const motesCenter = useRef(new Vector3())

  const sim = useMemo(
    () => ({
      u: U_START,
      camPos: new Vector3(),
      camLook: new Vector3(),
      init: false,
      pos: new Vector3(),
      tan: new Vector3(),
      right: new Vector3(),
      ahead: new Vector3(),
      tmp: new Vector3(),
      look: new Vector3(),
      prevHeading: 0,
    }),
    [],
  )

  useEffect(() => {
    if (sun.current) sun.current.target = bike.current ?? sun.current.target
  }, [])

  useFrame((state, dtRaw) => {
    const dt = Math.min(dtRaw, 1 / 20)
    const p = MathUtils.clamp(progress.current, 0, 1)

    // ---- bike position along the trail (eased toward the scroll target)
    const targetU = MathUtils.lerp(U_START, U_END, ease(MathUtils.clamp(p / ARRIVE, 0, 1)))
    const prevU = sim.u
    sim.u = MathUtils.damp(sim.u, targetU, 2.2, dt)
    const length = trailCurve.getLength()
    const ds = (sim.u - prevU) * length
    const m = motion.current
    m.speed = MathUtils.damp(m.speed, Math.abs(ds) / Math.max(dt, 1e-4), 6, dt)
    m.travel += ds

    trailCurve.getPointAt(sim.u, sim.pos)
    trailCurve.getTangentAt(sim.u, sim.tan)
    const heading = Math.atan2(sim.tan.x, sim.tan.z)
    // lean from turn rate × speed, clamped to a natural angle
    let dHead = heading - sim.prevHeading
    if (dHead > Math.PI) dHead -= Math.PI * 2
    if (dHead < -Math.PI) dHead += Math.PI * 2
    sim.prevHeading = heading
    const turnRate = dHead / Math.max(dt, 1e-4)
    m.lean = MathUtils.damp(m.lean, MathUtils.clamp(turnRate * m.speed * 0.045, -0.42, 0.42), 4, dt)
    const t = state.clock.elapsedTime
    m.bounce = MathUtils.damp(m.bounce, (Math.sin(t * 13) * 0.012 + Math.sin(t * 7.3) * 0.008) * Math.min(1, m.speed / 4), 12, dt)

    const g = bike.current
    if (g) {
      g.position.copy(sim.pos)
      g.rotation.set(0, heading, 0)
      const pitch = Math.atan2(sim.tan.y, Math.hypot(sim.tan.x, sim.tan.z))
      g.rotateX(-pitch)
    }

    // ---- dust source at the rear contact patch
    sim.right.set(Math.cos(heading), 0, -Math.sin(heading))
    dust.current.back.set(-sim.tan.x, 0, -sim.tan.z).normalize()
    dust.current.position.copy(sim.pos).addScaledVector(dust.current.back, 0.8)
    dust.current.speed = m.speed
    motesCenter.current.copy(sim.pos)

    // ---- camera keyframes in the bike frame
    const k = sampleKeys(p)
    const fwd = sim.tmp.set(Math.sin(heading), 0, Math.cos(heading))
    const px = pointer.current.x
    const py = pointer.current.y
    const desired = sim.ahead
      .copy(sim.pos)
      .addScaledVector(sim.right, k.cam[0] * (compact ? 0.3 : 1) + px * 0.7)
      .addScaledVector(fwd, -k.cam[2])
    desired.y += k.cam[1] - py * 0.35

    sim.look.copy(sim.pos).addScaledVector(fwd, k.lookAhead)
    sim.look.lerp(CITY, k.lookCity)
    sim.look.y = MathUtils.lerp(sim.pos.y, sim.look.y, k.lookCity) + k.lookUp
    if (compact) {
      // copy sits at the bottom on phones: look a little low so the bike rides in the upper half
      sim.look.y -= 4.8 * (1 - MathUtils.clamp(p / 0.45, 0, 1))
    } else {
      // sim.right points to screen-left, so moving the target that way puts the bike on the right
      sim.look.addScaledVector(sim.right, k.frame)
    }

    if (!sim.init) {
      sim.camPos.copy(desired)
      sim.camLook.copy(sim.look)
      sim.init = true
    }
    sim.camPos.x = MathUtils.damp(sim.camPos.x, desired.x, 3, dt)
    sim.camPos.y = MathUtils.damp(sim.camPos.y, desired.y, 3, dt)
    sim.camPos.z = MathUtils.damp(sim.camPos.z, desired.z, 3, dt)
    sim.camLook.x = MathUtils.damp(sim.camLook.x, sim.look.x, 4, dt)
    sim.camLook.y = MathUtils.damp(sim.camLook.y, sim.look.y, 4, dt)
    sim.camLook.z = MathUtils.damp(sim.camLook.z, sim.look.z, 4, dt)
    camera.position.copy(sim.camPos)
    camera.lookAt(sim.camLook)
    const fov = MathUtils.damp(camera.fov, compact ? k.fov + 12 : k.fov, 3, dt)
    if (Math.abs(fov - camera.fov) > 0.01) {
      camera.fov = fov
      camera.updateProjectionMatrix()
    }

    // ---- light: warms as we near the viewpoint, shadow box follows the bike
    warmth.current = 0.85 + 0.4 * ease(MathUtils.clamp((p - 0.5) / 0.4, 0, 1))
    if (sun.current) {
      sun.current.position.copy(sim.pos).addScaledVector(SUN_DIR, 80)
      sun.current.intensity = 2.6 + warmth.current * 0.8
      sun.current.target.updateMatrixWorld()
    }
  })

  return (
    <>
      <directionalLight
        ref={sun}
        color="#ffc27a"
        intensity={3}
        castShadow={shadows}
        shadow-mapSize={[2048, 2048]}
        shadow-camera-left={-14}
        shadow-camera-right={14}
        shadow-camera-top={14}
        shadow-camera-bottom={-14}
        shadow-camera-near={10}
        shadow-camera-far={160}
        shadow-bias={-0.0004}
        shadow-normalBias={0.04}
      />
      <hemisphereLight args={['#b79ad8', '#8a4a30', 1.35]} />
      <ambientLight color="#ffd9b0" intensity={0.3} />

      <group ref={bike}>
        {heroModel.url ? (
          <Suspense fallback={<ProceduralBike motion={motion} />}>
            <RiderModel url={heroModel.url} motion={motion} yaw={heroModel.yaw} length={heroModel.length} />
          </Suspense>
        ) : (
          <ProceduralBike motion={motion} />
        )}
      </group>

      <Dust source={dust} count={compact ? 140 : 320} />
      <WindMotes count={compact ? 60 : 180} center={motesCenter} />
    </>
  )
}
