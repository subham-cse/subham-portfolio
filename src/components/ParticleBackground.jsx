import { useRef, useMemo, useEffect, useState } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'

function Particles({ scrollY }) {
  const mesh = useRef()
  const count = 1800

  const [positions, colors] = useMemo(() => {
    const positions = new Float32Array(count * 3)
    const colors = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 40
      positions[i * 3 + 1] = (Math.random() - 0.5) * 40
      positions[i * 3 + 2] = (Math.random() - 0.5) * 20
      // Alternate cyan and violet
      if (Math.random() > 0.5) {
        colors[i * 3] = 0.024; colors[i * 3 + 1] = 0.714; colors[i * 3 + 2] = 0.831 // cyan
      } else {
        colors[i * 3] = 0.486; colors[i * 3 + 1] = 0.231; colors[i * 3 + 2] = 0.929 // violet
      }
    }
    return [positions, colors]
  }, [])

  useFrame(({ clock }) => {
    if (mesh.current) {
      const t = clock.getElapsedTime()
      mesh.current.rotation.y = t * 0.02
      mesh.current.position.y = -scrollY * 0.003
    }
  })

  return (
    <points ref={mesh}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          array={positions}
          count={count}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-color"
          array={colors}
          count={count}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial size={0.06} vertexColors sizeAttenuation alphaTest={0.5} transparent opacity={0.7} />
    </points>
  )
}

export default function ParticleBackground() {
  const [scrollY, setScrollY] = useState(0)

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <div className="particle-canvas">
      <Canvas
        camera={{ position: [0, 0, 10], fov: 75 }}
        gl={{ antialias: false, alpha: true }}
        style={{ background: 'transparent' }}
      >
        <Particles scrollY={scrollY} />
      </Canvas>
    </div>
  )
}
