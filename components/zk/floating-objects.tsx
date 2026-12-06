'use client'

import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from 'motion/react'
import { Fingerprint } from 'lucide-react'
import { useEffect, useRef, type CSSProperties } from 'react'
import { cn } from '@/lib/utils'

export type FloatKind = 'sphere' | 'ring' | 'cube' | 'diamond' | 'glyph' | 'panel' | 'shard'

export type FloatItem = {
  kind: FloatKind
  left: string
  top: string
  size: number
  depth?: number
  speed?: number
  delay?: number
  tone?: 'blue' | 'rose'
  showOnMobile?: boolean
}

function usePointerSprings() {
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  useEffect(() => {
    if (!window.matchMedia('(pointer: fine)').matches) return
    const onMove = (e: PointerEvent) => {
      x.set((e.clientX / window.innerWidth) * 2 - 1)
      y.set((e.clientY / window.innerHeight) * 2 - 1)
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => window.removeEventListener('pointermove', onMove)
  }, [x, y])
  return {
    px: useSpring(x, { stiffness: 40, damping: 18 }),
    py: useSpring(y, { stiffness: 40, damping: 18 }),
  }
}

function vars(item: FloatItem): CSSProperties {
  return {
    ['--zk-speed' as string]: `${item.speed ?? 16}s`,
    ['--zk-delay' as string]: `${item.delay ?? 0}s`,
  }
}

function Sphere({ size, tone }: { size: number; tone: 'blue' | 'rose' }) {
  const tint = tone === 'rose' ? 'rgba(255,46,136,0.32)' : 'rgba(22,139,255,0.38)'
  return (
    <div className="relative" style={{ width: size, height: size }}>
      <div
        className="absolute inset-0 rounded-full border border-pearl/15"
        style={{
          background: `radial-gradient(circle at 30% 26%, rgba(245,243,239,0.55), rgba(245,243,239,0.06) 20%, transparent 42%), radial-gradient(circle at 72% 78%, ${tint}, transparent 58%), radial-gradient(circle, rgba(24,26,32,0.15), rgba(5,5,5,0.55))`,
          boxShadow: `inset -8px -12px 24px rgba(0,0,0,0.55), inset 6px 8px 18px rgba(245,243,239,0.08), 0 20px 60px -20px ${tint}`,
        }}
      />
      <div className="absolute inset-[12%] rounded-full border border-electric/15 zk-ring" style={{ ['--zk-rx' as string]: '72deg', ['--zk-speed' as string]: '9s' }} />
    </div>
  )
}

function Ring({ size }: { size: number }) {
  return (
    <div style={{ width: size, height: size, perspective: 600 }}>
      <div
        className="size-full rounded-full zk-ring"
        style={{
          background: 'conic-gradient(from 20deg, #F5F3EF, #77818F 18%, #B4C0D0 32%, #181A20 50%, #B4C0D0 68%, #F5F3EF 82%, #77818F)',
          WebkitMask: 'radial-gradient(farthest-side, transparent calc(100% - 7px), #000 calc(100% - 6px))',
          mask: 'radial-gradient(farthest-side, transparent calc(100% - 7px), #000 calc(100% - 6px))',
          filter: 'drop-shadow(0 0 18px rgba(22,139,255,0.35))',
        }}
      />
    </div>
  )
}

function Cube({ size, tone }: { size: number; tone: 'blue' | 'rose' }) {
  const half = size / 2
  const faces = [
    `rotateY(0deg) translateZ(${half}px)`,
    `rotateY(90deg) translateZ(${half}px)`,
    `rotateY(180deg) translateZ(${half}px)`,
    `rotateY(-90deg) translateZ(${half}px)`,
    `rotateX(90deg) translateZ(${half}px)`,
    `rotateX(-90deg) translateZ(${half}px)`,
  ]
  const edge = tone === 'rose' ? 'border-rose/45' : 'border-electric/45'
  return (
    <div style={{ width: size, height: size, perspective: 700 }}>
      <div className="relative size-full zk-cube">
        {faces.map((t) => (
          <span
            key={t}
            className={cn('absolute inset-0 border', edge)}
            style={{
              transform: t,
              background: 'linear-gradient(135deg, rgba(22,139,255,0.12), rgba(245,243,239,0.03) 60%, rgba(255,46,136,0.06))',
            }}
          />
        ))}
      </div>
    </div>
  )
}

function Diamond({ size, tone }: { size: number; tone: 'blue' | 'rose' }) {
  const stroke = tone === 'rose' ? '#FF2E88' : '#168BFF'
  return (
    <div style={{ width: size, height: size * 1.3, perspective: 600 }}>
      <div className="size-full zk-yaw">
        <svg viewBox="0 0 100 130" className="size-full overflow-visible" aria-hidden="true">
          <defs>
            <linearGradient id={`zk-dia-${tone}`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#F5F3EF" stopOpacity="0.9" />
              <stop offset="1" stopColor={stroke} stopOpacity="0.9" />
            </linearGradient>
          </defs>
          <polygon points="50,2 98,48 50,128 2,48" fill="rgba(22,139,255,0.06)" stroke={`url(#zk-dia-${tone})`} strokeWidth="1.2" />
          <polyline points="2,48 30,48 50,2 70,48 98,48" fill="none" stroke={`url(#zk-dia-${tone})`} strokeWidth="0.8" opacity="0.8" />
          <polyline points="30,48 50,128 70,48" fill="none" stroke={stroke} strokeWidth="0.8" opacity="0.6" />
        </svg>
      </div>
    </div>
  )
}

function Glyph({ size }: { size: number }) {
  return (
    <div
      className="flex items-center justify-center rounded-2xl border border-pearl/15 text-electric zk-breathe"
      style={{
        width: size,
        height: size,
        background: 'linear-gradient(150deg, rgba(245,243,239,0.08), rgba(22,139,255,0.05))',
        boxShadow: '0 0 40px -10px rgba(22,139,255,0.7), inset 0 1px 0 rgba(245,243,239,0.1)',
      }}
    >
      <Fingerprint style={{ width: size * 0.5, height: size * 0.5 }} strokeWidth={1.2} aria-hidden="true" />
    </div>
  )
}

function Panel({ size }: { size: number }) {
  return (
    <div style={{ perspective: 800 }}>
      <div
        className="flex flex-col gap-2 rounded-lg border border-pearl/10 p-3 font-mono text-[9px] uppercase tracking-[0.2em] text-slate"
        style={{
          width: size,
          transform: 'rotateY(-22deg) rotateX(8deg)',
          background: 'linear-gradient(160deg, rgba(24,26,32,0.7), rgba(16,17,22,0.35))',
          boxShadow: '0 30px 60px -30px rgba(0,0,0,0.9), inset 0 1px 0 rgba(245,243,239,0.06)',
        }}
      >
        <span className="flex justify-between text-electric">
          <span>ID·0451</span>
          <span>OK</span>
        </span>
        {[72, 48, 88].map((w) => (
          <span key={w} className="h-1 rounded-full bg-silver/10">
            <span className="block h-full rounded-full bg-electric/60" style={{ width: `${w}%` }} />
          </span>
        ))}
        <span>Hash 7F·A2·E9</span>
      </div>
    </div>
  )
}

function Shard({ size, tone }: { size: number; tone: 'blue' | 'rose' }) {
  const c = tone === 'rose' ? '255,46,136' : '22,139,255'
  return (
    <span
      className="block zk-shard"
      style={{
        width: size,
        height: size * 1.6,
        clipPath: 'polygon(50% 0, 100% 38%, 62% 100%, 0 64%)',
        background: `linear-gradient(160deg, rgba(${c},0.95), rgba(${c},0.1))`,
        filter: `drop-shadow(0 0 8px rgba(${c},0.8))`,
      }}
    />
  )
}

function Shape({ item }: { item: FloatItem }) {
  const tone = item.tone ?? 'blue'
  switch (item.kind) {
    case 'sphere':
      return <Sphere size={item.size} tone={tone} />
    case 'ring':
      return <Ring size={item.size} />
    case 'cube':
      return <Cube size={item.size} tone={tone} />
    case 'diamond':
      return <Diamond size={item.size} tone={tone} />
    case 'glyph':
      return <Glyph size={item.size} />
    case 'panel':
      return <Panel size={item.size} />
    case 'shard':
      return <Shard size={item.size} tone={tone} />
  }
}

function FloatObject({
  item,
  px,
  py,
  progress,
}: {
  item: FloatItem
  px: MotionValue<number>
  py: MotionValue<number>
  progress: MotionValue<number>
}) {
  const depth = item.depth ?? 1
  const x = useTransform(px, (v) => v * depth * 26)
  const pointerY = useTransform(py, (v) => v * depth * 18)
  const scrollY = useTransform(progress, [0, 1], [depth * 90, -depth * 90])
  const y = useTransform(() => pointerY.get() + scrollY.get())
  const rotate = useTransform(px, (v) => v * depth * 6)

  return (
    <motion.div
      className={cn('absolute', !item.showOnMobile && 'hidden md:block')}
      style={{ left: item.left, top: item.top, x, y, rotate }}
    >
      <div className={item.kind === 'shard' ? undefined : 'zk-drift'} style={vars(item)}>
        <Shape item={item} />
      </div>
    </motion.div>
  )
}

export function FloatField({ items, className }: { items: FloatItem[]; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const { px, py } = usePointerSprings()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const still = useMotionValue(0.5)

  return (
    <div ref={ref} aria-hidden="true" className={cn('pointer-events-none absolute inset-0 z-0 overflow-hidden', className)}>
      {items.map((item, i) => (
        <FloatObject key={`${item.kind}-${i}`} item={item} px={px} py={py} progress={reduce ? still : scrollYProgress} />
      ))}
    </div>
  )
}
