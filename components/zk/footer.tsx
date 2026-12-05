'use client'

import { motion, useReducedMotion } from 'motion/react'
import { Emblem } from './emblem'
import { LiveClock, StatusDot, TechLabel } from './primitives'

const PARTICIPANTS = [
  { no: '01', name: 'MANVITH K M', role: 'Participant 1' },
  { no: '02', name: 'BHAVANA K K', role: 'Participant 2' },
]

const LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'biometrics', label: 'Biometrics' },
  { id: 'command', label: 'Command Center' },
  { id: 'vault', label: 'Security Vault' },
  { id: 'activity', label: 'Activity' },
  { id: 'about', label: 'About' },
]

export function Footer() {
  const reduce = useReducedMotion()
  const ease = [0.16, 1, 0.3, 1] as const

  return (
    <footer className="relative overflow-hidden border-t border-silver/10 bg-jet pt-20 md:pt-28" aria-labelledby="credits-title">
      <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-0 h-[36rem] w-[70rem] max-w-[160vw] -translate-x-1/2 -translate-y-1/3 rounded-full bg-[radial-gradient(closest-side,rgba(0,123,175,0.28),rgba(22,139,255,0.06)_60%,transparent)]" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        {Array.from({ length: 14 }).map((_, i) => (
          <span
            key={i}
            className="zk-float absolute size-1 rounded-full"
            style={{
              left: `${(i * 37) % 100}%`,
              top: `${(i * 53) % 90}%`,
              background: i % 5 === 0 ? '#FF2E88' : 'rgba(180,192,208,0.5)',
              ['--zk-speed' as string]: `${6 + (i % 5) * 2}s`,
              animationDelay: `${i * 0.3}s`,
            }}
          />
        ))}
      </div>

      <div className="zk-container relative flex flex-col gap-16 md:gap-20">
        {/* creator signature */}
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 1, ease }}
          className="flex flex-col items-center gap-8 text-center"
        >
          <div className="relative flex size-24 items-center justify-center md:size-28">
            <span className="absolute inset-0 rounded-full border border-electric/30 zk-spin" style={{ ['--zk-speed' as string]: '20s' }} aria-hidden="true">
              <span className="absolute left-1/2 top-0 size-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-rose shadow-[0_0_10px_rgba(255,46,136,0.9)]" />
            </span>
            <span className="absolute inset-3 rounded-full border border-dashed border-silver/15 zk-spin-rev" style={{ ['--zk-speed' as string]: '30s' }} aria-hidden="true" />
            <Emblem glow className="size-12 md:size-14" />
          </div>

          <div className="flex items-center gap-4" aria-hidden="true">
            <span className="h-px w-10 bg-[linear-gradient(90deg,transparent,rgba(22,139,255,0.8))] md:w-20" />
            <TechLabel tone="blue">Creator signature</TechLabel>
            <span className="h-px w-10 bg-[linear-gradient(90deg,rgba(22,139,255,0.8),transparent)] md:w-20" />
          </div>

          <p className="font-mono text-[11px] uppercase tracking-[0.36em] text-silver">DESIGNED AND CREATED BY</p>

          <h2
            id="credits-title"
            className="font-display text-[clamp(4rem,16vw,11rem)] font-semibold uppercase leading-[0.85] tracking-[-0.04em] text-chrome"
          >
            NF <span className="text-energy">ONE</span>
          </h2>
        </motion.div>

        {/* participants */}
        <ul className="relative grid grid-cols-1 border-y border-silver/10 md:grid-cols-2">
          {PARTICIPANTS.map((p, i) => (
            <motion.li
              key={p.no}
              initial={reduce ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.9, delay: 0.15 + i * 0.12, ease }}
              className="group relative flex flex-col items-center gap-3 px-4 py-10 text-center transition-colors duration-500 hover:bg-electric/[0.04] md:items-start md:px-10 md:py-12 md:text-left md:[&:nth-child(2)]:border-l md:[&:nth-child(2)]:border-silver/10 max-md:[&:nth-child(2)]:border-t max-md:[&:nth-child(2)]:border-silver/10"
            >
              <span aria-hidden="true" className="absolute inset-x-0 top-0 h-px origin-left scale-x-0 bg-[linear-gradient(90deg,#007BAF,#168BFF,#FF2E88)] transition-transform duration-700 group-hover:scale-x-100" />
              <span className="font-mono text-[10px] uppercase tracking-[0.28em] text-slate">{p.role}</span>
              <p className="flex flex-wrap items-baseline justify-center gap-x-4 gap-y-1 md:justify-start">
                <span className="font-display text-2xl font-semibold text-rose tabular-nums md:text-3xl">{p.no}</span>
                <span className="font-display text-xl text-slate md:text-2xl" aria-hidden="true">—</span>
                <span className="font-sans text-2xl font-semibold tracking-[0.06em] text-pearl transition-[letter-spacing] duration-500 group-hover:tracking-[0.1em] md:text-4xl">
                  {p.name}
                </span>
              </p>
            </motion.li>
          ))}
        </ul>

        {/* bottom bar */}
        <div className="flex flex-col items-center gap-8 pb-28 md:pb-12 lg:flex-row lg:justify-between">
          <nav aria-label="Footer">
            <ul className="flex flex-wrap justify-center gap-x-6 gap-y-3">
              {LINKS.map((l) => (
                <li key={l.id}>
                  <a href={`#${l.id}`} className="font-mono text-[10px] uppercase tracking-[0.22em] text-slate transition-colors hover:text-pearl">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <p className="text-center font-mono text-[10px] uppercase tracking-[0.24em] text-silver">© 2026 ZERO KEY. ALL RIGHTS RESERVED.</p>
          <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-slate">
            <StatusDot />
            <LiveClock />
          </div>
        </div>
      </div>
    </footer>
  )
}
