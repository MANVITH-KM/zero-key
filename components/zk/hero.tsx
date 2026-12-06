'use client'

import { AnimatePresence, motion, useMotionValue, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { ArrowDownRight, Power } from 'lucide-react'
import { useRef, useState } from 'react'
import { CoreSculpture } from './core-sculpture'
import { FloatField } from './floating-objects'
import { ZkButton } from './magnetic'
import { StatusDot, TechLabel } from './primitives'

const LINES: { text: string; accent?: boolean }[] = [
  { text: 'Identity is' },
  { text: 'no longer a' },
  { text: 'password.' },
  { text: 'It is the key.', accent: true },
]

export function Hero() {
  const ref = useRef<HTMLElement>(null)
  const reduce = useReducedMotion()
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const [warping, setWarping] = useState(false)

  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const sculptY = useTransform(scrollYProgress, [0, 1], [0, 180])
  const sculptScale = useTransform(scrollYProgress, [0, 1], [1, 0.82])
  const textY = useTransform(scrollYProgress, [0, 1], [0, -80])
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0])

  function onMove(e: React.PointerEvent) {
    if (e.pointerType !== 'mouse') return
    mx.set((e.clientX / window.innerWidth) * 2 - 1)
    my.set((e.clientY / window.innerHeight) * 2 - 1)
  }

  function initialize() {
    if (reduce) {
      document.getElementById('biometrics')?.scrollIntoView()
      return
    }
    setWarping(true)
    setTimeout(() => {
      document.getElementById('biometrics')?.scrollIntoView({ behavior: 'instant' as ScrollBehavior })
    }, 700)
    setTimeout(() => setWarping(false), 1150)
  }

  return (
    <section
      id="home"
      ref={ref}
      onPointerMove={onMove}
      className="relative flex min-h-svh flex-col overflow-hidden pt-24 md:pt-28"
      aria-labelledby="hero-title"
    >
      {/* perspective grid floor */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-[45vh] [perspective:600px]">
        <div className="absolute inset-x-[-50%] bottom-0 h-[200%] origin-bottom zk-grid-bg [transform:rotateX(68deg)] [mask-image:linear-gradient(to_top,black,transparent_70%)]" />
      </div>

      <FloatField
        items={[
          { kind: 'sphere', left: '49%', top: '15%', size: 64, depth: 1.4, speed: 15 },
          { kind: 'cube', left: '52%', top: '66%', size: 44, depth: 1.8, speed: 16 },
          { kind: 'panel', left: '3%', top: '83%', size: 150, depth: 0.7, speed: 20, delay: -6 },
          { kind: 'shard', left: '46%', top: '44%', size: 8, depth: 2, delay: -1, showOnMobile: true },
          { kind: 'shard', left: '88%', top: '14%', size: 10, depth: 1.2, tone: 'rose', delay: -4, showOnMobile: true },
          { kind: 'shard', left: '8%', top: '20%', size: 7, depth: 1.6, delay: -7 },
        ]}
      />
      <div className="zk-container relative grid flex-1 grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-6">
        <motion.div style={{ y: textY, opacity: fade }} className="relative z-10 order-2 flex flex-col gap-8 pb-16 lg:order-1 lg:col-span-7 lg:pb-0">
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 2.5, duration: 0.8 }}
            className="flex flex-wrap items-center gap-x-6 gap-y-2"
          >
            <TechLabel tone="blue">
              <StatusDot /> System ready
            </TechLabel>
            <TechLabel>LAT 12.9716 N · LON 77.5946 E</TechLabel>
          </motion.div>

          <h1 id="hero-title" className="font-display text-[clamp(2.6rem,7.4vw,7.25rem)] font-semibold uppercase leading-[0.88] tracking-[-0.03em]">
            {LINES.map((l, i) => (
              <span key={l.text} className="block overflow-hidden pb-[0.06em]">
                <motion.span
                  className={l.accent ? 'block text-energy' : 'block text-chrome'}
                  initial={reduce ? false : { y: '105%' }}
                  animate={{ y: 0 }}
                  transition={{ delay: 2.35 + i * 0.1, duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
                >
                  {l.text}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.div
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 2.9, duration: 0.9 }}
            className="flex flex-col gap-8"
          >
            <p className="max-w-md border-l border-electric/50 pl-5 text-lg leading-relaxed text-silver md:text-xl">
              Your identity. Your access. <span className="text-pearl">Your control.</span>
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <ZkButton onClick={initialize}>
                <Power className="size-4" aria-hidden="true" />
                Initialize system
              </ZkButton>
              <ZkButton variant="ghost" href="#command">
                Explore Zero Key
                <ArrowDownRight className="size-4 transition-transform group-hover:rotate-[-45deg]" aria-hidden="true" />
              </ZkButton>
            </div>
          </motion.div>
        </motion.div>

        <motion.div
          style={{ y: sculptY, scale: sculptScale }}
          initial={reduce ? false : { opacity: 0, scale: 0.7, filter: 'blur(20px)' }}
          animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
          transition={{ delay: 2.1, duration: 1.6, ease: [0.16, 1, 0.3, 1] }}
          className="relative order-1 mx-auto w-full max-w-[22rem] sm:max-w-md lg:order-2 lg:col-span-5 lg:max-w-none xl:-mr-12"
        >
          <CoreSculpture mx={mx} my={my} />
        </motion.div>
      </div>

      {/* bottom ticker */}
      <div className="relative z-10 border-y border-silver/10 bg-jet/60 backdrop-blur-sm">
        <div className="flex overflow-hidden py-3" aria-hidden="true">
          <div className="zk-marquee flex shrink-0 gap-12 whitespace-nowrap pr-12 font-mono text-[10px] uppercase tracking-[0.3em] text-slate">
            {Array.from({ length: 2 }).map((_, k) => (
              <div key={k} className="flex gap-12">
                <span>Node ZK-0451 · Online</span>
                <span className="text-electric">Biometric lattice synced</span>
                <span>Session keys rotated 00:00:12 ago</span>
                <span className="text-rose">Zero passwords stored</span>
                <span>Quantum-resistant handshake · Active</span>
                <span>Devices trusted · 04</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <AnimatePresence>
        {warping && (
          <motion.div
            className="fixed inset-0 z-[90] flex items-center justify-center bg-jet"
            initial={{ clipPath: 'circle(0% at 50% 50%)' }}
            animate={{ clipPath: 'circle(150% at 50% 50%)' }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.7, ease: [0.7, 0, 0.2, 1] }}
            aria-hidden="true"
          >
            {[0, 1, 2, 3].map((i) => (
              <motion.span
                key={i}
                className="absolute rounded-full border border-electric/60"
                initial={{ width: 20, height: 20, opacity: 1 }}
                animate={{ width: 1600, height: 1600, opacity: 0 }}
                transition={{ duration: 1.1, delay: i * 0.12, ease: 'easeOut' }}
              />
            ))}
            <span className="font-mono text-xs uppercase tracking-[0.4em] text-electric">Initializing</span>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
