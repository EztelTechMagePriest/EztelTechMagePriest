import { Canvas, useFrame } from '@react-three/fiber'
import { Float, MeshDistortMaterial, Sparkles } from '@react-three/drei'
import { useRef } from 'react'
import type { Mesh } from 'three'

function Blob({ still }: { still: boolean }) {
  const ref = useRef<Mesh>(null!)
  // tilt toward the pointer, eased so it feels heavy
  useFrame(({ pointer }, dt) => {
    if (still) return
    ref.current.rotation.y += (pointer.x * 0.6 - ref.current.rotation.y) * dt * 2
    ref.current.rotation.x += (-pointer.y * 0.4 - ref.current.rotation.x) * dt * 2
  })
  return (
    <Float speed={still ? 0 : 1.6} floatIntensity={1.2} rotationIntensity={0.4}>
      <mesh ref={ref} scale={1.7}>
        <icosahedronGeometry args={[1, 32]} />
        <MeshDistortMaterial
          color="#5eead4"
          emissive="#312e81"
          roughness={0.15}
          metalness={0.6}
          distort={0.38}
          speed={still ? 0 : 1.8}
        />
      </mesh>
      <mesh scale={2.35}>
        <icosahedronGeometry args={[1, 1]} />
        <meshBasicMaterial color="#818cf8" wireframe transparent opacity={0.18} />
      </mesh>
    </Float>
  )
}

export default function Scene({ still }: { still: boolean }) {
  return (
    <Canvas camera={{ position: [0, 0, 6], fov: 45 }} dpr={[1, 2]} aria-hidden>
      <ambientLight intensity={0.4} />
      <directionalLight position={[3, 4, 5]} intensity={2.2} color="#e0e7ff" />
      <pointLight position={[-4, -2, -3]} intensity={30} color="#5eead4" />
      <Blob still={still} />
      <Sparkles count={70} scale={9} size={2} speed={still ? 0 : 0.4} color="#a5b4fc" />
    </Canvas>
  )
}
