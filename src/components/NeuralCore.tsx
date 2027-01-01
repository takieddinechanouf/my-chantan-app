import { useEffect, useMemo, useRef, useState } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { MeshDistortMaterial } from '@react-three/drei'
import { useReducedMotion } from 'framer-motion'
import * as THREE from 'three'

// Small seeded random so the network looks identical on every load.
function mulberry(seed: number) {
  let a = seed
  return () => {
    a |= 0; a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

/** Neural network shell: glowing nodes on a sphere joined by thin lines. */
function Network({ calm }: { calm: boolean }) {
  const ref = useRef<THREE.Group>(null)
  const { nodes, lines } = useMemo(() => {
    const rnd = mulberry(11)
    const N = 90
    const pts: THREE.Vector3[] = []
    for (let i = 0; i < N; i++) {
      const y = 1 - (i / (N - 1)) * 2
      const r = Math.sqrt(1 - y * y)
      const th = Math.PI * (3 - Math.sqrt(5)) * i
      const k = 2.35 + (rnd() - 0.5) * 0.35
      pts.push(new THREE.Vector3(Math.cos(th) * r * k, y * k, Math.sin(th) * r * k))
    }
    const nodeArr = new Float32Array(N * 3)
    pts.forEach((p, i) => p.toArray(nodeArr, i * 3))
    const seg: number[] = []
    for (let i = 0; i < N; i++) for (let j = i + 1; j < N; j++) {
      if (pts[i].distanceTo(pts[j]) < 1.15) seg.push(...pts[i].toArray(), ...pts[j].toArray())
    }
    return { nodes: nodeArr, lines: new Float32Array(seg) }
  }, [])
  useFrame((_, d) => { if (ref.current && !calm) { ref.current.rotation.y -= d * 0.12; ref.current.rotation.x += d * 0.03 } })
  return (
    <group ref={ref}>
      <points>
        <bufferGeometry><bufferAttribute attach="attributes-position" count={nodes.length / 3} array={nodes} itemSize={3} /></bufferGeometry>
        <pointsMaterial color="#e9d5ff" size={0.075} sizeAttenuation transparent opacity={0.95} depthWrite={false} />
      </points>
      <lineSegments>
        <bufferGeometry><bufferAttribute attach="attributes-position" count={lines.length / 3} array={lines} itemSize={3} /></bufferGeometry>
        <lineBasicMaterial color="#a78bfa" transparent opacity={0.28} depthWrite={false} />
      </lineSegments>
    </group>
  )
}

/** A thin ring with one glowing satellite travelling around it. */
function Orbit({ radius, tilt, speed, color }: { radius: number; tilt: [number, number]; speed: number; color: string }) {
  const g = useRef<THREE.Group>(null)
  useFrame((_, d) => { if (g.current) g.current.rotation.z += d * speed })
  return (
    <group rotation={[tilt[0], tilt[1], 0]}>
      <group ref={g}>
        <mesh><torusGeometry args={[radius, 0.007, 8, 220]} /><meshBasicMaterial color={color} transparent opacity={0.55} /></mesh>
        <mesh position={[radius, 0, 0]}><sphereGeometry args={[0.11, 24, 24]} /><meshBasicMaterial color={color} /></mesh>
        <mesh position={[radius, 0, 0]}><sphereGeometry args={[0.24, 24, 24]} /><meshBasicMaterial color={color} transparent opacity={0.18} /></mesh>
      </group>
    </group>
  )
}

function Dust({ calm }: { calm: boolean }) {
  const ref = useRef<THREE.Points>(null)
  const arr = useMemo(() => {
    const rnd = mulberry(5); const a = new Float32Array(420 * 3)
    for (let i = 0; i < 420; i++) {
      const r = 4 + rnd() * 5, th = rnd() * Math.PI * 2, ph = Math.acos(2 * rnd() - 1)
      a[i * 3] = r * Math.sin(ph) * Math.cos(th); a[i * 3 + 1] = r * Math.sin(ph) * Math.sin(th); a[i * 3 + 2] = r * Math.cos(ph)
    }
    return a
  }, [])
  useFrame((_, d) => { if (ref.current && !calm) ref.current.rotation.y += d * 0.02 })
  return (
    <points ref={ref}>
      <bufferGeometry><bufferAttribute attach="attributes-position" count={420} array={arr} itemSize={3} /></bufferGeometry>
      <pointsMaterial color="#c4b5fd" size={0.035} sizeAttenuation transparent opacity={0.7} depthWrite={false} />
    </points>
  )
}

function Scene({ calm }: { calm: boolean }) {
  const root = useRef<THREE.Group>(null)
  const core = useRef<THREE.Mesh>(null)
  useFrame((state, d) => {
    if (root.current) {
      const p = state.pointer
      root.current.rotation.y = THREE.MathUtils.damp(root.current.rotation.y, calm ? 0 : p.x * 0.55, 3, d)
      root.current.rotation.x = THREE.MathUtils.damp(root.current.rotation.x, calm ? 0 : -p.y * 0.35, 3, d)
    }
    if (core.current && !calm) { core.current.rotation.y += d * 0.25; core.current.rotation.z += d * 0.08 }
  })
  return (
    <>
      <ambientLight intensity={0.5} />
      <hemisphereLight args={['#c4b5fd', '#1e1b4b', 1.1]} />
      <pointLight position={[5, 4, 5]} intensity={90} color="#c4b5fd" />
      <pointLight position={[-6, -3, 3]} intensity={70} color="#22d3ee" />
      <pointLight position={[0, 4, -5]} intensity={60} color="#f472b6" />
      <group ref={root}>
        <mesh ref={core}>
          <icosahedronGeometry args={[1.3, 12]} />
          <MeshDistortMaterial color="#8b6cff" emissive="#5b34e6" emissiveIntensity={0.55} distort={calm ? 0.1 : 0.26} speed={calm ? 0 : 1.6} roughness={0.28} metalness={0.45} />
        </mesh>
        <mesh scale={1.04}><icosahedronGeometry args={[1.85, 3]} /><meshBasicMaterial color="#a78bfa" wireframe transparent opacity={0.22} /></mesh>
        <Network calm={calm} />
        <Orbit radius={3.0} tilt={[1.2, 0.2]} speed={0.5} color="#22d3ee" />
        <Orbit radius={3.35} tilt={[0.5, 0.9]} speed={-0.35} color="#f472b6" />
        <Orbit radius={2.7} tilt={[1.9, -0.5]} speed={0.7} color="#c4b5fd" />
      </group>
      <Dust calm={calm} />
    </>
  )
}

/** Real WebGL neural core. Pauses itself when scrolled off-screen. */
export default function NeuralCore() {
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
        dpr={[1, 1.6]}
        camera={{ position: [0, 0, 10.5], fov: 42 }}
        gl={{ alpha: true, antialias: true, powerPreference: 'high-performance' }}
      >
        <Scene calm={reduced} />
      </Canvas>
    </div>
  )
}
