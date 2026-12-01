import { useFrame } from '@react-three/fiber'
import { useEffect, useMemo, useRef } from 'react'
import {
  AdditiveBlending,
  BufferGeometry,
  CanvasTexture,
  Color,
  DodecahedronGeometry,
  Float32BufferAttribute,
  Line,
  LineBasicMaterial,
  NormalBlending,
  Object3D,
  Vector3,
  type Group,
  type InstancedMesh,
  type Points,
} from 'three'
import { CHORTEN, VIEWPOINT, nearestTrail, rand, terrainHeight, trailCurve } from './world'

/* ------------------------------------------------------------- boulders */

export function Rocks({ count }: { count: number }) {
  const mesh = useRef<InstancedMesh>(null)
  const geometry = useMemo(() => {
    const g = new DodecahedronGeometry(1, 1)
    const p = g.attributes.position
    for (let i = 0; i < p.count; i++) {
      const v = new Vector3().fromBufferAttribute(p, i)
      v.multiplyScalar(0.75 + Math.abs(Math.sin(v.x * 4.1 + v.z * 3.3)) * 0.35)
      v.y *= 0.7
      p.setXYZ(i, v.x, v.y, v.z)
    }
    g.computeVertexNormals()
    return g
  }, [])
  useEffect(() => () => geometry.dispose(), [geometry])

  useEffect(() => {
    const m = mesh.current
    if (!m) return
    const o = new Object3D()
    const c = new Color()
    let placed = 0
    let guard = 0
    while (placed < count && guard++ < count * 20) {
      const u = rand()
      const p = trailCurve.getPointAt(u)
      const side = rand() > 0.5 ? 1 : -1
      const x = p.x + side * (3.2 + rand() * 20)
      const z = p.z + (rand() - 0.5) * 18
      if (nearestTrail(x, z).d < 2.8) continue
      const s = 0.25 + Math.pow(rand(), 3) * 2.2
      // Sit on the lowest point of the footprint so nothing hovers over a slope;
      // skip spots too steep for a boulder to rest on.
      const r = s * 0.9
      const hs = [terrainHeight(x, z), terrainHeight(x + r, z), terrainHeight(x - r, z), terrainHeight(x, z + r), terrainHeight(x, z - r)]
      const lo = Math.min(...hs)
      if (Math.max(...hs) - lo > r * 1.4) continue
      o.position.set(x, lo - s * 0.12, z)
      o.rotation.set(rand() * 3, rand() * 3, rand() * 3)
      o.scale.set(s * (0.8 + rand() * 0.5), s, s * (0.8 + rand() * 0.5))
      o.updateMatrix()
      m.setMatrixAt(placed, o.matrix)
      m.setColorAt(placed, c.setHSL(0.04 + rand() * 0.03, 0.35 + rand() * 0.2, 0.28 + rand() * 0.18))
      placed++
    }
    m.count = placed
    m.instanceMatrix.needsUpdate = true
    if (m.instanceColor) m.instanceColor.needsUpdate = true
  }, [count])

  return (
    <instancedMesh ref={mesh} args={[geometry, undefined, count]} castShadow receiveShadow>
      <meshStandardMaterial roughness={1} flatShading />
    </instancedMesh>
  )
}

/* ---------------------------------------------------------- chorten */

/** Mustang chorten: whitewashed base, red & grey bands, gilded spire. */
export function Chorten() {
  const y = terrainHeight(CHORTEN.x, CHORTEN.z)
  const tiers: [number, number, string][] = [
    [3.2, 1.2, '#efe6d6'],
    [2.6, 0.5, '#a8392c'],
    [2.3, 0.5, '#efe6d6'],
    [2.0, 0.4, '#5b5a66'],
  ]
  let acc = y
  return (
    <group position={[CHORTEN.x, 0, CHORTEN.z]} rotation={[0, 0.4, 0]}>
      {tiers.map(([w, h, color], i) => {
        const py = acc + h / 2
        acc += h
        return (
          <mesh key={i} position={[0, py, 0]} castShadow receiveShadow>
            <boxGeometry args={[w, h, w]} />
            <meshStandardMaterial color={color} roughness={1} />
          </mesh>
        )
      })}
      <mesh position={[0, acc + 0.7, 0]} castShadow>
        <sphereGeometry args={[0.85, 20, 12, 0, Math.PI * 2, 0, Math.PI / 2]} />
        <meshStandardMaterial color="#efe6d6" roughness={1} />
      </mesh>
      <mesh position={[0, acc + 1.9, 0]} castShadow>
        <coneGeometry args={[0.28, 1.6, 12]} />
        <meshStandardMaterial color="#d8a640" metalness={0.6} roughness={0.35} />
      </mesh>
    </group>
  )
}

/* ------------------------------------------------------- prayer flags */

const FLAG_COLORS = ['#2f6bff', '#fff6ea', '#f0433a', '#1fb86a', '#ffc531']

function FlagString({ from, to, sag = 1.4, count = 16 }: { from: Vector3; to: Vector3; sag?: number; count?: number }) {
  const group = useRef<Group>(null)
  const flags = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => {
        const t = (i + 0.5) / count
        const p = from.clone().lerp(to, t)
        p.y -= Math.sin(t * Math.PI) * sag
        return { p, color: FLAG_COLORS[i % FLAG_COLORS.length], phase: i * 0.7 }
      }),
    [from, to, sag, count],
  )
  const line = useMemo(() => {
    const pts: number[] = []
    for (let i = 0; i <= 24; i++) {
      const t = i / 24
      const p = from.clone().lerp(to, t)
      p.y -= Math.sin(t * Math.PI) * sag
      pts.push(p.x, p.y, p.z)
    }
    const g = new BufferGeometry()
    g.setAttribute('position', new Float32BufferAttribute(pts, 3))
    return new Line(g, new LineBasicMaterial({ color: '#f5e6d0' }))
  }, [from, to, sag])
  useEffect(
    () => () => {
      line.geometry.dispose()
      ;(line.material as LineBasicMaterial).dispose()
    },
    [line],
  )
  const yaw = Math.atan2(to.x - from.x, to.z - from.z) - Math.PI / 2

  useFrame((state) => {
    const t = state.clock.elapsedTime
    group.current?.children.forEach((child, i) => {
      child.rotation.x = Math.sin(t * 3.1 + i * 0.7) * 0.35 + 0.25
      child.rotation.z = Math.sin(t * 2.3 + i) * 0.08
    })
  })

  return (
    <group>
      <primitive object={line} />
      <group ref={group}>
        {flags.map((f, i) => (
          <group key={i} position={f.p} rotation={[0, yaw, 0]}>
            <mesh position={[0, -0.38, 0]}>
              <planeGeometry args={[0.5, 0.7]} />
              <meshStandardMaterial color={f.color} side={2} roughness={0.9} />
            </mesh>
          </group>
        ))}
      </group>
    </group>
  )
}

export function PrayerFlags() {
  const vp = VIEWPOINT
  const a = useMemo(() => new Vector3(vp.x - 6, terrainHeight(vp.x - 6, vp.z + 4) + 4.2, vp.z + 4), [vp])
  const b = useMemo(() => new Vector3(vp.x + 7, terrainHeight(vp.x + 7, vp.z + 9) + 3.6, vp.z + 9), [vp])
  const c = useMemo(() => new Vector3(CHORTEN.x, terrainHeight(CHORTEN.x, CHORTEN.z) + 6.4, CHORTEN.z), [])
  const d = useMemo(() => new Vector3(CHORTEN.x + 11, terrainHeight(CHORTEN.x + 11, CHORTEN.z - 6) + 2, CHORTEN.z - 6), [])
  return (
    <group>
      {[a, b].map((p, i) => (
        <mesh key={i} position={[p.x, p.y - 2.1, p.z]} castShadow>
          <cylinderGeometry args={[0.06, 0.08, 4.4, 6]} />
          <meshStandardMaterial color="#6b4a33" roughness={1} />
        </mesh>
      ))}
      <FlagString from={a} to={b} count={18} />
      <FlagString from={c} to={d} count={14} sag={1.8} />
    </group>
  )
}

/* ------------------------------------------------------------- dust */

function softDot(): CanvasTexture {
  const cv = document.createElement('canvas')
  cv.width = cv.height = 64
  const ctx = cv.getContext('2d')!
  const g = ctx.createRadialGradient(32, 32, 0, 32, 32, 32)
  g.addColorStop(0, 'rgba(255,255,255,1)')
  g.addColorStop(0.5, 'rgba(255,255,255,0.35)')
  g.addColorStop(1, 'rgba(255,255,255,0)')
  ctx.fillStyle = g
  ctx.fillRect(0, 0, 64, 64)
  return new CanvasTexture(cv)
}

const dustVertex = /* glsl */ `
attribute float aAge;
attribute float aSize;
varying float vAge;
void main() {
  vAge = aAge;
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  gl_PointSize = aSize * (1.0 + aAge * 3.0) * (300.0 / -mv.z);
  gl_Position = projectionMatrix * mv;
}
`
const dustFragment = /* glsl */ `
uniform sampler2D uMap;
uniform vec3 uColor;
uniform float uOpacity;
varying float vAge;
void main() {
  vec4 t = texture2D(uMap, gl_PointCoord);
  float a = t.a * (1.0 - vAge) * uOpacity;
  if (a < 0.01) discard;
  gl_FragColor = vec4(uColor, a);
  #include <colorspace_fragment>
}
`

export interface DustSource {
  /** World position of the rear-wheel contact patch. */
  position: Vector3
  /** Backward direction (unit). */
  back: Vector3
  /** Current speed (units/s). */
  speed: number
}

/** Kicked-up trail dust: a CPU ring buffer of particles emitted at the rear wheel. */
export function Dust({ source, count }: { source: { current: DustSource }; count: number }) {
  const points = useRef<Points>(null)
  const map = useMemo(() => softDot(), [])
  const state = useMemo(() => {
    const pos = new Float32Array(count * 3)
    const vel = new Float32Array(count * 3)
    const age = new Float32Array(count).fill(1)
    const life = new Float32Array(count).fill(1)
    const size = new Float32Array(count)
    for (let i = 0; i < count; i++) size[i] = 0.6 + Math.random() * 0.9
    const g = new BufferGeometry()
    g.setAttribute('position', new Float32BufferAttribute(pos, 3))
    g.setAttribute('aAge', new Float32BufferAttribute(age, 1))
    g.setAttribute('aSize', new Float32BufferAttribute(size, 1))
    return { pos, vel, age, life, g, next: 0, carry: 0 }
  }, [count])
  useEffect(
    () => () => {
      state.g.dispose()
      map.dispose()
    },
    [state, map],
  )

  const uniforms = useMemo(() => ({ uMap: { value: map }, uColor: { value: new Color('#e9c79c') }, uOpacity: { value: 0.55 } }), [map])

  useFrame((_, dtRaw) => {
    const dt = Math.min(dtRaw, 0.05)
    const s = source.current
    // emission rate scales with speed
    state.carry += dt * Math.min(140, s.speed * 26)
    while (state.carry >= 1) {
      state.carry -= 1
      const i = state.next
      state.next = (state.next + 1) % count
      state.pos[i * 3] = s.position.x + (Math.random() - 0.5) * 0.4
      state.pos[i * 3 + 1] = s.position.y + 0.1
      state.pos[i * 3 + 2] = s.position.z + (Math.random() - 0.5) * 0.4
      const k = 0.4 + Math.random() * 0.8
      state.vel[i * 3] = s.back.x * s.speed * 0.25 * k + (Math.random() - 0.5) * 1.2
      state.vel[i * 3 + 1] = 0.5 + Math.random() * 1.1
      state.vel[i * 3 + 2] = s.back.z * s.speed * 0.25 * k + (Math.random() - 0.5) * 1.2
      state.age[i] = 0
      state.life[i] = 1.4 + Math.random() * 1.6
    }
    for (let i = 0; i < count; i++) {
      if (state.age[i] >= 1) continue
      state.age[i] = Math.min(1, state.age[i] + dt / state.life[i])
      state.vel[i * 3] *= 0.97
      state.vel[i * 3 + 1] *= 0.96
      state.vel[i * 3 + 2] *= 0.97
      state.pos[i * 3] += (state.vel[i * 3] + 0.35) * dt // light crosswind
      state.pos[i * 3 + 1] += state.vel[i * 3 + 1] * dt
      state.pos[i * 3 + 2] += state.vel[i * 3 + 2] * dt
    }
    state.g.attributes.position.needsUpdate = true
    state.g.attributes.aAge.needsUpdate = true
  })

  return (
    <points ref={points} geometry={state.g} frustumCulled={false}>
      <shaderMaterial uniforms={uniforms} vertexShader={dustVertex} fragmentShader={dustFragment} transparent depthWrite={false} blending={NormalBlending} />
    </points>
  )
}

/* -------------------------------------------- wind-blown motes in the air */

export function WindMotes({ count, center }: { count: number; center: { current: Vector3 } }) {
  const ref = useRef<Points>(null)
  const map = useMemo(() => softDot(), [])
  const geo = useMemo(() => {
    const p = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      p[i * 3] = (Math.random() - 0.5) * 60
      p[i * 3 + 1] = Math.random() * 14
      p[i * 3 + 2] = (Math.random() - 0.5) * 60
    }
    const g = new BufferGeometry()
    g.setAttribute('position', new Float32BufferAttribute(p, 3))
    return g
  }, [count])
  useEffect(
    () => () => {
      geo.dispose()
      map.dispose()
    },
    [geo, map],
  )
  useFrame((state, dt) => {
    const pts = ref.current
    if (!pts) return
    pts.position.copy(center.current)
    const p = geo.attributes.position.array as Float32Array
    const t = state.clock.elapsedTime
    for (let i = 0; i < count; i++) {
      p[i * 3] += (1.6 + Math.sin(t + i) * 0.4) * dt
      p[i * 3 + 1] += Math.sin(t * 0.7 + i * 1.3) * 0.15 * dt
      if (p[i * 3] > 30) p[i * 3] -= 60
    }
    geo.attributes.position.needsUpdate = true
  })
  return (
    <points ref={ref} geometry={geo} frustumCulled={false}>
      <pointsMaterial map={map} size={0.14} color="#ffe2b8" transparent opacity={0.5} depthWrite={false} blending={AdditiveBlending} />
    </points>
  )
}

