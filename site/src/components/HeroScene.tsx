import { Canvas, useFrame } from '@react-three/fiber'
import { useMemo, useRef } from 'react'
import { ExtrudeGeometry, Path, Shape, type Group, type Mesh } from 'three'
import { GEARS, gearOutline } from '../lib/gear'

const COLORS = ['#a8874a', '#e6dcc6', '#b3261e'] as const

function gearGeometry(g: (typeof GEARS)[number]) {
  const shape = new Shape()
  gearOutline(g.teeth, g.outer, g.root).forEach(([x, y], i) => (i ? shape.lineTo(x, y) : shape.moveTo(x, y)))
  const hole = new Path()
  hole.absarc(0, 0, g.hole, 0, Math.PI * 2, true)
  shape.holes.push(hole)
  const geo = new ExtrudeGeometry(shape, { depth: 0.28, bevelEnabled: true, bevelSize: 0.03, bevelThickness: 0.04, bevelSegments: 1, curveSegments: 6 })
  geo.center()
  return geo
}

function Assembly() {
  const root = useRef<Group>(null!)
  const gears = useRef<(Mesh | null)[]>([])
  const eye = useRef<Mesh>(null!)
  const geos = useMemo(() => GEARS.map(gearGeometry), [])

  useFrame(({ pointer }, delta) => {
    const dt = Math.min(delta, 0.05) // no lurch after resuming from a paused frameloop
    gears.current.forEach((m, i) => {
      // big gear turns slowly; meshing gears turn opposite, scaled by tooth ratio
      if (m) m.rotation.z += dt * 0.25 * (i === 0 ? 1 : -GEARS[0].teeth / GEARS[i].teeth)
    })
    const k = 1 - Math.exp(-dt * 3) // frame-rate independent easing toward the pointer
    root.current.rotation.y += (pointer.x * 0.45 - root.current.rotation.y) * k
    root.current.rotation.x += (-pointer.y * 0.35 - root.current.rotation.x) * k
    eye.current.position.x += (pointer.x * 0.18 - eye.current.position.x) * k
    eye.current.position.y += (pointer.y * 0.18 - eye.current.position.y) * k
  })

  return (
    <group ref={root}>
      {/* shift so the whole train, not the main gear, sits on the rotation pivot */}
      <group position={[-0.79, 0.47, 0]}>
      {GEARS.map((g, i) => (
        <mesh key={i} ref={(m) => { gears.current[i] = m }} geometry={geos[i]} position={[g.x, g.y, i * 0.02]}>
          <meshStandardMaterial color={COLORS[i]} metalness={i === 1 ? 0.2 : 0.75} roughness={i === 1 ? 0.7 : 0.35} flatShading />
        </mesh>
      ))}
      {/* the cogitator lens sitting in the main gear's hub */}
      <mesh position={[0, 0, 0.12]}>
        <torusGeometry args={[0.44, 0.07, 6, 18]} />
        <meshStandardMaterial color="#e6dcc6" metalness={0.6} roughness={0.4} flatShading />
      </mesh>
      <mesh ref={eye} position={[0, 0, 0.2]}>
        <icosahedronGeometry args={[0.3, 1]} />
        <meshStandardMaterial color="#b3261e" emissive="#b3261e" emissiveIntensity={1.4} roughness={0.3} flatShading />
      </mesh>
      </group>
    </group>
  )
}

export default function HeroScene({ running, onReady }: { running: boolean; onReady: () => void }) {
  return (
    <Canvas
      frameloop={running ? 'always' : 'never'}
      dpr={[1, 1.5]}
      camera={{ position: [0, 0, 8.2], fov: 40 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'low-power' }}
      onCreated={onReady}
      aria-hidden="true"
    >
      <ambientLight intensity={0.5} />
      <directionalLight position={[4, 5, 6]} intensity={2.4} color="#e6dcc6" />
      <pointLight position={[-3, -2, 3]} intensity={18} color="#b3261e" />
      <Assembly />
    </Canvas>
  )
}
