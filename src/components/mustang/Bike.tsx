import { RoundedBox } from '@react-three/drei'
import { useFrame } from '@react-three/fiber'
import { useMemo, useRef, type ReactNode } from 'react'
import { DoubleSide, Quaternion, Vector3, type Group } from 'three'

/** Motion state written by the ride controller and read by whichever bike is mounted. */
export interface BikeMotion {
  speed: number
  /** Accumulated wheel travel in metres. */
  travel: number
  /** Lean angle in radians (+ = lean right). */
  lean: number
  /** Suspension offset in metres. */
  bounce: number
}

const UP = new Vector3(0, 1, 0)

/** A capsule spanning two points — arms, legs, frame tubes. */
function Limb({ a, b, r, color, metal = 0, rough = 0.8 }: { a: [number, number, number]; b: [number, number, number]; r: number; color: string; metal?: number; rough?: number }) {
  const { pos, quat, len } = useMemo(() => {
    const va = new Vector3(...a)
    const vb = new Vector3(...b)
    const dir = vb.clone().sub(va)
    const len = dir.length()
    return {
      pos: va.clone().add(vb).multiplyScalar(0.5),
      quat: new Quaternion().setFromUnitVectors(UP, dir.normalize()),
      len,
    }
  }, [a, b])
  return (
    <mesh position={pos} quaternion={quat} castShadow>
      <capsuleGeometry args={[r, Math.max(0.001, len - r * 2), 4, 10]} />
      <meshStandardMaterial color={color} metalness={metal} roughness={rough} />
    </mesh>
  )
}

function Wheel({ radius, tube, spokes = 16, children }: { radius: number; tube: number; spokes?: number; children?: ReactNode }) {
  return (
    <group rotation={[0, Math.PI / 2, 0]}>
      {/* knobby tyre */}
      <mesh castShadow>
        <torusGeometry args={[radius - tube, tube, 10, 40]} />
        <meshStandardMaterial color="#1b1a1c" roughness={0.95} />
      </mesh>
      {/* rim */}
      <mesh>
        <torusGeometry args={[radius - tube * 2.1, tube * 0.28, 6, 40]} />
        <meshStandardMaterial color="#c9cbd0" metalness={0.85} roughness={0.3} />
      </mesh>
      {/* spokes */}
      {Array.from({ length: spokes }).map((_, i) => (
        <mesh key={i} rotation={[0, 0, (i / spokes) * Math.PI * 2]} position={[0, 0, 0]}>
          <boxGeometry args={[0.006, (radius - tube * 2.1) * 2, 0.006]} />
          <meshStandardMaterial color="#b8bbc2" metalness={0.8} roughness={0.35} />
        </mesh>
      ))}
      {/* hub */}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.05, 0.05, 0.14, 14]} />
        <meshStandardMaterial color="#3a3a40" metalness={0.7} roughness={0.4} />
      </mesh>
      {children}
    </group>
  )
}

const JACKET = '#b39a6e'
const JACKET_DARK = '#6d5d43'
const PANTS = '#3b3a3f'
const BOOT = '#1d1c1f'
const BLUE = '#1f4fd1'

/**
 * Hand-built adventure bike and rider used until the licensed glTF model is
 * added. Proportions follow a mid-size adventure bike (~1.55 m wheelbase,
 * 21"/18" wheels). Origin: ground, midway between the contact patches; +Z forward.
 */
export function ProceduralBike({ motion }: { motion: { current: BikeMotion } }) {
  const lean = useRef<Group>(null)
  const body = useRef<Group>(null)
  const front = useRef<Group>(null)
  const rear = useRef<Group>(null)

  useFrame(() => {
    const m = motion.current
    if (lean.current) lean.current.rotation.z = -m.lean
    if (body.current) body.current.position.y = m.bounce
    if (front.current) front.current.rotation.x = m.travel / 0.4
    if (rear.current) rear.current.rotation.x = m.travel / 0.37
  })

  return (
    <group ref={lean}>
      {/* wheels stay on the ground */}
      <group position={[0, 0.4, 0.8]}>
        <group ref={front}>
          <Wheel radius={0.4} tube={0.055} />
        </group>
      </group>
      <group position={[0, 0.37, -0.75]}>
        <group ref={rear}>
          <Wheel radius={0.37} tube={0.065} />
        </group>
      </group>

      {/* sprung mass */}
      <group ref={body}>
        {/* forks (gold USD tubes) */}
        <Limb a={[0.1, 0.4, 0.8]} b={[0.1, 1.08, 0.5]} r={0.03} color="#c9a23a" metal={0.8} rough={0.3} />
        <Limb a={[-0.1, 0.4, 0.8]} b={[-0.1, 1.08, 0.5]} r={0.03} color="#c9a23a" metal={0.8} rough={0.3} />
        <mesh position={[0, 0.8, 0.86]} rotation={[0.35, 0, 0]} castShadow>
          <boxGeometry args={[0.18, 0.04, 0.34]} />
          <meshStandardMaterial color="#e8e8ea" roughness={0.6} />
        </mesh>

        {/* rally fairing, headlights, screen */}
        <RoundedBox args={[0.34, 0.32, 0.28]} radius={0.06} position={[0, 1.1, 0.62]} rotation={[0.35, 0, 0]} castShadow>
          <meshStandardMaterial color="#f2f2f0" roughness={0.45} />
        </RoundedBox>
        <mesh position={[0, 1.07, 0.76]} rotation={[0.35, 0, 0]}>
          <boxGeometry args={[0.2, 0.08, 0.02]} />
          <meshStandardMaterial color="#fff6dc" emissive="#ffd98a" emissiveIntensity={1.4} />
        </mesh>
        <mesh position={[0, 1.36, 0.56]} rotation={[-0.45, 0, 0]}>
          <planeGeometry args={[0.32, 0.3]} />
          <meshPhysicalMaterial color="#9fb6c8" transparent opacity={0.35} roughness={0.05} side={DoubleSide} />
        </mesh>

        {/* bars + hand guards */}
        <mesh position={[0, 1.2, 0.44]} rotation={[0, 0, Math.PI / 2]} castShadow>
          <cylinderGeometry args={[0.016, 0.016, 0.82, 8]} />
          <meshStandardMaterial color="#1c1c1f" roughness={0.5} />
        </mesh>
        {[-1, 1].map((s) => (
          <RoundedBox key={s} args={[0.08, 0.1, 0.16]} radius={0.03} position={[s * 0.4, 1.21, 0.5]} castShadow>
            <meshStandardMaterial color={BLUE} roughness={0.5} />
          </RoundedBox>
        ))}

        {/* tank with livery */}
        <RoundedBox args={[0.46, 0.3, 0.56]} radius={0.1} position={[0, 1.0, 0.2]} castShadow>
          <meshStandardMaterial color={BLUE} roughness={0.35} metalness={0.15} />
        </RoundedBox>
        {[-1, 1].map((s) => (
          <mesh key={s} position={[s * 0.235, 0.95, 0.24]} rotation={[0, s * Math.PI / 2, 0]}>
            <planeGeometry args={[0.42, 0.1]} />
            <meshStandardMaterial color="#f2f2f0" roughness={0.5} side={DoubleSide} />
          </mesh>
        ))}

        {/* seat & tail */}
        <RoundedBox args={[0.3, 0.1, 0.72]} radius={0.045} position={[0, 0.95, -0.34]} castShadow>
          <meshStandardMaterial color="#141416" roughness={0.9} />
        </RoundedBox>
        <RoundedBox args={[0.22, 0.12, 0.34]} radius={0.04} position={[0, 0.98, -0.82]} rotation={[-0.15, 0, 0]} castShadow>
          <meshStandardMaterial color="#f2f2f0" roughness={0.5} />
        </RoundedBox>

        {/* engine, bash plate, frame, swingarm, shock */}
        <RoundedBox args={[0.32, 0.36, 0.46]} radius={0.05} position={[0, 0.56, 0.08]} castShadow>
          <meshStandardMaterial color="#2c2c31" metalness={0.6} roughness={0.45} />
        </RoundedBox>
        <mesh position={[0, 0.34, 0.12]} rotation={[0.12, 0, 0]} castShadow>
          <boxGeometry args={[0.3, 0.04, 0.56]} />
          <meshStandardMaterial color="#9a9da3" metalness={0.8} roughness={0.35} />
        </mesh>
        {[-1, 1].map((s) => (
          <group key={s}>
            <Limb a={[s * 0.12, 0.98, 0.48]} b={[s * 0.14, 0.56, -0.18]} r={0.022} color="#1a1a1d" metal={0.4} />
            <Limb a={[s * 0.12, 0.45, -0.12]} b={[s * 0.12, 0.37, -0.75]} r={0.03} color="#2a2a2e" metal={0.6} rough={0.4} />
          </group>
        ))}
        <Limb a={[0, 0.48, -0.32]} b={[0, 0.9, -0.12]} r={0.035} color="#e0b22c" metal={0.4} rough={0.4} />

        {/* exhaust */}
        <Limb a={[0.17, 0.62, -0.2]} b={[0.19, 0.84, -0.66]} r={0.05} color="#9b9ea6" metal={0.9} rough={0.25} />

        {/* aluminium panniers */}
        {[-1, 1].map((s) => (
          <RoundedBox key={s} args={[0.17, 0.36, 0.46]} radius={0.02} position={[s * 0.3, 0.82, -0.62]} castShadow>
            <meshStandardMaterial color="#bdbcb6" metalness={0.65} roughness={0.4} />
          </RoundedBox>
        ))}

        {/* ---------------- rider ---------------- */}
        {/* torso (adventure jacket), leaning into the bars */}
        <Limb a={[0, 1.08, -0.26]} b={[0, 1.52, -0.06]} r={0.17} color={JACKET} rough={0.85} />
        <RoundedBox args={[0.3, 0.32, 0.12]} radius={0.04} position={[0, 1.36, -0.27]} rotation={[0.42, 0, 0]} castShadow>
          <meshStandardMaterial color="#3e4a3c" roughness={0.9} />
        </RoundedBox>
        {/* arms */}
        {[-1, 1].map((s) => (
          <group key={s}>
            <Limb a={[s * 0.19, 1.5, -0.06]} b={[s * 0.29, 1.3, 0.2]} r={0.055} color={JACKET} />
            <Limb a={[s * 0.29, 1.3, 0.2]} b={[s * 0.36, 1.21, 0.44]} r={0.048} color={JACKET_DARK} />
            <mesh position={[s * 0.37, 1.2, 0.46]} castShadow>
              <sphereGeometry args={[0.05, 10, 8]} />
              <meshStandardMaterial color="#232226" roughness={0.8} />
            </mesh>
            {/* legs */}
            <Limb a={[s * 0.13, 1.02, -0.22]} b={[s * 0.22, 0.96, 0.18]} r={0.075} color={PANTS} />
            <Limb a={[s * 0.22, 0.96, 0.18]} b={[s * 0.2, 0.52, 0.02]} r={0.065} color={PANTS} />
            <RoundedBox args={[0.11, 0.24, 0.24]} radius={0.03} position={[s * 0.2, 0.46, 0.06]} castShadow>
              <meshStandardMaterial color={BOOT} roughness={0.7} />
            </RoundedBox>
          </group>
        ))}
        {/* adventure helmet with peak and visor */}
        <group position={[0, 1.68, 0.02]} rotation={[0.25, 0, 0]}>
          <mesh castShadow>
            <sphereGeometry args={[0.15, 24, 18]} />
            <meshStandardMaterial color="#f4f4f2" roughness={0.35} />
          </mesh>
          <mesh position={[0, 0.02, 0.1]} rotation={[0.1, 0, 0]}>
            <sphereGeometry args={[0.125, 20, 12, -0.9, 1.8, 1.0, 0.7]} />
            <meshStandardMaterial color="#1b1d24" metalness={0.6} roughness={0.15} />
          </mesh>
          <mesh position={[0, 0.12, 0.13]} rotation={[0.35, 0, 0]} castShadow>
            <boxGeometry args={[0.2, 0.012, 0.16]} />
            <meshStandardMaterial color={BLUE} roughness={0.5} />
          </mesh>
          <mesh position={[0, -0.09, 0.12]} rotation={[0.5, 0, 0]}>
            <boxGeometry args={[0.1, 0.06, 0.08]} />
            <meshStandardMaterial color="#d8d8d6" roughness={0.5} />
          </mesh>
        </group>
      </group>
    </group>
  )
}
