import { useRef, useState } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { OrbitControls, Sphere, MeshDistortMaterial } from '@react-three/drei'
import * as THREE from 'three'

function NeuralSphere({ mousePosition }) {
  const meshRef = useRef()
  const wireRef = useRef()
  const groupRef = useRef()

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime()
    if (meshRef.current) {
      meshRef.current.rotation.x = t * 0.1
      meshRef.current.rotation.y = t * 0.15
    }
    if (wireRef.current) {
      wireRef.current.rotation.x = -t * 0.08
      wireRef.current.rotation.y = t * 0.12
    }
    if (groupRef.current) {
      groupRef.current.rotation.y += (mousePosition.x * 0.5 - groupRef.current.rotation.y) * 0.05
      groupRef.current.rotation.x += (-mousePosition.y * 0.3 - groupRef.current.rotation.x) * 0.05
      groupRef.current.position.y = Math.sin(t * 0.5) * 0.15
    }
  })

  return (
    <group ref={groupRef}>
      {/* Outer glow sphere */}
      <Sphere args={[1.8, 64, 64]} ref={meshRef}>
        <MeshDistortMaterial
          color="#06B6D4"
          attach="material"
          distort={0.35}
          speed={1.5}
          roughness={0}
          metalness={0.8}
          emissive="#06B6D4"
          emissiveIntensity={0.15}
          transparent
          opacity={0.15}
        />
      </Sphere>

      {/* Icosahedron wireframe */}
      <mesh ref={wireRef}>
        <icosahedronGeometry args={[1.4, 3]} />
        <meshBasicMaterial color="#22D3EE" wireframe transparent opacity={0.5} />
      </mesh>

      {/* Core sphere */}
      <Sphere args={[0.9, 32, 32]}>
        <MeshDistortMaterial
          color="#7C3AED"
          distort={0.4}
          speed={2}
          roughness={0.1}
          metalness={1}
          emissive="#7C3AED"
          emissiveIntensity={0.4}
        />
      </Sphere>

      {/* Orbiting nodes */}
      {[0, 1, 2, 3, 4].map((i) => {
        const angle = (i / 5) * Math.PI * 2
        const r = 2.2
        return (
          <mesh key={i} position={[Math.cos(angle) * r, Math.sin(angle) * 0.5, Math.sin(angle) * r]}>
            <sphereGeometry args={[0.06, 8, 8]} />
            <meshBasicMaterial color={i % 2 === 0 ? '#22D3EE' : '#A78BFA'} />
          </mesh>
        )
      })}
    </group>
  )
}

export default function HeroCanvas({ mousePosition }) {
  return (
    <Canvas
      camera={{ position: [0, 0, 5], fov: 45 }}
      gl={{ antialias: true, alpha: true }}
      style={{ background: 'transparent' }}
    >
      <ambientLight intensity={0.3} />
      <pointLight position={[5, 5, 5]} color="#06B6D4" intensity={2} />
      <pointLight position={[-5, -3, -5]} color="#7C3AED" intensity={1.5} />
      <pointLight position={[0, 5, 0]} color="#22D3EE" intensity={1} />
      <NeuralSphere mousePosition={mousePosition} />
      <OrbitControls
        enableZoom={false}
        enablePan={false}
        autoRotate={false}
        dampingFactor={0.05}
        enableDamping
      />
    </Canvas>
  )
}
