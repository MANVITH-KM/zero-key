'use client'

import { motion, useInView } from 'motion/react'
import { Laptop, Smartphone, Watch, Tablet } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { cn } from '@/lib/utils'
import { Brackets, LiveClock, Reveal, SectionHeading, StatusDot, TechLabel } from './primitives'

function useCount(target: number, run: boolean, ms = 1600) {
  const [v, setV] = useState(0)
  useEffect(() => {
    if (!run) return
    let raf = 0
    const s = performance.now()
    const step = (t: number) => {
      const k = Math.min(1, (t - s) / ms)
      setV(Math.round(target * (1 - Math.pow(1 - k, 3))))
      if (k < 1) raf = requestAnimationFrame(step)
    }
    raf = requestAnimationFrame(step)
    return () => cancelAnimationFrame(raf)
  }, [run, target, ms])
  return v
}

function Ring({ value, label, tone = 'blue', run }: { value: number; label: string; tone?: 'blue' | 'rose'; run: boolean }) {
  const r = 34
  const c = 2 * Math.PI * r
  const v = useCount(value, run)
  return (
    <div className="flex items-center gap-4">
      <div className="relative size-20 shrink-0">
        <svg viewBox="0 0 80 80" className="size-full -rotate-90" aria-hidden="true">
          <circle cx="40" cy="40" r={r} fill="none" stroke="rgba(180,192,208,0.1)" strokeWidth="4" />
          <circle cx="40" cy="40" r={r} fill="none" stroke={tone === 'blue' ? '#168BFF' : '#FF2E88'} strokeWidth="4" strokeLinecap="round" strokeDasharray={c} strokeDashoffset={c * (1 - v / 100)} />
        </svg>
        <span className="absolute inset-0 flex items-center justify-center font-display text-lg font-semibold text-pearl tabular-nums">{v}</span>
      </div>
      <span className="font-mono text-[10px] uppercase leading-relaxed tracking-[0.2em] text-slate">{label}</span>
    </div>
  )
}

const DEVICES = [
  { name: 'Obsidian Phone', icon: Smartphone, status: 'Trusted', loc: 'Bengaluru', active: true },
  { name: 'Carbon Laptop', icon: Laptop, status: 'Trusted', loc: 'Bengaluru', active: true },
  { name: 'Orbit Watch', icon: Watch, status: 'Trusted', loc: 'On wrist', active: true },
  { name: 'Studio Tablet', icon: Tablet, status: 'Dormant', loc: 'Mysuru', active: false },
]

const EVENTS = [
  { t: '00:00:04', msg: 'Session key rotated', tone: 'blue' },
  { t: '00:01:12', msg: 'Face match · Carbon Laptop', tone: 'blue' },
  { t: '00:06:40', msg: 'Blocked replay attempt · 185.22.x.x', tone: 'rose' },
  { t: '00:14:02', msg: 'Vault sealed by Orbit Watch', tone: 'blue' },
  { t: '00:22:51', msg: 'New device challenge passed', tone: 'blue' },
  { t: '00:31:09', msg: 'Phishing domain neutralised', tone: 'rose' },
]

export function CommandCenter() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-120px' })
  const score = useCount(97, inView, 2000)

  return (
    <section id="command" aria-labelledby="cmd-title" className="relative scroll-mt-20 py-24 md:py-36">
      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-px bg-[linear-gradient(90deg,transparent,rgba(22,139,255,0.5),transparent)]" />
      <div className="zk-container flex flex-col gap-14 md:gap-20">
        <div id="cmd-title" className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <SectionHeading
            className="lg:col-span-8"
            index="03"
            kicker="Command center"
            title="Your identity, in orbit."
            description="Every device, every session, every signal — composed into one live surface you can read in a glance."
          />
          <Reveal delay={0.2} className="flex items-end lg:col-span-4 lg:justify-end">
            <div className="flex flex-col gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-slate lg:items-end">
              <span className="flex items-center gap-2 text-electric">
                <StatusDot /> All systems nominal
              </span>
              <LiveClock />
            </div>
          </Reveal>
        </div>

        <div ref={ref} className="grid grid-cols-1 gap-4 md:grid-cols-6 lg:grid-cols-12 lg:gap-5">
          {/* Identity visualization — hero module */}
          <Reveal className="md:col-span-6 lg:col-span-7 lg:row-span-2">
            <div className="zk-panel relative h-full overflow-hidden rounded-3xl p-6 md:p-8">
              <div className="absolute inset-0 zk-grid-bg opacity-50 [mask-image:radial-gradient(circle_at_70%_50%,black,transparent_70%)]" aria-hidden="true" />
              <div className="relative flex h-full flex-col justify-between gap-10">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <TechLabel>Identity signature · ZK-0451</TechLabel>
                    <p className="mt-3 font-display text-2xl font-semibold text-pearl md:text-3xl">Manvith K M</p>
                    <p className="mt-1 text-sm text-slate">Primary holder · Since 2026</p>
                  </div>
                  <span className="rounded-full border border-electric/40 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-electric">Verified</span>
                </div>

                <div className="flex flex-col items-center gap-8 sm:flex-row sm:items-end sm:justify-between">
                  <div className="flex flex-col">
                    <TechLabel>Security score</TechLabel>
                    <p className="font-display text-[clamp(5rem,14vw,9rem)] font-semibold leading-none tracking-tighter text-chrome tabular-nums">
                      {score}
                      <span className="text-energy">.</span>
                    </p>
                    <p className="max-w-xs text-sm leading-relaxed text-silver">Top 0.3% of identities on the ZERO KEY network this week.</p>
                  </div>
                  <div className="relative size-44 shrink-0 md:size-52" aria-hidden="true">
                    <div className="absolute inset-0 rounded-full border border-silver/10" />
                    <div className="absolute inset-0 rounded-full zk-spin" style={{ ['--zk-speed' as string]: '6s', background: 'conic-gradient(from 0deg, transparent 0deg, rgba(22,139,255,0.35) 60deg, transparent 61deg)' }} />
                    <div className="absolute inset-[18%] rounded-full border border-silver/10" />
                    <div className="absolute inset-[36%] rounded-full border border-silver/10" />
                    <span className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-silver/10" />
                    <span className="absolute left-0 top-1/2 h-px w-full -translate-y-1/2 bg-silver/10" />
                    {[
                      [30, 34, 'blue'],
                      [66, 28, 'blue'],
                      [70, 70, 'rose'],
                      [40, 62, 'blue'],
                    ].map(([x, y, tone], i) => (
                      <span key={i} className={cn('absolute size-2 rounded-full zk-blink', tone === 'rose' ? 'bg-rose' : 'bg-electric')} style={{ left: `${x}%`, top: `${y}%`, animationDelay: `${i * 0.4}s` }} />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Metrics */}
          <Reveal delay={0.1} className="md:col-span-3 lg:col-span-5">
            <div className="zk-panel relative flex h-full flex-col gap-6 rounded-3xl p-6">
              <TechLabel>Authentication health</TechLabel>
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <Ring value={99} label="Biometric match rate" run={inView} />
                <Ring value={84} label="Device trust index" run={inView} />
                <Ring value={12} label="Threat pressure" tone="rose" run={inView} />
                <Ring value={100} label="Encrypted at rest" run={inView} />
              </div>
            </div>
          </Reveal>

          {/* System health */}
          <Reveal delay={0.15} className="md:col-span-3 lg:col-span-5">
            <div className="zk-panel relative flex h-full flex-col gap-5 rounded-3xl p-6">
              <div className="flex items-center justify-between">
                <TechLabel>System health</TechLabel>
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-electric">99.998%</span>
              </div>
              <div className="flex h-20 items-end gap-1" aria-hidden="true">
                {Array.from({ length: 36 }).map((_, i) => {
                  const h = 30 + ((i * 53) % 60)
                  return (
                    <motion.span
                      key={i}
                      className={cn('flex-1 rounded-sm', i === 22 ? 'bg-rose' : 'bg-electric/70')}
                      initial={{ height: 0 }}
                      animate={inView ? { height: `${h}%` } : {}}
                      transition={{ delay: i * 0.02, duration: 0.6 }}
                    />
                  )
                })}
              </div>
              <p className="text-sm text-slate">Latency 11ms · Uptime 412 days · 0 incidents</p>
            </div>
          </Reveal>

          {/* Devices */}
          <Reveal delay={0.1} className="md:col-span-6 lg:col-span-5">
            <div className="zk-panel relative h-full rounded-3xl p-6">
              <TechLabel>Device constellation</TechLabel>
              <ul className="mt-5 flex flex-col">
                {DEVICES.map((d) => {
                  const Icon = d.icon
                  return (
                    <li key={d.name} className="flex items-center justify-between gap-4 border-t border-silver/10 py-3.5">
                      <span className="flex items-center gap-3">
                        <span className={cn('flex size-9 items-center justify-center rounded-full border', d.active ? 'border-electric/40 text-electric' : 'border-silver/15 text-slate')}>
                          <Icon className="size-4" aria-hidden="true" />
                        </span>
                        <span className="flex flex-col">
                          <span className="text-sm text-pearl">{d.name}</span>
                          <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-slate">{d.loc}</span>
                        </span>
                      </span>
                      <span className={cn('flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em]', d.active ? 'text-electric' : 'text-slate')}>
                        {d.active && <StatusDot />}
                        {d.status}
                      </span>
                    </li>
                  )
                })}
              </ul>
            </div>
          </Reveal>

          {/* Event stream */}
          <Reveal delay={0.15} className="md:col-span-6 lg:col-span-7">
            <div className="zk-panel relative h-full overflow-hidden rounded-3xl p-6">
              <Brackets tone="silver" />
              <div className="flex items-center justify-between">
                <TechLabel>Security event stream</TechLabel>
                <TechLabel tone="rose">
                  <StatusDot tone="rose" /> Live
                </TechLabel>
              </div>
              <ol className="mt-5 flex flex-col gap-0 font-mono text-xs">
                {EVENTS.map((e, i) => (
                  <motion.li
                    key={e.msg}
                    initial={{ opacity: 0, x: -12 }}
                    animate={inView ? { opacity: 1, x: 0 } : {}}
                    transition={{ delay: 0.3 + i * 0.12 }}
                    className="grid grid-cols-[5.5rem_1fr] gap-4 border-t border-silver/10 py-3"
                  >
                    <span className="text-slate tabular-nums">T−{e.t}</span>
                    <span className={e.tone === 'rose' ? 'text-rose' : 'text-silver'}>{e.msg}</span>
                  </motion.li>
                ))}
              </ol>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
