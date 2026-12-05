'use client'

import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useRef, useState } from 'react'
import { cn } from '@/lib/utils'

type RadarState = 'PATROL' | 'DEEP SCAN' | 'CLEAR'

const BASE_POINTS: [number, number, 'blue' | 'rose'][] = [
  [30, 34, 'blue'],
  [66, 28, 'blue'],
  [70, 70, 'rose'],
  [40, 62, 'blue'],
]
const DEEP_POINTS: [number, number, 'blue' | 'rose'][] = [
  [22, 54, 'blue'],
  [56, 18, 'blue'],
  [80, 46, 'blue'],
  [52, 80, 'rose'],
  [34, 22, 'blue'],
]

export function SecurityRadar({ className }: { className?: string }) {
  const [state, setState] = useState<RadarState>('PATROL')
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined)

  useEffect(() => () => clearTimeout(timer.current), [])

  function sweep() {
    if (state === 'DEEP SCAN') return
    setState('DEEP SCAN')
    clearTimeout(timer.current)
    timer.current = setTimeout(() => {
      setState('CLEAR')
      timer.current = setTimeout(() => setState('PATROL'), 3200)
    }, 2800)
  }

  const deep = state === 'DEEP SCAN'
  const clear = state === 'CLEAR'

  return (
    <div className={cn('flex flex-col items-center gap-3', className)}>
      <button
        type="button"
        onClick={sweep}
        aria-label={deep ? 'Deep scan in progress' : 'Run a deep perimeter scan (visual demonstration)'}
        className="group relative size-44 shrink-0 rounded-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-electric md:size-52"
      >
        <span aria-hidden="true" className="absolute inset-0 rounded-full border border-silver/15 transition-colors group-hover:border-electric/40" />
        <span
          aria-hidden="true"
          className="absolute inset-0 rounded-full zk-spin"
          style={{
            ['--zk-speed' as string]: deep ? '1.2s' : '6s',
            background: clear
              ? 'conic-gradient(from 0deg, transparent 0deg, rgba(245,243,239,0.2) 60deg, transparent 61deg)'
              : 'conic-gradient(from 0deg, transparent 0deg, rgba(22,139,255,0.4) 60deg, transparent 61deg)',
          }}
        />
        {[0, 1.1, 2.2].map((d) => (
          <span
            key={d}
            aria-hidden="true"
            className="absolute inset-0 rounded-full border border-electric/40 zk-radar-ping"
            style={{ ['--zk-delay' as string]: `${d}s` }}
          />
        ))}
        <span aria-hidden="true" className="absolute inset-[18%] rounded-full border border-silver/10" />
        <span aria-hidden="true" className="absolute inset-[36%] rounded-full border border-silver/10" />
        <span aria-hidden="true" className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-silver/10" />
        <span aria-hidden="true" className="absolute left-0 top-1/2 h-px w-full -translate-y-1/2 bg-silver/10" />
        {BASE_POINTS.map(([x, y, tone], i) => (
          <span
            key={`b${i}`}
            aria-hidden="true"
            className={cn('absolute size-2 -translate-x-1/2 -translate-y-1/2 rounded-full zk-blink', tone === 'rose' && !clear ? 'bg-rose' : 'bg-electric')}
            style={{ left: `${x}%`, top: `${y}%`, animationDelay: `${i * 0.4}s` }}
          />
        ))}
        <AnimatePresence>
          {deep &&
            DEEP_POINTS.map(([x, y, tone], i) => (
              <motion.span
                key={`d${i}`}
                aria-hidden="true"
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0, opacity: 0 }}
                transition={{ delay: i * 0.25 }}
                className={cn('absolute size-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full', tone === 'rose' ? 'bg-rose' : 'bg-pearl')}
                style={{ left: `${x}%`, top: `${y}%`, boxShadow: '0 0 10px currentColor' }}
              />
            ))}
        </AnimatePresence>
        <span aria-hidden="true" className="absolute left-1/2 top-1/2 size-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-pearl shadow-[0_0_12px_rgba(245,243,239,0.9)]" />

        <span
          aria-hidden="true"
          className="absolute -right-4 top-2 rounded-full border border-electric/30 bg-jet/80 px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.2em] text-electric zk-drift"
          style={{ ['--zk-speed' as string]: '10s' }}
        >
          FW · Armed
        </span>
        <span
          aria-hidden="true"
          className="absolute -left-6 bottom-6 rounded-full border border-rose/30 bg-jet/80 px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.2em] text-rose zk-drift"
          style={{ ['--zk-speed' as string]: '13s', ['--zk-delay' as string]: '-4s' }}
        >
          IDS · Live
        </span>
      </button>
      <span className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.22em]" aria-live="polite">
        <span className={cn('size-1.5 rounded-full', deep ? 'bg-rose zk-blink' : 'bg-electric')} aria-hidden="true" />
        <span className={deep ? 'text-rose' : clear ? 'text-pearl' : 'text-slate'}>
          {deep ? 'Deep scan…' : clear ? 'Perimeter clear' : 'Patrol · Tap to scan'}
        </span>
      </span>
    </div>
  )
}
