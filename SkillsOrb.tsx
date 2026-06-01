import { useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float, Torus, Sphere } from '@react-three/drei'
import * as THREE from 'three'

function SkillRings() {
  const group = useRef<THREE.Group>(null)

  useFrame((state) => {
    if (group.current) {
      group.current.rotation.x = state.clock.elapsedTime * 0.15
      group.current.rotation.z = state.clock.elapsedTime * 0.1
    }
  })

  const colors = ['#7eb8da', '#c9a962', '#a8d4f0', '#234d73']

  return (
    <group ref={group}>
      {colors.map((color, i) => (
        <Torus
          key={color}
          args={[1.2 + i * 0.35, 0.03, 16, 64]}
          rotation={[Math.PI / 2 + i * 0.2, i * 0.5, 0]}
        >
          <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.4} metalness={0.9} roughness={0.1} />
        </Torus>
      ))}
      <Sphere args={[0.35, 32, 32]}>
        <meshStandardMaterial color="#7eb8da" emissive="#7eb8da" emissiveIntensity={0.5} metalness={1} roughness={0} />
      </Sphere>
    </group>
  )
}

export default function SkillsOrb() {
  return (
    <div className="mx-auto h-64 w-64 md:h-80 md:w-80">
      <Canvas camera={{ position: [0, 0, 5], fov: 50 }}>
        <ambientLight intensity={0.4} />
        <pointLight position={[3, 3, 3]} intensity={1.2} color="#7eb8da" />
        <Float speed={1.2} rotationIntensity={0.5} floatIntensity={0.6}>
          <SkillRings />
        </Float>
      </Canvas>
    </div>
  )
}
