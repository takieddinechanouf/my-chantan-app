import { type ReactNode } from 'react'
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion'

/** Gentle 3D mouse-tilt wrapper (perspective). */
export default function Tilt3D({ children, className = '', amount = 7 }: { children: ReactNode; className?: string; amount?: number }) {
  const reduced = useReducedMotion()
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const sx = useSpring(mx, { stiffness: 120, damping: 16 })
  const sy = useSpring(my, { stiffness: 120, damping: 16 })
  const rotateY = useTransform(sx, [-0.5, 0.5], [-amount, amount])
  const rotateX = useTransform(sy, [-0.5, 0.5], [amount, -amount])
  return (
    <div
      className={className}
      style={{ perspective: 900 }}
      onMouseMove={(e) => {
        if (reduced) return
        const r = e.currentTarget.getBoundingClientRect()
        mx.set((e.clientX - r.left) / r.width - 0.5)
        my.set((e.clientY - r.top) / r.height - 0.5)
      }}
      onMouseLeave={() => { mx.set(0); my.set(0) }}
    >
      <motion.div style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }} className="h-full">
        {children}
      </motion.div>
    </div>
  )
}
