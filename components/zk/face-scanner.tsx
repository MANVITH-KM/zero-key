'use client'

import { motion } from 'motion/react'
import { useEffect, useRef, useState } from 'react'
import { cn } from '@/lib/utils'
import { ZkButton } from './magnetic'
import { Brackets, TechLabel } from './primitives'

const LANDMARKS = [
  [100, 60], [72, 92], [128, 92], [86, 96], [114, 96], [100, 120], [90, 128], [110, 128],
  [84, 150], [100, 156], [116, 150], [62, 120], [138, 120], [70, 160], [130, 160], [100, 186],
  [78, 84], [122, 84], [100, 100],
]

const PHASES = ['IDLE', 'TRACKING', 'MAPPING', 'MATCHING', 'VERIFIED'] as const
type Phase = (typeof PHASES)[number]

export function FaceScanner() {
  const [phase, setPhase] = useState<Phase>('IDLE')
  const timers = useRef<ReturnType<typeof setTimeout>[]>([])
  useEffect(() => () => timers.current.forEach(clearTimeout), [])

  function run() {
    timers.current.forEach(clearTimeout)
    setPhase('TRACKING')
    timers.current.push(setTimeout(() => setPhase('MAPPING'), 1200))
    timers.current.push(setTimeout(() => setPhase('MATCHING'), 2800))
    timers.current.push(setTimeout(() => setPhase('VERIFIED'), 4000))
  }

  const idx = PHASES.indexOf(phase)
  const busy = idx > 0 && idx < 4

  return (
    <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
      <div className="relative mx-auto w-full max-w-[24rem] lg:col-span-7 lg:max-w-[30rem]">
        <div className="relative aspect-[4/5] overflow-hidden rounded-3xl border border-silver/10 bg-obsidian/70">
          <div className="absolute inset-0 zk-grid-bg opacity-70 [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]" aria-hidden="true" />
          {/* tracking corners */}
          <motion.div
            className="absolute"
            animate={
              idx >= 1
                ? { top: '12%', left: '18%', right: '18%', bottom: '12%' }
                : { top: '5%', left: '5%', right: '5%', bottom: '5%' }
            }
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            aria-hidden="true"
          >
            <span className="absolute left-0 top-0 size-6 border-l-2 border-t-2 border-electric" />
            <span className="absolute right-0 top-0 size-6 border-r-2 border-t-2 border-electric" />
            <span className="absolute bottom-0 left-0 size-6 border-b-2 border-l-2 border-electric" />
            <span className="absolute bottom-0 right-0 size-6 border-b-2 border-r-2 border-electric" />
            {idx >= 1 && (
              <span className="absolute -top-6 left-0 font-mono text-[9px] uppercase tracking-[0.2em] text-electric">
                Subject 01 · {idx >= 4 ? '99.2%' : 'locking'}
              </span>
            )}
          </motion.div>

          <svg viewBox="0 0 200 240" className="absolute inset-[14%] size-[72%]" aria-hidden="true">
            <defs>
              <linearGradient id="face-g" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#F5F3EF" stopOpacity="0.9" />
                <stop offset="1" stopColor="#168BFF" stopOpacity="0.6" />
              </linearGradient>
            </defs>
            {/* holographic face outline */}
            <path
              d="M100 22c-38 0-60 30-60 72 0 22 4 40 12 56 10 22 28 44 48 44s38-22 48-44c8-16 12-34 12-56 0-42-22-72-60-72Z"
              fill="rgba(22,139,255,0.05)"
              stroke="url(#face-g)"
              strokeWidth="1.2"
            />
            {Array.from({ length: 9 }).map((_, i) => (
              <ellipse key={i} cx="100" cy={44 + i * 17} rx={(20 + Math.sin((i / 8) * Math.PI) * 40).toFixed(2)} ry="3" fill="none" stroke="rgba(22,139,255,0.18)" strokeWidth="0.6" />
            ))}
            <path d="M72 92q8-6 16 0M112 92q8-6 16 0" stroke="#B4C0D0" strokeWidth="1" fill="none" />
            <path d="M100 98v20l-8 8h16" stroke="#B4C0D0" strokeWidth="0.8" fill="none" strokeOpacity="0.6" />
            <path d="M86 150q14 8 28 0" stroke="#B4C0D0" strokeWidth="1" fill="none" />
            {idx >= 2 &&
              LANDMARKS.map(([x, y], i) => (
                <motion.g key={i} initial={{ opacity: 0, scale: 0 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: i * 0.05 }}>
                  <circle cx={x} cy={y} r="1.8" fill={i % 5 === 0 ? '#FF2E88' : '#168BFF'} />
                  <circle cx={x} cy={y} r="4" fill="none" stroke="rgba(22,139,255,0.4)" strokeWidth="0.5" />
                </motion.g>
              ))}
            {idx >= 3 && (
              <motion.path
                d="M72 92L100 60L128 92L114 96L100 120L86 96Z M100 120L84 150L100 156L116 150Z M62 120L70 160L100 186L130 160L138 120"
                fill="none"
                stroke="rgba(245,243,239,0.4)"
                strokeWidth="0.5"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1 }}
              />
            )}
          </svg>

          {busy && (
            <div className="absolute inset-0" aria-hidden="true">
              <div className="zk-scanline h-[6%] w-full border-b border-electric bg-[linear-gradient(to_bottom,transparent,rgba(22,139,255,0.35))] shadow-[0_8px_30px_rgba(22,139,255,0.6)]" style={{ animationDuration: '2s' }} />
            </div>
          )}

          <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.2em] text-slate">
            <span>CAM-02 · IR 940nm</span>
            <span className={cn(idx >= 4 ? 'text-electric' : busy ? 'text-pearl zk-blink' : '')}>● {phase}</span>
          </div>
        </div>

        {/* floating analysis panels */}
        <div className="zk-glass zk-float absolute -right-4 top-[18%] hidden w-36 rounded-lg p-3 md:block lg:-right-10">
          <TechLabel>Depth map</TechLabel>
          <div className="mt-2 grid grid-cols-6 gap-0.5">
            {Array.from({ length: 24 }).map((_, i) => (
              <span key={i} className="aspect-square rounded-[1px]" style={{ background: `rgba(22,139,255,${idx >= 2 ? 0.15 + ((i * 37) % 10) / 14 : 0.08})` }} />
            ))}
          </div>
        </div>
        <div className="zk-glass zk-float absolute -left-4 bottom-[22%] hidden w-36 rounded-lg p-3 md:block lg:-left-10" style={{ ['--zk-speed' as string]: '11s' }}>
          <TechLabel>Landmarks</TechLabel>
          <p className="mt-1 font-display text-2xl font-semibold text-pearl tabular-nums">{idx >= 2 ? LANDMARKS.length * 4 : 0}</p>
        </div>
      </div>

      <div className="flex flex-col gap-8 lg:col-span-5">
        <div className="zk-panel relative rounded-2xl p-6">
          <Brackets />
          <TechLabel>Facial geometry</TechLabel>
          <p role="status" aria-live="polite" className={cn('mt-3 font-display text-3xl font-semibold uppercase tracking-tight md:text-4xl', idx >= 4 ? 'text-energy' : 'text-pearl')}>
            {phase === 'IDLE' ? 'Awaiting subject' : phase}
          </p>
          <dl className="mt-6 grid grid-cols-2 gap-4">
            {[
              ['Pose', idx >= 1 ? '0.4° yaw' : '—'],
              ['Lighting', idx >= 1 ? 'Optimal' : '—'],
              ['Mesh nodes', idx >= 2 ? '76' : '—'],
              ['Confidence', idx >= 4 ? '99.2%' : idx >= 3 ? 'Computing' : '—'],
            ].map(([k, v]) => (
              <div key={k} className="border-t border-silver/10 pt-3">
                <dt className="font-mono text-[10px] uppercase tracking-[0.2em] text-slate">{k}</dt>
                <dd className="mt-1 font-mono text-sm text-pearl">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div>
          <ZkButton onClick={run}>{busy ? 'Scanning…' : idx >= 4 ? 'Rescan face' : 'Begin face scan'}</ZkButton>
        </div>
        <p className="text-sm leading-relaxed text-slate">Visual demonstration only. Your camera is never accessed.</p>
      </div>
    </div>
  )
}
