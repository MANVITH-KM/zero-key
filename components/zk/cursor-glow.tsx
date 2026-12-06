'use client'

import { motion, useMotionValue, useSpring } from 'motion/react'
import { useEffect, useState } from 'react'

export function CursorGlow() {
  const [enabled, setEnabled] = useState(false)
  const x = useMotionValue(-1000)
  const y = useMotionValue(-1000)
  const sx = useSpring(x, { stiffness: 120, damping: 22, mass: 0.6 })
  const sy = useSpring(y, { stiffness: 120, damping: 22, mass: 0.6 })

  useEffect(() => {
    const fine = window.matchMedia('(pointer: fine)').matches
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!fine || reduce) return
    setEnabled(true)
    const onMove = (e: PointerEvent) => {
      x.set(e.clientX)
      y.set(e.clientY)
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => window.removeEventListener('pointermove', onMove)
  }, [x, y])

  if (!enabled) return null

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[1] overflow-hidden">
      <motion.div
        className="absolute size-[36rem] -translate-x-1/2 -translate-y-1/2 rounded-full mix-blend-screen"
        style={{
          left: sx,
          top: sy,
          background: 'radial-gradient(closest-side, rgba(22,139,255,0.10), rgba(0,123,175,0.05) 45%, transparent)',
        }}
      />
      <motion.div
        className="absolute size-3 -translate-x-1/2 -translate-y-1/2 rounded-full border border-electric/60"
        style={{ left: x, top: y, boxShadow: '0 0 12px rgba(22,139,255,0.7)' }}
      />
    </div>
  )
}
