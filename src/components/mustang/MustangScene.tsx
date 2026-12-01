import { PerformanceMonitor } from '@react-three/drei'
import { Canvas } from '@react-three/fiber'
import { useRef, useState } from 'react'
import { ACESFilmicToneMapping, PCFSoftShadowMap } from 'three'
import { FarRange, Sky, Terrain, WalledCity } from './Environment'
import { Chorten, PrayerFlags, Rocks } from './Props'
import { Ride } from './Ride'

export interface MustangSceneProps {
  /** Scroll progress through the pinned hero, 0..1. */
  progress: { current: number }
  pointer: { current: { x: number; y: number } }
  /** Pause rendering when off-screen. */
  active: boolean
  compact: boolean
  onReady?: () => void
  /** Called if the device can't hold a usable frame rate. */
  onStruggle?: () => void
}

export default function MustangScene({ progress, pointer, active, compact, onReady, onStruggle }: MustangSceneProps) {
  const warmth = useRef(1)
  const [dpr, setDpr] = useState(compact ? 1.25 : 1.75)
  const shadows = !compact

  return (
    <Canvas
      frameloop={active ? 'always' : 'never'}
      dpr={[1, dpr]}
      shadows={shadows ? { type: PCFSoftShadowMap } : false}
      camera={{ position: [0, 8, -30], fov: 40, near: 0.1, far: 2200 }}
      gl={{ antialias: !compact, powerPreference: 'high-performance', toneMapping: ACESFilmicToneMapping, toneMappingExposure: 1.05 }}
      onCreated={() => requestAnimationFrame(() => onReady?.())}
      aria-hidden="true"
    >
      <color attach="background" args={['#ffb768']} />
      <fogExp2 attach="fog" args={['#eaa271', compact ? 0.0042 : 0.0036]} />
      <PerformanceMonitor
        onDecline={() => setDpr(1)}
        flipflops={3}
        onFallback={() => onStruggle?.()}
      />
      <Sky warmth={warmth} />
      <Terrain detail={compact ? 0.26 : 0.55} />
      <FarRange detail={compact ? 0.5 : 1} />
      <WalledCity />
      <Chorten />
      <PrayerFlags />
      <Rocks count={compact ? 90 : 260} />
      <Ride progress={progress} pointer={pointer} warmth={warmth} compact={compact} shadows={shadows} />
    </Canvas>
  )
}
