import { useRef, useMemo } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float, Stars, MeshDistortMaterial, Sphere } from '@react-three/drei'
import * as THREE from 'three'

function Particles({ count = 800 }: { count?: number }) {
  const ref = useRef<THREE.Points>(null)
  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 25
      pos[i * 3 + 1] = (Math.random() - 0.5) * 25
      pos[i * 3 + 2] = (Math.random() - 0.5) * 25
    }
    return pos
  }, [count])

  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.y = state.clock.elapsedTime * 0.02
    }
  })

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={positions.length / 3}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial size={0.04} color="#7eb8da" transparent opacity={0.6} sizeAttenuation />
    </points>
  )
}

function GlowingOrb() {
  return (
    <Float speed={1.5} rotationIntensity={0.4} floatIntensity={1.2}>
      <Sphere args={[1.2, 64, 64]} position={[3, 1, -4]}>
        <MeshDistortMaterial
          color="#1a3a5c"
          emissive="#7eb8da"
          emissiveIntensity={0.15}
          distort={0.35}
          speed={2}
          roughness={0.2}
          metalness={0.8}
        />
      </Sphere>
    </Float>
  )
}

function SceneContent() {
  return (
    <>
      <color attach="background" args={['#030712']} />
      <fog attach="fog" args={['#030712', 8, 28]} />
      <ambientLight intensity={0.35} />
      <pointLight position={[5, 5, 5]} intensity={1.2} color="#7eb8da" />
      <pointLight position={[-5, -3, 2]} intensity={0.6} color="#c9a962" />
      <Stars radius={80} depth={50} count={3000} factor={3} saturation={0.2} fade speed={0.5} />
      <Particles />
      <GlowingOrb />
    </>
  )
}

export default function SceneBackground() {
  return (
    <div className="fixed inset-0 -z-10 h-full w-full">
      <Canvas
        camera={{ position: [0, 0, 8], fov: 55 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true }}
      >
        <SceneContent />
      </Canvas>
      <div className="pointer-events-none absolute inset-0 bg-luxury-gradient" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-navy-950/40 to-navy-950" />
    </div>
  )
}
