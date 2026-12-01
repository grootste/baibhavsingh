import { useGLTF } from '@react-three/drei'
import { useFrame } from '@react-three/fiber'
import { useMemo, useRef } from 'react'
import { Box3, Vector3, type Group, type Object3D } from 'three'
import type { BikeMotion } from './Bike'

interface RiderModelProps {
  url: string
  motion: { current: BikeMotion }
  /** Model's forward axis yaw correction, radians. */
  yaw?: number
  /** Target wheelbase-ish length in metres (bike length after fitting). */
  length?: number
}

/**
 * Loads the licensed glTF rider + bike, normalises its scale and pivot to the
 * same frame as ProceduralBike (ground origin, +Z forward), spins any wheel
 * nodes it can find by name, and applies lean + suspension.
 */
export function RiderModel({ url, motion, yaw = 0, length = 2.25 }: RiderModelProps) {
  const { scene } = useGLTF(url, false) // meshopt (bundled decoder) only; no Draco CDN fetch
  const lean = useRef<Group>(null)
  const body = useRef<Group>(null)

  const { model, wheels } = useMemo(() => {
    const model = scene.clone(true)
    model.rotation.y = yaw
    model.updateMatrixWorld(true)
    const box = new Box3().setFromObject(model)
    const size = box.getSize(new Vector3())
    const scale = length / Math.max(size.x, size.z)
    model.scale.setScalar(scale)
    model.updateMatrixWorld(true)
    const fitted = new Box3().setFromObject(model)
    const center = fitted.getCenter(new Vector3())
    model.position.set(-center.x, -fitted.min.y, -center.z)
    const wheels: { node: Object3D; radius: number }[] = []
    model.traverse((o) => {
      o.castShadow = true
      o.receiveShadow = true
      if (/wheel|tyre|tire|rim/i.test(o.name) && !/steer|cover|arch/i.test(o.name)) {
        const b = new Box3().setFromObject(o)
        wheels.push({ node: o, radius: Math.max(0.2, b.getSize(new Vector3()).y / 2) })
      }
    })
    return { model, wheels }
  }, [scene, yaw, length])

  useFrame(() => {
    const m = motion.current
    if (lean.current) lean.current.rotation.z = -m.lean
    if (body.current) body.current.position.y = m.bounce * 0.6
    for (const w of wheels) w.node.rotation.x = m.travel / w.radius
  })

  return (
    <group ref={lean}>
      <group ref={body}>
        <primitive object={model} />
      </group>
    </group>
  )
}
