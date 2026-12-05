'use client'

import { motion, useReducedMotion, useSpring, useTransform, type MotionValue } from 'motion/react'
import { Emblem } from './emblem'

const RING_TEXT = 'ZERO KEY · IDENTITY OPERATING SYSTEM · BIOMETRIC LATTICE 4.5 · NO PASSWORDS · NO SECRETS · '

export function CoreSculpture({ mx, my }: { mx: MotionValue<number>; my: MotionValue<number> }) {
  const reduce = useReducedMotion()
  const sx = useSpring(mx, { stiffness: 60, damping: 18 })
  const sy = useSpring(my, { stiffness: 60, damping: 18 })
  const rotY = useTransform(sx, [-1, 1], reduce ? [0, 0] : [-14, 14])
  const rotX = useTransform(sy, [-1, 1], reduce ? [0, 0] : [10, -10])
  const nearX = useTransform(sx, [-1, 1], [-36, 36])
  const nearY = useTransform(sy, [-1, 1], [-26, 26])
  const farX = useTransform(sx, [-1, 1], [14, -14])
  const farY = useTransform(sy, [-1, 1], [10, -10])

  return (
    <div className="relative aspect-square w-full [perspective:1200px]" aria-hidden="true">
      {/* distant layer */}
      <motion.div style={{ x: farX, y: farY }} className="absolute inset-0">
        <div className="absolute inset-[8%] rounded-full bg-[radial-gradient(closest-side,rgba(22,139,255,0.35),rgba(0,123,175,0.12)_50%,transparent_72%)]" />
        <svg viewBox="0 0 400 400" className="absolute inset-0 zk-spin-rev" style={{ ['--zk-speed' as string]: '90s' }}>
          <circle cx="200" cy="200" r="194" fill="none" stroke="rgba(180,192,208,0.12)" strokeDasharray="1 7" />
          {Array.from({ length: 72 }).map((_, i) => {
            const a = (i / 72) * Math.PI * 2
            const r1 = 186
            const r2 = i % 6 === 0 ? 174 : 181
            return (
              <line
                key={i}
                x1={(200 + Math.cos(a) * r1).toFixed(2)}
                y1={(200 + Math.sin(a) * r1).toFixed(2)}
                x2={(200 + Math.cos(a) * r2).toFixed(2)}
                y2={(200 + Math.sin(a) * r2).toFixed(2)}
                stroke={i % 18 === 0 ? '#FF2E88' : 'rgba(180,192,208,0.35)'}
                strokeWidth={i % 6 === 0 ? 1.4 : 0.8}
              />
            )
          })}
        </svg>
      </motion.div>

      {/* rotating technical text ring */}
      <svg viewBox="0 0 400 400" className="absolute inset-[6%] zk-spin" style={{ ['--zk-speed' as string]: '60s' }}>
        <defs>
          <path id="zk-text-ring" d="M200,200 m-160,0 a160,160 0 1,1 320,0 a160,160 0 1,1 -320,0" />
        </defs>
        <text className="font-mono" fontSize="9.5" letterSpacing="3.2" fill="rgba(180,192,208,0.55)">
          <textPath href="#zk-text-ring">{RING_TEXT + RING_TEXT}</textPath>
        </text>
      </svg>

      {/* 3D orbital system */}
      <motion.div style={{ rotateX: rotX, rotateY: rotY }} className="absolute inset-0 [transform-style:preserve-3d]">
        <div className="absolute inset-[16%] [transform:rotateX(72deg)] [transform-style:preserve-3d]">
          <div className="absolute inset-0 rounded-full border border-electric/50 shadow-[0_0_40px_rgba(22,139,255,0.35)] zk-spin" style={{ ['--zk-speed' as string]: '14s' }}>
            <span className="absolute -top-1.5 left-1/2 size-3 -translate-x-1/2 rounded-full bg-electric shadow-[0_0_18px_4px_rgba(22,139,255,0.8)]" />
          </div>
        </div>
        <div className="absolute inset-[22%] [transform:rotateX(64deg)_rotateY(38deg)]">
          <div className="absolute inset-0 rounded-full border border-rose/40 zk-spin-rev" style={{ ['--zk-speed' as string]: '18s' }}>
            <span className="absolute -bottom-1 left-1/2 size-2 -translate-x-1/2 rounded-full bg-rose shadow-[0_0_14px_3px_rgba(255,46,136,0.8)]" />
          </div>
        </div>
        <div className="absolute inset-[12%] [transform:rotateX(80deg)_rotateY(-30deg)]">
          <div className="absolute inset-0 rounded-full border border-dashed border-silver/25 zk-spin" style={{ ['--zk-speed' as string]: '26s' }}>
            <span className="absolute left-0 top-1/2 size-1.5 -translate-y-1/2 rounded-full bg-pearl" />
          </div>
        </div>

        {/* energy core */}
        <div className="absolute inset-[30%] flex items-center justify-center">
          <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_35%_30%,rgba(245,243,239,0.18),rgba(22,139,255,0.18)_40%,rgba(5,5,5,0.9)_75%)] shadow-[inset_0_0_60px_rgba(22,139,255,0.4),0_0_80px_-10px_rgba(22,139,255,0.6)] ring-1 ring-silver/20" />
          <div className="absolute inset-[10%] rounded-full border border-electric/30 zk-pulse-ring" />
          <Emblem glow className="relative size-[55%]" />
          {/* scan laser */}
          <div className="absolute inset-0 overflow-hidden rounded-full">
            <div className="zk-scanline h-[10%] w-full bg-[linear-gradient(to_bottom,transparent,rgba(255,46,136,0.45),transparent)]" />
          </div>
        </div>
      </motion.div>

      {/* near layer: glass fragments & micro panels */}
      <motion.div style={{ x: nearX, y: nearY }} className="pointer-events-none absolute inset-0">
        <div className="zk-float zk-glass absolute left-[6%] top-[16%] size-14 rotate-12 rounded-lg md:size-20" style={{ ['--zk-speed' as string]: '8s' }} />
        <div className="zk-float zk-glass absolute bottom-[14%] right-[4%] h-16 w-10 -rotate-12 rounded-md md:h-24 md:w-14" style={{ ['--zk-speed' as string]: '11s' }} />
        <div className="zk-float absolute right-[14%] top-[8%] size-6 rotate-45 border border-rose/60 md:size-8" style={{ ['--zk-speed' as string]: '7s' }} />
        <div className="zk-float absolute bottom-[22%] left-[2%] size-3 rounded-full bg-electric shadow-[0_0_20px_4px_rgba(22,139,255,0.7)]" style={{ ['--zk-speed' as string]: '6s' }} />

        <div className="zk-glass absolute -left-[4%] bottom-[30%] hidden w-44 rounded-lg p-3 md:block">
          <div className="flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.2em] text-slate">
            <span>Bio-wave</span>
            <span className="text-electric">98.4%</span>
          </div>
          <svg viewBox="0 0 160 32" className="mt-2 h-8 w-full">
            <path
              d="M0 16 Q10 4 20 16 T40 16 T60 16 Q70 0 80 16 T100 16 Q110 28 120 16 T140 16 T160 16"
              fill="none"
              stroke="#168BFF"
              strokeWidth="1.4"
              strokeDasharray="6 4"
              className="zk-dash"
            />
          </svg>
        </div>
        <div className="zk-glass absolute -right-[2%] top-[34%] hidden w-40 rounded-lg p-3 md:block">
          <div className="font-mono text-[9px] uppercase tracking-[0.2em] text-slate">Key entropy</div>
          <div className="mt-1 font-display text-xl font-semibold text-pearl">
            2<sup className="text-xs text-rose">512</sup>
          </div>
          <div className="mt-2 flex gap-0.5">
            {Array.from({ length: 16 }).map((_, i) => (
              <span key={i} className={i < 13 ? 'h-1 flex-1 bg-electric/80' : 'h-1 flex-1 bg-silver/15'} />
            ))}
          </div>
        </div>
      </motion.div>
    </div>
  )
}
