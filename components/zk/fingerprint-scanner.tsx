'use client'

import { motion } from 'motion/react'
import { useEffect, useMemo, useRef, useState } from 'react'
import { cn } from '@/lib/utils'
import { ZkButton } from './magnetic'
import { Brackets, TechLabel } from './primitives'

export type ScanState = 'SYSTEM READY' | 'INITIALIZING' | 'SCANNING' | 'ANALYZING' | 'VERIFIED' | 'ACCESS DENIED'

function ridgePaths() {
  const paths: string[] = []
  const cx = 100
  const cy = 108
  for (let i = 0; i < 13; i++) {
    const rx = 7 + i * 5.6
    const ry = rx * 1.28
    const gap = 0.35 + (i % 3) * 0.12
    const start = Math.PI / 2 + gap
    const end = Math.PI / 2 - gap + Math.PI * 2
    const sx = cx + Math.cos(start) * rx
    const sy = cy + Math.sin(start) * ry
    const ex = cx + Math.cos(end) * rx
    const ey = cy + Math.sin(end) * ry
    paths.push(`M${sx.toFixed(2)} ${sy.toFixed(2)} A${rx} ${ry} 0 1 1 ${ex.toFixed(2)} ${ey.toFixed(2)}`)
  }
  return paths
}

const STATE_TONE: Record<ScanState, 'blue' | 'rose' | 'silver'> = {
  'SYSTEM READY': 'silver',
  INITIALIZING: 'blue',
  SCANNING: 'blue',
  ANALYZING: 'blue',
  VERIFIED: 'blue',
  'ACCESS DENIED': 'rose',
}

export function FingerprintScanner() {
  const paths = useMemo(ridgePaths, [])
  const [state, setState] = useState<ScanState>('SYSTEM READY')
  const [progress, setProgress] = useState(0)
  const [forceDeny, setForceDeny] = useState(false)
  const timers = useRef<ReturnType<typeof setTimeout>[]>([])
  const raf = useRef(0)

  useEffect(
    () => () => {
      timers.current.forEach(clearTimeout)
      cancelAnimationFrame(raf.current)
    },
    [],
  )

  function run() {
    timers.current.forEach(clearTimeout)
    cancelAnimationFrame(raf.current)
    setProgress(0)
    setState('INITIALIZING')
    timers.current.push(
      setTimeout(() => {
        setState('SCANNING')
        const start = performance.now()
        const step = (t: number) => {
          const k = Math.min(1, (t - start) / 2200)
          setProgress(Math.round(k * 100))
          if (k < 1) raf.current = requestAnimationFrame(step)
          else {
            setState('ANALYZING')
            timers.current.push(setTimeout(() => setState(forceDeny ? 'ACCESS DENIED' : 'VERIFIED'), 1300))
          }
        }
        raf.current = requestAnimationFrame(step)
      }, 900),
    )
  }

  const busy = state === 'INITIALIZING' || state === 'SCANNING' || state === 'ANALYZING'
  const denied = state === 'ACCESS DENIED'
  const verified = state === 'VERIFIED'
  const accent = denied ? '#FF2E88' : '#168BFF'

  return (
    <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
      <div className="relative mx-auto w-full max-w-[26rem] lg:col-span-7 lg:max-w-[34rem]">
        <div className="relative aspect-square">
          {/* concentric rings */}
          <svg viewBox="0 0 400 400" className="absolute inset-0" aria-hidden="true">
            <circle cx="200" cy="200" r="196" fill="none" stroke="rgba(180,192,208,0.1)" />
            <circle cx="200" cy="200" r="176" fill="none" stroke="rgba(180,192,208,0.08)" strokeDasharray="2 6" />
            <circle
              cx="200"
              cy="200"
              r="186"
              fill="none"
              stroke={accent}
              strokeWidth="2"
              strokeLinecap="round"
              strokeDasharray={2 * Math.PI * 186}
              strokeDashoffset={2 * Math.PI * 186 * (1 - (verified || denied ? 1 : progress / 100))}
              transform="rotate(-90 200 200)"
              style={{ transition: 'stroke 0.4s, stroke-dashoffset 0.15s linear' }}
            />
          </svg>
          <div className={cn('absolute inset-[7%] rounded-full border border-electric/30 zk-spin', busy && '[--zk-speed:4s]')} style={busy ? undefined : { ['--zk-speed' as string]: '24s' }}>
            <span className="absolute left-1/2 top-0 h-6 w-px -translate-x-1/2 bg-electric" />
            <span className="absolute bottom-0 left-1/2 h-3 w-px -translate-x-1/2 bg-rose" />
          </div>
          <div className="absolute inset-[13%] rounded-full border border-dashed border-silver/20 zk-spin-rev" style={{ ['--zk-speed' as string]: busy ? '6s' : '40s' }} />

          {/* glow */}
          <div
            className="absolute inset-[18%] rounded-full transition-[background] duration-700"
            style={{
              background: `radial-gradient(closest-side, ${denied ? 'rgba(255,46,136,0.28)' : 'rgba(22,139,255,0.25)'}, transparent 75%)`,
            }}
          />

          {/* fingerprint */}
          <div className="absolute inset-[20%] overflow-hidden rounded-full">
            <svg viewBox="0 0 200 220" className="absolute inset-0 size-full" aria-hidden="true">
              <defs>
                <clipPath id="fp-fill">
                  <rect x="0" y={220 - (220 * (verified || denied ? 100 : progress)) / 100} width="200" height="220" />
                </clipPath>
                <linearGradient id="fp-grad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stopColor={denied ? '#FF2E88' : '#F5F3EF'} />
                  <stop offset="1" stopColor={denied ? '#FF2E88' : '#168BFF'} />
                </linearGradient>
              </defs>
              <g fill="none" strokeLinecap="round" strokeWidth="2.2">
                {paths.map((d, i) => (
                  <path key={`b-${i}`} d={d} stroke="rgba(180,192,208,0.22)" />
                ))}
              </g>
              <g fill="none" strokeLinecap="round" strokeWidth="2.4" clipPath="url(#fp-fill)" stroke="url(#fp-grad)">
                {paths.map((d, i) => (
                  <path key={`f-${i}`} d={d} />
                ))}
              </g>
              <g fill="none" strokeLinecap="round" strokeWidth="2.6">
                {paths.map((d, i) =>
                  i % 2 === 0 ? (
                    <path
                      key={`p-${i}`}
                      d={d}
                      stroke={denied ? '#FF2E88' : '#7fc0ff'}
                      strokeDasharray="1.5 38"
                      className="zk-dash"
                      style={{ animationDuration: `${3 + i * 0.4}s` }}
                    />
                  ) : null,
                )}
              </g>
            </svg>
            {busy && (
              <div className="absolute inset-0">
                <div className="zk-scanline h-[10%] w-full border-b border-rose bg-[linear-gradient(to_bottom,transparent,rgba(255,46,136,0.35))] shadow-[0_6px_20px_rgba(255,46,136,0.5)]" style={{ animationDuration: '1.4s' }} />
              </div>
            )}
          </div>

          {/* floating labels */}
          <div className="absolute left-0 top-[12%] hidden flex-col gap-1 sm:flex">
            <TechLabel>Ridge map</TechLabel>
            <span className="font-mono text-xs text-pearl">{Math.round((progress / 100) * 412)} / 412 pts</span>
          </div>
          <div className="absolute right-0 top-[20%] hidden flex-col items-end gap-1 sm:flex">
            <TechLabel>Minutiae</TechLabel>
            <span className="font-mono text-xs text-pearl">{Math.round((progress / 100) * 64)} detected</span>
          </div>
          <div className="absolute bottom-[8%] left-[2%] hidden flex-col gap-1 sm:flex">
            <TechLabel>Liveness</TechLabel>
            <span className={cn('font-mono text-xs', denied ? 'text-rose' : 'text-electric')}>{progress > 40 ? 'Confirmed' : 'Pending'}</span>
          </div>

          {/* verification indicator */}
          {(verified || denied) && (
            <motion.div
              initial={{ scale: 0.4, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className={cn(
                'absolute bottom-[4%] right-[6%] flex size-14 items-center justify-center rounded-full border font-mono text-[10px] uppercase tracking-widest',
                denied ? 'border-rose bg-rose/15 text-rose shadow-[0_0_30px_rgba(255,46,136,0.6)]' : 'border-electric bg-electric/15 text-electric shadow-[0_0_30px_rgba(22,139,255,0.6)]',
              )}
              aria-hidden="true"
            >
              {denied ? 'ERR' : 'OK'}
            </motion.div>
          )}
        </div>
      </div>

      <div className="flex flex-col gap-8 lg:col-span-5">
        <div className="zk-panel relative rounded-2xl p-6">
          <Brackets tone={STATE_TONE[state] === 'rose' ? 'rose' : 'blue'} />
          <TechLabel>Scanner status</TechLabel>
          <p
            role="status"
            aria-live="polite"
            className={cn(
              'mt-3 font-display text-3xl font-semibold uppercase tracking-tight md:text-4xl',
              denied ? 'text-rose' : verified ? 'text-energy' : busy ? 'text-pearl' : 'text-silver',
            )}
          >
            {state}
          </p>
          <div className="mt-5 h-1 w-full overflow-hidden rounded-full bg-silver/10">
            <div
              className={cn('h-full rounded-full transition-[width] duration-150', denied ? 'bg-rose' : 'bg-[linear-gradient(90deg,#007BAF,#168BFF)]')}
              style={{ width: `${verified || denied ? 100 : progress}%` }}
            />
          </div>
          <ol className="mt-6 grid grid-cols-3 gap-2 font-mono text-[10px] uppercase tracking-[0.16em]">
            {(['INITIALIZING', 'SCANNING', 'ANALYZING'] as ScanState[]).map((s) => {
              const order = ['SYSTEM READY', 'INITIALIZING', 'SCANNING', 'ANALYZING', 'VERIFIED', 'ACCESS DENIED']
              const reached = order.indexOf(state) >= order.indexOf(s)
              return (
                <li key={s} className={cn('border-t pt-2', reached ? 'border-electric text-pearl' : 'border-silver/15 text-slate')}>
                  {s}
                </li>
              )
            })}
          </ol>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <ZkButton onClick={run}>{busy ? 'Scanning…' : state === 'SYSTEM READY' ? 'Begin scan' : 'Scan again'}</ZkButton>
          <label className="flex cursor-pointer items-center gap-3 font-mono text-[10px] uppercase tracking-[0.2em] text-slate">
            <input
              type="checkbox"
              checked={forceDeny}
              onChange={(e) => setForceDeny(e.target.checked)}
              className="size-4 accent-rose"
            />
            Simulate denial
          </label>
        </div>
        <p className="text-sm leading-relaxed text-slate">
          Visual demonstration only. No biometric data is captured or processed by this interface.
        </p>
      </div>
    </div>
  )
}
