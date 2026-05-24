import { useRef, useMemo, Suspense } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Points, PointMaterial } from '@react-three/drei'
function ParticleField({ mouse }) {
  const ref = useRef()
  const count = 2800

  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      const r = 4 + Math.random() * 6
      const theta = Math.random() * Math.PI * 2
      const phi = Math.acos(2 * Math.random() - 1)
      pos[i * 3] = r * Math.sin(phi) * Math.cos(theta)
      pos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta)
      pos[i * 3 + 2] = r * Math.cos(phi)
    }
    return pos
  }, [])

  useFrame((state) => {
    if (!ref.current) return
    const t = state.clock.elapsedTime
    ref.current.rotation.y = t * 0.04 + mouse.current.x * 0.3
    ref.current.rotation.x = mouse.current.y * 0.15
  })

  return (
    <Points ref={ref} positions={positions} stride={3} frustumCulled={false}>
      <PointMaterial
        transparent
        color="#3b82f6"
        size={0.025}
        sizeAttenuation
        depthWrite={false}
        opacity={0.75}
      />
    </Points>
  )
}

function GlowingSphere({ mouse }) {
  const meshRef = useRef()

  useFrame((state) => {
    if (!meshRef.current) return
    const t = state.clock.elapsedTime
    meshRef.current.rotation.x = t * 0.15 + mouse.current.y * 0.4
    meshRef.current.rotation.y = t * 0.2 + mouse.current.x * 0.4
    meshRef.current.position.x = mouse.current.x * 0.5
    meshRef.current.position.y = mouse.current.y * 0.3
  })

  return (
    <mesh ref={meshRef}>
      <icosahedronGeometry args={[1.2, 2]} />
      <meshStandardMaterial
        color="#6366f1"
        wireframe
        transparent
        opacity={0.35}
        emissive="#3b82f6"
        emissiveIntensity={0.4}
      />
    </mesh>
  )
}

function SceneContent({ mouse }) {
  return (
    <>
      <ambientLight intensity={0.3} />
      <pointLight position={[10, 10, 10]} intensity={1} color="#3b82f6" />
      <pointLight position={[-10, -5, -5]} intensity={0.5} color="#8b5cf6" />
      <ParticleField mouse={mouse} />
      <GlowingSphere mouse={mouse} />
    </>
  )
}

export default function HeroScene() {
  const mouse = useRef({ x: 0, y: 0 })

  const handlePointerMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect()
    mouse.current.x = ((e.clientX - rect.left) / rect.width - 0.5) * 2
    mouse.current.y = -((e.clientY - rect.top) / rect.height - 0.5) * 2
  }

  return (
    <div
      className="absolute inset-0 -z-0 opacity-80"
      onPointerMove={handlePointerMove}
      aria-hidden
    >
      <Canvas
        camera={{ position: [0, 0, 8], fov: 55 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true }}
        style={{ background: 'transparent' }}
      >
        <Suspense fallback={null}>
          <SceneContent mouse={mouse} />
        </Suspense>
      </Canvas>
    </div>
  )
}
