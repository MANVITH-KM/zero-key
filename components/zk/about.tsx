'use client'

import { motion, useScroll, useTransform } from 'motion/react'
import { useRef } from 'react'
import { Emblem } from './emblem'
import { Reveal, SectionHeading, TechLabel } from './primitives'

const PRINCIPLES = [
  { k: 'Nothing to remember', v: 'There is no password to forget, reuse or leak. Your living signature is the only key.' },
  { k: 'Nothing to steal', v: 'Biometric templates never leave your device. Servers hold proofs, never secrets.' },
  { k: 'Nothing to fake', v: 'Liveness, geometry and voice must agree in real time before a single door opens.' },
  { k: 'Everything to control', v: 'Grant, revoke and audit every access from one command surface — instantly.' },
]

function GlassCube() {
  const faces = [
    'rotateY(0deg) translateZ(2.5rem)',
    'rotateY(90deg) translateZ(2.5rem)',
    'rotateY(180deg) translateZ(2.5rem)',
    'rotateY(-90deg) translateZ(2.5rem)',
    'rotateX(90deg) translateZ(2.5rem)',
    'rotateX(-90deg) translateZ(2.5rem)',
  ]
  return (
    <div className="[perspective:600px]" aria-hidden="true">
      <div className="relative size-20 [transform-style:preserve-3d] [animation:zk-cube_18s_linear_infinite]">
        {faces.map((t, i) => (
          <span key={i} className="absolute inset-0 border border-electric/40 bg-electric/5" style={{ transform: t }} />
        ))}
      </div>
      <style>{'@keyframes zk-cube{from{transform:rotateX(-20deg) rotateY(0)}to{transform:rotateX(-20deg) rotateY(360deg)}}'}</style>
    </div>
  )
}

export function About() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y1 = useTransform(scrollYProgress, [0, 1], [120, -160])
  const y2 = useTransform(scrollYProgress, [0, 1], [-60, 120])
  const rot = useTransform(scrollYProgress, [0, 1], [-30, 60])

  return (
    <section id="about" ref={ref} aria-labelledby="about-title" className="relative scroll-mt-20 py-24 md:py-36">
      {/* floating artifacts */}
      <motion.div style={{ y: y1 }} className="pointer-events-none absolute right-[6%] top-24 hidden md:block" aria-hidden="true">
        <GlassCube />
      </motion.div>
      <motion.div style={{ y: y2, rotate: rot }} className="pointer-events-none absolute bottom-24 left-[46%] hidden lg:block" aria-hidden="true">
        <div className="size-28 rounded-full border-[6px] border-silver/20 shadow-[inset_0_2px_0_rgba(245,243,239,0.3),0_0_40px_-10px_rgba(22,139,255,0.6)]" />
      </motion.div>

      <div className="zk-container grid grid-cols-1 gap-16 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="flex flex-col gap-10 lg:sticky lg:top-32">
            <div id="about-title">
              <SectionHeading index="06" kicker="About" title="Built for a world after passwords." />
            </div>
            <Reveal delay={0.1}>
              <div className="zk-panel relative flex items-center gap-5 overflow-hidden rounded-2xl p-5">
                <div className="relative flex size-16 shrink-0 items-center justify-center rounded-xl bg-[linear-gradient(135deg,#F5F3EF,#77818F)] shadow-[inset_0_1px_0_rgba(255,255,255,0.6)]">
                  <div className="grid size-10 grid-cols-3 gap-0.5 rounded-sm border border-jet/30 p-1" aria-hidden="true">
                    {Array.from({ length: 9 }).map((_, i) => (
                      <span key={i} className="rounded-[1px] bg-jet/40" />
                    ))}
                  </div>
                </div>
                <div className="flex flex-col gap-1">
                  <TechLabel>Identity chip · ZK-S1</TechLabel>
                  <p className="text-sm leading-relaxed text-silver">A hardware-sealed enclave that turns who you are into what opens everything.</p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>

        <ol className="flex flex-col lg:col-span-7">
          {PRINCIPLES.map((p, i) => (
            <li key={p.k} className="border-t border-silver/10 py-10 last:border-b md:py-14">
              <Reveal>
                <div className="grid grid-cols-[3rem_1fr] gap-4 md:grid-cols-[5rem_1fr]">
                  <span className="font-mono text-xs text-rose">{String(i + 1).padStart(2, '0')}</span>
                  <div className="flex flex-col gap-4">
                    <h3 className="font-display text-3xl font-semibold uppercase leading-none tracking-tight text-pearl md:text-5xl">{p.k}</h3>
                    <p className="max-w-lg text-pretty text-base leading-relaxed text-silver md:text-lg">{p.v}</p>
                  </div>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>

      <Reveal className="zk-container mt-24 md:mt-32">
        <div className="flex flex-col items-center gap-6 text-center">
          <Emblem glow className="size-14" />
          <p className="max-w-3xl text-balance font-display text-3xl font-semibold leading-tight text-chrome md:text-5xl">
            Your identity. Your access. <span className="text-energy">Your control.</span>
          </p>
        </div>
      </Reveal>
    </section>
  )
}
