import { Suspense, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float, useTexture, RoundedBox, Environment } from '@react-three/drei'
import * as THREE from 'three'

function PhotoFrame({ imageUrl }: { imageUrl: string }) {
  const groupRef = useRef<THREE.Group>(null)
  const texture = useTexture(imageUrl)

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.35) * 0.12
      groupRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.25) * 0.05
    }
  })

  return (
    <group ref={groupRef}>
      <Float speed={2} rotationIntensity={0.15} floatIntensity={0.8}>
        <RoundedBox args={[2.4, 3.2, 0.12]} radius={0.08} smoothness={4} position={[0, 0, 0]}>
          <meshStandardMaterial color="#0f2744" metalness={0.9} roughness={0.15} />
        </RoundedBox>
        <mesh position={[0, 0, 0.07]}>
          <planeGeometry args={[2.1, 2.85]} />
          <meshBasicMaterial map={texture} toneMapped={false} />
        </mesh>
        <mesh position={[0, 0, -0.08]}>
          <planeGeometry args={[2.6, 3.4]} />
          <meshStandardMaterial
            color="#7eb8da"
            emissive="#7eb8da"
            emissiveIntensity={0.08}
            transparent
            opacity={0.15}
          />
        </mesh>
      </Float>
    </group>
  )
}

function FallbackCard() {
  const ref = useRef<THREE.Mesh>(null)
  useFrame((state) => {
    if (ref.current) ref.current.rotation.y = state.clock.elapsedTime * 0.3
  })
  return (
    <Float speed={1.8} floatIntensity={1}>
      <RoundedBox ref={ref} args={[2.2, 3, 0.15]} radius={0.1}>
        <meshStandardMaterial color="#1a3a5c" metalness={0.85} roughness={0.2} emissive="#234d73" emissiveIntensity={0.2} />
      </RoundedBox>
    </Float>
  )
}

export default function HeroPhotoCard({ imageUrl }: { imageUrl: string }) {
  return (
    <div className="relative h-[420px] w-full max-w-md md:h-[480px]">
      <div className="absolute -inset-4 rounded-3xl bg-accent-sky/10 blur-3xl" />
      <Canvas camera={{ position: [0, 0, 5.5], fov: 42 }} className="rounded-2xl">
        <ambientLight intensity={0.6} />
        <spotLight position={[4, 4, 4]} angle={0.4} penumbra={0.5} intensity={1.5} color="#a8d4f0" />
        <spotLight position={[-3, 2, 2]} intensity={0.8} color="#c9a962" />
        <Suspense fallback={<FallbackCard />}>
          <PhotoFrame imageUrl={imageUrl} />
          <Environment preset="night" />
        </Suspense>
      </Canvas>
    </div>
  )
}
