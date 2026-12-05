'use client'

import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useState } from 'react'
import { Emblem } from './emblem'

const BOOT_LINES = [
  'MOUNTING IDENTITY KERNEL',
  'CALIBRATING BIOMETRIC LATTICE',
  'SYNCING ORBITAL KEYCHAIN',
  'ZERO KEY ONLINE',
]

export function PortalIntro() {
  const [progress, setProgress] = useState(0)
  const [done, setDone] = useState(false)

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce) {
      setDone(true)
      return
    }
    document.documentElement.style.overflow = 'hidden'
    const start = performance.now()
    const duration = 2100
    let raf = 0
    const step = (t: number) => {
      const k = Math.min(1, (t - start) / duration)
      setProgress(Math.round((1 - Math.pow(1 - k, 3)) * 100))
      if (k < 1) raf = requestAnimationFrame(step)
      else setTimeout(() => setDone(true), 250)
    }
    raf = requestAnimationFrame(step)
    return () => {
      cancelAnimationFrame(raf)
      document.documentElement.style.overflow = ''
    }
  }, [])

  useEffect(() => {
    if (done) document.documentElement.style.overflow = ''
  }, [done])

  const line = BOOT_LINES[Math.min(BOOT_LINES.length - 1, Math.floor((progress / 100) * BOOT_LINES.length))]

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          key="portal"
          role="status"
          aria-live="polite"
          aria-label="Loading ZERO KEY"
          className="fixed inset-0 z-[100] flex items-center justify-center bg-jet"
          exit={{ clipPath: 'circle(0% at 50% 50%)', opacity: 0.6 }}
          initial={{ clipPath: 'circle(150% at 50% 50%)' }}
          transition={{ duration: 0.9, ease: [0.7, 0, 0.2, 1] }}
        >
          <div className="absolute inset-0 zk-grid-bg opacity-40 [mask-image:radial-gradient(circle_at_center,black,transparent_70%)]" />
          <button
            type="button"
            onClick={() => setDone(true)}
            className="absolute right-5 top-5 font-mono text-[10px] uppercase tracking-[0.24em] text-slate transition-colors hover:text-pearl md:right-10 md:top-8"
          >
            Skip intro
          </button>
          <div className="relative flex flex-col items-center gap-10">
            <div className="relative flex size-48 items-center justify-center md:size-64">
              <svg viewBox="0 0 200 200" className="absolute inset-0 -rotate-90" aria-hidden="true">
                <circle cx="100" cy="100" r="92" stroke="rgba(180,192,208,0.12)" strokeWidth="1" fill="none" />
                <circle
                  cx="100"
                  cy="100"
                  r="92"
                  stroke="url(#portal-g)"
                  strokeWidth="2"
                  fill="none"
                  strokeLinecap="round"
                  strokeDasharray={2 * Math.PI * 92}
                  strokeDashoffset={2 * Math.PI * 92 * (1 - progress / 100)}
                />
                <defs>
                  <linearGradient id="portal-g" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0" stopColor="#007BAF" />
                    <stop offset="0.7" stopColor="#168BFF" />
                    <stop offset="1" stopColor="#FF2E88" />
                  </linearGradient>
                </defs>
              </svg>
              <div className="absolute inset-6 rounded-full border border-dashed border-electric/25 zk-spin" style={{ ['--zk-speed' as string]: '12s' }} />
              <motion.div initial={{ scale: 0.6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 0.8 }}>
                <Emblem glow className="size-20 md:size-24" />
              </motion.div>
            </div>
            <div className="flex flex-col items-center gap-3">
              <span className="font-display text-5xl font-semibold tabular-nums text-pearl md:text-6xl">
                {String(progress).padStart(3, '0')}
              </span>
              <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-electric">{line}</span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
