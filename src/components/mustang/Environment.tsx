import { useFrame } from '@react-three/fiber'
import { useEffect, useMemo, useRef } from 'react'
import {
  BackSide,
  BufferAttribute,
  BufferGeometry,
  Color,
  Float32BufferAttribute,
  MathUtils,
  PlaneGeometry,
  type Mesh,
  type ShaderMaterial,
} from 'three'
import { CITY, PALETTE, SUN_DIR, fbm, groundColor, nearestTrail, ridged, terrainHeight } from './world'

/* ------------------------------------------------------------------ sky */

const skyVertex = /* glsl */ `
varying vec3 vDir;
void main() {
  vDir = normalize(position);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`
const skyFragment = /* glsl */ `
uniform vec3 uSun;
uniform vec3 uZenith;
uniform vec3 uMid;
uniform vec3 uHorizon;
uniform float uWarmth;
varying vec3 vDir;
void main() {
  float y = clamp(vDir.y, -0.2, 1.0);
  vec3 col = mix(uHorizon, uMid, smoothstep(0.0, 0.22, y));
  col = mix(col, uZenith, smoothstep(0.18, 0.75, y));
  float s = max(dot(normalize(vDir), normalize(uSun)), 0.0);
  col += vec3(1.0, 0.72, 0.42) * pow(s, 8.0) * 0.55 * uWarmth;
  col += vec3(1.0, 0.86, 0.62) * pow(s, 64.0) * 0.9;
  col = mix(col, vec3(1.0, 0.97, 0.88), smoothstep(0.9985, 0.9993, s));
  gl_FragColor = vec4(col, 1.0);
  #include <colorspace_fragment>
}
`

export function Sky({ warmth }: { warmth: { current: number } }) {
  const mat = useRef<ShaderMaterial>(null)
  const uniforms = useMemo(
    () => ({
      uSun: { value: SUN_DIR.clone() },
      uZenith: { value: new Color('#2b1b4a') },
      uMid: { value: new Color('#b5536a') },
      uHorizon: { value: new Color('#ffb768') },
      uWarmth: { value: 1 },
    }),
    [],
  )
  useFrame(() => {
    if (mat.current) mat.current.uniforms.uWarmth.value = warmth.current
  })
  return (
    <mesh renderOrder={-1}>
      <sphereGeometry args={[900, 32, 16]} />
      <shaderMaterial ref={mat} uniforms={uniforms} vertexShader={skyVertex} fragmentShader={skyFragment} side={BackSide} depthWrite={false} fog={false} />
    </mesh>
  )
}

/* -------------------------------------------------------------- terrain */

export function Terrain({ detail }: { detail: number }) {
  const geometry = useMemo(() => {
    const W = 380
    const D = 470
    const g = new PlaneGeometry(W, D, Math.round(W * detail), Math.round(D * detail))
    g.rotateX(-Math.PI / 2)
    g.translate(10, 0, 150)
    const pos = g.attributes.position as BufferAttribute
    const dists = new Float32Array(pos.count)
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i)
      const z = pos.getZ(i)
      pos.setY(i, terrainHeight(x, z))
      dists[i] = nearestTrail(x, z).d
    }
    g.computeVertexNormals()
    const normals = g.attributes.normal as BufferAttribute
    const colors = new Float32Array(pos.count * 3)
    const c = new Color()
    for (let i = 0; i < pos.count; i++) {
      const slope = 1 - normals.getY(i)
      groundColor(pos.getX(i), pos.getZ(i), pos.getY(i), slope, dists[i], c)
      colors.set([c.r, c.g, c.b], i * 3)
    }
    g.setAttribute('color', new Float32BufferAttribute(colors, 3))
    return g
  }, [detail])

  useEffect(() => () => geometry.dispose(), [geometry])

  return (
    <mesh geometry={geometry} receiveShadow>
      <meshStandardMaterial vertexColors roughness={0.96} metalness={0} />
    </mesh>
  )
}

/* -------------------------------------------- Himalaya on the horizon */

export function FarRange({ detail }: { detail: number }) {
  const geometry = useMemo(() => {
    const segA = Math.round(220 * detail)
    const segR = Math.round(26 * detail) + 4
    const center = { x: 20, z: 160 }
    const a0 = -1.9
    const a1 = 1.9
    const r0 = 300
    const r1 = 470
    const positions: number[] = []
    const colors: number[] = []
    const c = new Color()
    for (let j = 0; j <= segR; j++) {
      const rt = j / segR
      const r = r0 + (r1 - r0) * rt
      for (let i = 0; i <= segA; i++) {
        const a = a0 + (a1 - a0) * (i / segA)
        const x = center.x + Math.sin(a) * r
        const z = center.z + Math.cos(a) * r
        const peaks = ridged(x * 0.0045, z * 0.0045, 6)
        const edgeFade = MathUtils.smoothstep(rt, 0, 0.35)
        const h = (peaks * 190 + fbm(x * 0.01, z * 0.01) * 20) * (0.35 + 0.65 * edgeFade) * (0.8 + 0.2 * Math.cos(a * 0.8))
        positions.push(x, h - 10, z)
        const snowLine = 95 + fbm(x * 0.02, z * 0.02) * 18
        c.copy(PALETTE.farRock).lerp(PALETTE.snow, MathUtils.smoothstep(h, snowLine, snowLine + 22))
        colors.push(c.r, c.g, c.b)
      }
    }
    const index: number[] = []
    const row = segA + 1
    for (let j = 0; j < segR; j++) {
      for (let i = 0; i < segA; i++) {
        const a = j * row + i
        index.push(a, a + row, a + 1, a + 1, a + row, a + row + 1)
      }
    }
    const g = new BufferGeometry()
    g.setAttribute('position', new Float32BufferAttribute(positions, 3))
    g.setAttribute('color', new Float32BufferAttribute(colors, 3))
    g.setIndex(index)
    g.computeVertexNormals()
    return g
  }, [detail])
  useEffect(() => () => geometry.dispose(), [geometry])

  return (
    <mesh geometry={geometry}>
      <meshStandardMaterial vertexColors roughness={0.9} flatShading />
    </mesh>
  )
}

/* ------------------------------------------------------- Lo Manthang */

export function WalledCity() {
  const ref = useRef<Mesh>(null)
  const houses = useMemo(() => {
    const out: { x: number; z: number; w: number; d: number; h: number; tone: number }[] = []
    let seed = 7
    const r = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646
    for (let i = 0; i < 70; i++) {
      const a = r() * Math.PI * 2
      const d = Math.sqrt(r()) * 15
      out.push({ x: CITY.x + Math.cos(a) * d, z: CITY.z + Math.sin(a) * d, w: 2 + r() * 3, d: 2 + r() * 3, h: 1.6 + r() * 2.6, tone: r() })
    }
    return out
  }, [])
  const base = 22
  return (
    <group>
      {/* square city wall */}
      {[
        [0, -17, 36, 1.2],
        [0, 17, 36, 1.2],
        [-17.4, 0, 1.2, 35],
        [17.4, 0, 1.2, 35],
      ].map(([dx, dz, w, d], i) => (
        <mesh key={i} position={[CITY.x + dx, base + 2.2, CITY.z + dz]} castShadow receiveShadow>
          <boxGeometry args={[w, 4.4, d]} />
          <meshStandardMaterial color="#d9b48a" roughness={1} />
        </mesh>
      ))}
      {houses.map((h, i) => (
        <mesh key={i} ref={i === 0 ? ref : undefined} position={[h.x, base + h.h / 2, h.z]}>
          <boxGeometry args={[h.w, h.h, h.d]} />
          <meshStandardMaterial color={h.tone > 0.75 ? '#b8493a' : h.tone > 0.35 ? '#efe1c8' : '#cfa47a'} roughness={1} />
        </mesh>
      ))}
      {/* the red monastery */}
      <mesh position={[CITY.x - 4, base + 4.5, CITY.z + 3]}>
        <boxGeometry args={[7, 9, 6]} />
        <meshStandardMaterial color="#a8392c" roughness={1} />
      </mesh>
    </group>
  )
}
