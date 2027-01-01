import { useEffect, useMemo, useRef, useState } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Line, MeshDistortMaterial } from '@react-three/drei'
import { useReducedMotion } from 'framer-motion'
import * as THREE from 'three'

export type PageVariant = 'services' | 'energy' | 'finance' | 'detail'

const PAL: Record<PageVariant, [string, string, string]> = {
  services: ['#a78bfa', '#22d3ee', '#f472b6'],
  energy: ['#34d399', '#fbbf24', '#22d3ee'],
  finance: ['#22d3ee', '#a78bfa', '#34d399'],
  detail: ['#a78bfa', '#f472b6', '#22d3ee'],
}

function rnd(seed: number) {
  let a = seed
  return () => {
    a |= 0; a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

function Orbit({ radius, tilt, speed, color }: { radius: number; tilt: [number, number]; speed: number; color: string }) {
  const g = useRef<THREE.Group>(null)
  useFrame((_, d) => { if (g.current) g.current.rotation.z += d * speed })
  return (
    <group rotation={[tilt[0], tilt[1], 0]}>
      <group ref={g}>
        <mesh><torusGeometry args={[radius, 0.007, 8, 200]} /><meshBasicMaterial color={color} transparent opacity={0.5} /></mesh>
        <mesh position={[radius, 0, 0]}><sphereGeometry args={[0.1, 20, 20]} /><meshBasicMaterial color={color} /></mesh>
        <mesh position={[radius, 0, 0]}><sphereGeometry args={[0.22, 20, 20]} /><meshBasicMaterial color={color} transparent opacity={0.18} /></mesh>
      </group>
    </group>
  )
}

function Dust({ calm, color }: { calm: boolean; color: string }) {
  const ref = useRef<THREE.Points>(null)
  const arr = useMemo(() => {
    const r = rnd(5); const a = new Float32Array(300 * 3)
    for (let i = 0; i < 300; i++) {
      const rad = 4 + r() * 4, th = r() * Math.PI * 2, ph = Math.acos(2 * r() - 1)
      a[i * 3] = rad * Math.sin(ph) * Math.cos(th); a[i * 3 + 1] = rad * Math.sin(ph) * Math.sin(th); a[i * 3 + 2] = rad * Math.cos(ph)
    }
    return a
  }, [])
  useFrame((_, d) => { if (ref.current && !calm) ref.current.rotation.y += d * 0.03 })
  return (
    <points ref={ref}>
      <bufferGeometry><bufferAttribute attach="attributes-position" count={300} array={arr} itemSize={3} /></bufferGeometry>
      <pointsMaterial color={color} size={0.035} sizeAttenuation transparent opacity={0.7} depthWrite={false} />
    </points>
  )
}

/** Ten gems orbiting a core: one per service. */
function ServicesCore({ calm, pal }: { calm: boolean; pal: string[] }) {
  const g = useRef<THREE.Group>(null)
  const core = useRef<THREE.Mesh>(null)
  const items = useMemo(() => Array.from({ length: 10 }, (_, i) => {
    const a = (i / 10) * Math.PI * 2
    return { a, r: 2.5 + (i % 3) * 0.4, y: Math.sin(i * 1.7) * 1.4, s: 0.2 + (i % 4) * 0.06 }
  }), [])
  useFrame((_, d) => {
    if (calm) return
    if (g.current) g.current.rotation.y += d * 0.3
    if (core.current) { core.current.rotation.y += d * 0.3; core.current.rotation.x += d * 0.12 }
  })
  return (
    <>
      <mesh ref={core}>
        <icosahedronGeometry args={[1.15, 10]} />
        <MeshDistortMaterial color="#8b6cff" emissive="#5b34e6" emissiveIntensity={0.5} distort={calm ? 0.1 : 0.28} speed={calm ? 0 : 1.6} roughness={0.28} metalness={0.45} />
      </mesh>
      <mesh><icosahedronGeometry args={[1.65, 2]} /><meshBasicMaterial color={pal[0]} wireframe transparent opacity={0.2} /></mesh>
      <group ref={g}>
        {items.map((it, i) => (
          <mesh key={i} position={[Math.cos(it.a) * it.r, it.y, Math.sin(it.a) * it.r]} rotation={[it.a, it.a * 2, 0]}>
            <octahedronGeometry args={[it.s, 0]} />
            <meshStandardMaterial color={pal[i % 3]} emissive={pal[i % 3]} emissiveIntensity={0.6} metalness={0.6} roughness={0.25} />
          </mesh>
        ))}
      </group>
      <Orbit radius={3.2} tilt={[1.2, 0.2]} speed={0.45} color={pal[1]} />
      <Orbit radius={3.5} tilt={[0.5, 0.9]} speed={-0.3} color={pal[2]} />
    </>
  )
}

/** Sun, wind turbine and a row of solar panels. */
function EnergyCore({ calm, pal }: { calm: boolean; pal: string[] }) {
  const rotor = useRef<THREE.Group>(null)
  const sun = useRef<THREE.Mesh>(null)
  useFrame((s, d) => {
    if (calm) return
    if (rotor.current) rotor.current.rotation.z -= d * 1.5
    if (sun.current) sun.current.scale.setScalar(1 + Math.sin(s.clock.elapsedTime * 1.3) * 0.04)
  })
  return (
    <>
      <mesh ref={sun} position={[1.9, 1.6, -1.6]}><sphereGeometry args={[0.85, 32, 32]} /><meshBasicMaterial color={pal[1]} /></mesh>
      <mesh position={[1.9, 1.6, -1.6]}><sphereGeometry args={[1.35, 32, 32]} /><meshBasicMaterial color={pal[1]} transparent opacity={0.16} /></mesh>
      <group position={[-0.6, -0.9, 0]}>
        <mesh position={[0, -0.2, 0]}><cylinderGeometry args={[0.07, 0.16, 3.2, 16]} /><meshStandardMaterial color="#e2e8f0" metalness={0.6} roughness={0.3} /></mesh>
        <group position={[0, 1.4, 0]}>
          <group ref={rotor}>
            {[0, 1, 2].map((i) => (
              <group key={i} rotation={[0, 0, (i * Math.PI * 2) / 3]}>
                <mesh position={[0, 1.05, 0]}><boxGeometry args={[0.16, 2.1, 0.04]} /><meshStandardMaterial color="#f8fafc" emissive={pal[0]} emissiveIntensity={0.25} metalness={0.4} roughness={0.3} /></mesh>
              </group>
            ))}
          </group>
          <mesh><sphereGeometry args={[0.22, 24, 24]} /><meshStandardMaterial color={pal[0]} emissive={pal[0]} emissiveIntensity={0.6} /></mesh>
        </group>
      </group>
      {[0, 1, 2, 3].map((i) => (
        <mesh key={i} position={[0.8 + i * 0.75, -2.15 + i * 0.05, 0.9]} rotation={[-0.9, -0.2, 0]}>
          <boxGeometry args={[0.65, 0.9, 0.04]} />
          <meshStandardMaterial color="#1e3a8a" emissive={pal[2]} emissiveIntensity={0.35} metalness={0.8} roughness={0.2} />
        </mesh>
      ))}
      <Orbit radius={3.3} tilt={[1.3, 0.3]} speed={0.4} color={pal[0]} />
      <Orbit radius={3.6} tilt={[0.4, -0.8]} speed={-0.28} color={pal[2]} />
    </>
  )
}

const HEIGHTS = [0.9, 1.4, 1.1, 1.9, 1.6, 2.5, 3.1]

/** Rising bars, a trend line and a floating coin. */
function FinanceCore({ calm, pal }: { calm: boolean; pal: string[] }) {
  const bars = useRef<(THREE.Mesh | null)[]>([])
  const coin = useRef<THREE.Mesh>(null)
  const trend = useMemo(() => HEIGHTS.map((h, i) => new THREE.Vector3(-1.8 + i * 0.6, h - 1.2 + 0.45, 0.4)), [])
  useFrame((s, d) => {
    const t = s.clock.elapsedTime
    bars.current.forEach((m, i) => {
      if (!m) return
      const k = calm ? 1 : 0.9 + Math.sin(t * 1.2 + i * 0.8) * 0.1
      m.scale.y = k; m.position.y = (HEIGHTS[i] * k) / 2 - 1.5
    })
    if (coin.current && !calm) { coin.current.rotation.y += d * 1.6 }
  })
  return (
    <>
      <group rotation={[0.2, -0.45, 0]}>
        {HEIGHTS.map((h, i) => (
          <mesh key={i} ref={(m) => { bars.current[i] = m }} position={[-1.8 + i * 0.6, h / 2 - 1.5, 0]}>
            <boxGeometry args={[0.38, h, 0.38]} />
            <meshStandardMaterial color={i % 2 ? pal[1] : pal[0]} emissive={i % 2 ? pal[1] : pal[0]} emissiveIntensity={0.45} metalness={0.5} roughness={0.25} />
          </mesh>
        ))}
        <Line points={trend} color={pal[2]} lineWidth={3} />
      </group>
      <mesh ref={coin} position={[1.7, 1.9, 0.6]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.6, 0.6, 0.12, 40]} />
        <meshStandardMaterial color="#fcd34d" emissive="#f59e0b" emissiveIntensity={0.4} metalness={0.9} roughness={0.2} />
      </mesh>
      <Orbit radius={3.3} tilt={[1.1, 0.3]} speed={0.4} color={pal[1]} />
      <Orbit radius={3.6} tilt={[0.6, -0.9]} speed={-0.3} color={pal[2]} />
    </>
  )
}

function DetailCore({ calm, pal }: { calm: boolean; pal: string[] }) {
  const knot = useRef<THREE.Mesh>(null)
  useFrame((_, d) => { if (knot.current && !calm) { knot.current.rotation.y += d * 0.35; knot.current.rotation.x += d * 0.15 } })
  return (
    <>
      <mesh ref={knot}>
        <torusKnotGeometry args={[1.05, 0.34, 220, 28]} />
        <MeshDistortMaterial color="#8b6cff" emissive="#5b34e6" emissiveIntensity={0.5} distort={calm ? 0.05 : 0.18} speed={calm ? 0 : 1.4} roughness={0.25} metalness={0.55} />
      </mesh>
      <mesh><icosahedronGeometry args={[2, 2]} /><meshBasicMaterial color={pal[0]} wireframe transparent opacity={0.16} /></mesh>
      <Orbit radius={2.9} tilt={[1.2, 0.2]} speed={0.5} color={pal[2]} />
      <Orbit radius={3.3} tilt={[0.5, 0.9]} speed={-0.35} color={pal[1]} />
      <Orbit radius={2.6} tilt={[1.9, -0.5]} speed={0.7} color={pal[0]} />
    </>
  )
}

function Scene({ variant, calm }: { variant: PageVariant; calm: boolean }) {
  const root = useRef<THREE.Group>(null)
  const pal = PAL[variant]
  useFrame((state, d) => {
    if (!root.current) return
    const p = state.pointer
    root.current.rotation.y = THREE.MathUtils.damp(root.current.rotation.y, calm ? 0 : p.x * 0.5, 3, d)
    root.current.rotation.x = THREE.MathUtils.damp(root.current.rotation.x, calm ? 0 : -p.y * 0.3, 3, d)
  })
  return (
    <>
      <ambientLight intensity={0.55} />
      <hemisphereLight args={['#c4b5fd', '#1e1b4b', 1.1]} />
      <pointLight position={[5, 4, 5]} intensity={90} color={pal[0]} />
      <pointLight position={[-6, -3, 3]} intensity={70} color={pal[1]} />
      <pointLight position={[0, 4, -5]} intensity={60} color={pal[2]} />
      <group ref={root}>
        {variant === 'services' && <ServicesCore calm={calm} pal={pal} />}
        {variant === 'energy' && <EnergyCore calm={calm} pal={pal} />}
        {variant === 'finance' && <FinanceCore calm={calm} pal={pal} />}
        {variant === 'detail' && <DetailCore calm={calm} pal={pal} />}
      </group>
      <Dust calm={calm} color={pal[0]} />
    </>
  )
}

/** Page-specific WebGL scene. Pauses itself when scrolled off-screen. */
export default function PageCore({ variant }: { variant: PageVariant }) {
  const wrap = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(true)
  const reduced = !!useReducedMotion()
  useEffect(() => {
    const el = wrap.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.01 })
    io.observe(el)
    return () => io.disconnect()
  }, [])
  return (
    <div ref={wrap} className="h-full w-full">
      <Canvas
        frameloop={visible ? 'always' : 'never'}
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, 9.5], fov: 42 }}
        gl={{ alpha: true, antialias: true, powerPreference: 'high-performance' }}
      >
        <Scene variant={variant} calm={reduced} />
      </Canvas>
    </div>
  )
}
