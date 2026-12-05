'use client'

import { useEffect, useRef, useState } from 'react'
import { cn } from '@/lib/utils'

export type OrbMode = 'idle' | 'listening' | 'thinking' | 'speaking'

export function EnergyOrb({ mode, className }: { mode: OrbMode; className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const modeRef = useRef(mode)
  modeRef.current = mode

  useEffect(() => {
    const c = canvasRef.current
    if (!c) return
    const ctx = c.getContext('2d')
    if (!ctx) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    let raf = 0
    let t = 0
    let energy = 0.2
    let visible = true

    const resize = () => {
      const r = c.getBoundingClientRect()
      c.width = r.width * dpr
      c.height = r.height * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    resize()
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting
      if (visible && !reduce) {
        cancelAnimationFrame(raf)
        raf = requestAnimationFrame(draw)
      }
    })
    io.observe(c)

    function draw() {
      if (!ctx || !c) return
      const w = c.width / dpr
      const h = c.height / dpr
      const cx = w / 2
      const cy = h / 2
      const R = Math.min(w, h) * 0.26
      const m = modeRef.current
      const target = m === 'idle' ? 0.15 : m === 'thinking' ? 0.35 : m === 'listening' ? 0.75 : 1
      energy += (target - energy) * 0.05
      t += m === 'thinking' ? 0.035 : 0.022
      ctx.clearRect(0, 0, w, h)

      // core glow
      const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, R * 1.6)
      g.addColorStop(0, 'rgba(245,243,239,0.9)')
      g.addColorStop(0.18, 'rgba(22,139,255,0.75)')
      g.addColorStop(0.55, 'rgba(0,123,175,0.25)')
      g.addColorStop(1, 'rgba(5,5,5,0)')
      ctx.fillStyle = g
      ctx.beginPath()
      ctx.arc(cx, cy, R * 1.6, 0, Math.PI * 2)
      ctx.fill()

      // waveform blobs
      for (let layer = 0; layer < 3; layer++) {
        ctx.beginPath()
        const pts = 90
        for (let i = 0; i <= pts; i++) {
          const a = (i / pts) * Math.PI * 2
          const n =
            Math.sin(a * (3 + layer) + t * (1.4 + layer * 0.5)) * 0.5 +
            Math.sin(a * (5 + layer * 2) - t * 2.1) * 0.3 +
            Math.sin(a * 9 + t * 3.3) * 0.2
          const r = R * (1 + layer * 0.16) + n * R * 0.22 * energy
          const x = cx + Math.cos(a) * r
          const y = cy + Math.sin(a) * r
          if (i === 0) ctx.moveTo(x, y)
          else ctx.lineTo(x, y)
        }
        ctx.closePath()
        ctx.strokeStyle = layer === 1 ? `rgba(255,46,136,${0.25 + energy * 0.5})` : `rgba(22,139,255,${0.4 + energy * 0.4 - layer * 0.1})`
        ctx.lineWidth = layer === 0 ? 1.6 : 1
        ctx.stroke()
      }

      // reactive particles
      for (let i = 0; i < 28; i++) {
        const a = (i / 28) * Math.PI * 2 + t * (i % 2 ? 0.4 : -0.3)
        const d = R * (1.6 + Math.sin(t * 1.5 + i) * 0.15 * (0.5 + energy))
        ctx.beginPath()
        ctx.arc(cx + Math.cos(a) * d, cy + Math.sin(a) * d, i % 7 === 0 ? 1.8 : 1, 0, Math.PI * 2)
        ctx.fillStyle = i % 7 === 0 ? 'rgba(255,46,136,0.9)' : 'rgba(180,192,208,0.6)'
        ctx.fill()
      }

      if (visible && !reduce) raf = requestAnimationFrame(draw)
    }
    raf = requestAnimationFrame(draw)
    window.addEventListener('resize', resize)
    return () => {
      cancelAnimationFrame(raf)
      io.disconnect()
      window.removeEventListener('resize', resize)
    }
  }, [])

  return (
    <div className={cn('relative', className)} aria-hidden="true">
      {(mode === 'listening' || mode === 'speaking') &&
        [0, 0.8, 1.6].map((d) => (
          <span
            key={d}
            className={cn('absolute inset-[22%] rounded-full border zk-pulse-ring', mode === 'speaking' ? 'border-rose/50' : 'border-electric/50')}
            style={{ animationDelay: `${d}s` }}
          />
        ))}
      <div className="absolute inset-[8%] rounded-full border border-silver/10 zk-spin" style={{ ['--zk-speed' as string]: mode === 'thinking' ? '3s' : '20s' }}>
        <span className="absolute left-1/2 top-0 size-1.5 -translate-x-1/2 rounded-full bg-electric" />
      </div>
      <div className="absolute inset-[2%] rounded-full border border-dashed border-silver/10 zk-spin-rev" style={{ ['--zk-speed' as string]: '45s' }} />
      <canvas ref={canvasRef} className="absolute inset-0 size-full" />
    </div>
  )
}

export function VoiceInterface() {
  const [mode, setMode] = useState<OrbMode>('idle')
  const timers = useRef<ReturnType<typeof setTimeout>[]>([])
  useEffect(() => () => timers.current.forEach(clearTimeout), [])

  function toggle() {
    timers.current.forEach(clearTimeout)
    if (mode !== 'idle') {
      setMode('idle')
      return
    }
    setMode('listening')
    timers.current.push(setTimeout(() => setMode('thinking'), 2600))
    timers.current.push(setTimeout(() => setMode('speaking'), 3800))
    timers.current.push(setTimeout(() => setMode('idle'), 6800))
  }

  const caption: Record<OrbMode, string> = {
    idle: 'Tap the orb to speak your passphrase',
    listening: 'Listening… “Open the vault, Zero.”',
    thinking: 'Matching vocal signature…',
    speaking: 'Voiceprint verified. Welcome back.',
  }

  return (
    <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
      <div className="relative mx-auto w-full max-w-[24rem] lg:col-span-7 lg:max-w-[30rem]">
        <button
          type="button"
          onClick={toggle}
          aria-pressed={mode !== 'idle'}
          aria-label={mode === 'idle' ? 'Start voice demo' : 'Stop voice demo'}
          className="relative block aspect-square w-full rounded-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-electric"
        >
          <EnergyOrb mode={mode} className="absolute inset-0" />
        </button>
      </div>
      <div className="flex flex-col gap-8 lg:col-span-5">
        <div className="zk-panel relative rounded-2xl p-6">
          <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-slate">Voice channel · 48kHz</p>
          <p role="status" aria-live="polite" className="mt-3 font-display text-2xl font-semibold leading-snug text-pearl md:text-3xl">
            {caption[mode]}
          </p>
          <div className="mt-6 flex h-12 items-center gap-1" aria-hidden="true">
            {Array.from({ length: 40 }).map((_, i) => (
              <span
                key={i}
                className={cn('w-full rounded-full transition-[height,background] duration-300', mode === 'speaking' ? 'bg-rose' : 'bg-electric')}
                style={{
                  height: mode === 'idle' ? '8%' : `${20 + Math.abs(Math.sin(i * 1.7)) * 80}%`,
                  opacity: mode === 'idle' ? 0.3 : 0.5 + Math.abs(Math.cos(i)) * 0.5,
                  animation: mode === 'idle' ? undefined : `zk-blink ${0.6 + (i % 5) * 0.15}s ease-in-out infinite`,
                }}
              />
            ))}
          </div>
        </div>
        <p className="text-sm leading-relaxed text-slate">Visual demonstration only. Your microphone is never accessed.</p>
      </div>
    </div>
  )
}
