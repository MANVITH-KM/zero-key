'use client'

import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { Fingerprint, Power } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { cn } from '@/lib/utils'
import { FloatField } from './floating-objects'
import { Brackets, Reveal, SectionHeading, StatusDot, TechLabel, Tilt } from './primitives'

function HoloIdCard() {
  const meta = [
    ['Holder', 'Manvith K M'],
    ['Identity ID', 'ZK-0451-Δ7'],
    ['Issued', '05 · 12 · 2026'],
    ['Factors', 'Ridge · Face · Voice'],
    ['Key class', 'Lattice-512'],
    ['Signature', '7F·A2·E9·0C'],
  ]
  return (
    <Tilt className="rounded-3xl" max={7}>
      <div className="zk-holo-edge relative h-full overflow-hidden rounded-3xl zk-panel p-6 md:p-8">
        <div aria-hidden="true" className="absolute inset-0 zk-holo-sheen opacity-70" />
        <div aria-hidden="true" className="absolute inset-0 zk-grid-bg opacity-40 [mask-image:radial-gradient(circle_at_80%_30%,black,transparent_65%)]" />
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-[12%] overflow-hidden">
          <div className="h-px w-full bg-[linear-gradient(90deg,transparent,#FF2E88,transparent)] shadow-[0_0_14px_#FF2E88] zk-scanline" style={{ animationDuration: '4.2s' }} />
        </div>

        <div className="relative flex h-full flex-col gap-8">
          <div className="flex items-start justify-between gap-4">
            <div className="flex flex-col gap-2">
              <TechLabel tone="blue">
                <StatusDot /> Holographic identity
              </TechLabel>
              <p className="font-display text-2xl font-semibold uppercase tracking-tight text-chrome md:text-3xl">Zero Key Pass</p>
            </div>
            <span className="rounded-md border border-silver/20 px-2 py-1 font-mono text-[10px] uppercase tracking-[0.2em] text-silver">Class Ω</span>
          </div>

          <div className="flex flex-col gap-8 sm:flex-row sm:items-center">
            <div className="relative mx-auto size-36 shrink-0 sm:mx-0 md:size-40" aria-hidden="true">
              <div className="absolute inset-0 rounded-full border border-electric/25 zk-spin" style={{ ['--zk-speed' as string]: '18s', borderStyle: 'dashed' }} />
              <div className="absolute inset-[10%] rounded-full border border-rose/25 zk-spin-rev" style={{ ['--zk-speed' as string]: '24s' }} />
              <div className="absolute inset-[22%] flex items-center justify-center rounded-full bg-[radial-gradient(circle,rgba(22,139,255,0.25),transparent_70%)] text-electric zk-breathe">
                <Fingerprint className="size-14" strokeWidth={1} />
              </div>
              <span className="absolute left-1/2 top-1/2 size-1.5 rounded-full bg-pearl zk-orbit" style={{ ['--zk-r' as string]: '76px', ['--zk-speed' as string]: '7s', marginLeft: -3, marginTop: -3 }} />
            </div>
            <dl className="grid flex-1 grid-cols-2 gap-x-6 gap-y-4">
              {meta.map(([k, v]) => (
                <div key={k} className="flex flex-col gap-1 border-t border-silver/10 pt-2">
                  <dt className="font-mono text-[9px] uppercase tracking-[0.22em] text-slate">{k}</dt>
                  <dd className="text-sm text-pearl">{v}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="mt-auto flex items-center justify-between gap-4 font-mono text-[10px] uppercase tracking-[0.2em] text-slate">
            <span>{'⟨ ZK://0451 · 2045 ⟩'}</span>
            <span className="text-electric">Verified on-device</span>
          </div>
        </div>
      </div>
    </Tilt>
  )
}

function EnergyPortal() {
  const reduce = useReducedMotion()
  const [open, setOpen] = useState(false)
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined)
  useEffect(() => () => clearTimeout(timer.current), [])

  function toggle() {
    setOpen((o) => !o)
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setOpen(false), 6000)
  }

  const rings = [
    { inset: '0%', speed: '26s', cls: 'border-silver/15', rev: false },
    { inset: '9%', speed: '14s', cls: 'border-electric/40 border-dashed', rev: true },
    { inset: '19%', speed: '20s', cls: 'border-rose/30', rev: false },
    { inset: '29%', speed: '9s', cls: 'border-electric/50', rev: true },
  ]

  return (
    <Tilt className="rounded-3xl">
      <div className="zk-panel relative flex h-full flex-col items-center justify-between gap-6 overflow-hidden rounded-3xl p-6 md:p-8">
        <div className="flex w-full items-center justify-between">
          <TechLabel>Energy portal</TechLabel>
          <TechLabel tone={open ? 'rose' : 'silver'}>{open ? 'Open' : 'Sealed'}</TechLabel>
        </div>

        <div className="relative aspect-square w-full max-w-64" style={{ perspective: 800 }}>
          <motion.div
            className="absolute inset-0"
            animate={reduce ? undefined : { scale: open ? 1.08 : 1, rotateX: open ? 0 : 18 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            aria-hidden="true"
          >
            {rings.map((r, i) => (
              <motion.span
                key={i}
                className={cn('absolute rounded-full border', r.cls, r.rev ? 'zk-spin-rev' : 'zk-spin')}
                style={{ inset: r.inset, ['--zk-speed' as string]: open ? `${parseFloat(r.speed) / 4}s` : r.speed }}
                animate={reduce ? undefined : { scale: open ? 1 + i * 0.04 : 1 }}
              />
            ))}
            <motion.span
              className="absolute inset-[34%] rounded-full"
              animate={{ opacity: open ? 1 : 0.55, scale: open ? 1.15 : 1 }}
              transition={{ duration: 0.8 }}
              style={{
                background:
                  'radial-gradient(circle, rgba(245,243,239,0.9) 0%, rgba(22,139,255,0.75) 22%, rgba(0,123,175,0.35) 50%, rgba(255,46,136,0.15) 70%, transparent 74%)',
                filter: 'blur(1px)',
              }}
            />
            {Array.from({ length: 8 }).map((_, i) => (
              <span
                key={i}
                className="absolute left-1/2 top-1/2 size-1 rounded-full bg-electric zk-orbit"
                style={{
                  ['--zk-r' as string]: `${80 + (i % 3) * 18}px`,
                  ['--zk-speed' as string]: open ? `${3 + (i % 4)}s` : `${10 + (i % 4) * 3}s`,
                  ['--zk-delay' as string]: `${-i * 1.3}s`,
                  marginLeft: -2,
                  marginTop: -2,
                  boxShadow: '0 0 8px rgba(22,139,255,0.9)',
                }}
              />
            ))}
          </motion.div>
          <AnimatePresence>
            {open && !reduce && (
              <>
                {[0, 1, 2].map((i) => (
                  <motion.span
                    key={i}
                    aria-hidden="true"
                    className="absolute inset-[30%] rounded-full border border-electric/70"
                    initial={{ scale: 0.6, opacity: 0.9 }}
                    animate={{ scale: 2.6, opacity: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 1.4, delay: i * 0.18, ease: 'easeOut' }}
                  />
                ))}
              </>
            )}
          </AnimatePresence>
          <button
            type="button"
            onClick={toggle}
            aria-pressed={open}
            aria-label={open ? 'Seal the energy portal' : 'Activate the energy portal'}
            className="absolute left-1/2 top-1/2 flex size-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-pearl/30 bg-jet/70 text-pearl transition-[transform,box-shadow] duration-300 hover:scale-105 hover:shadow-[0_0_30px_rgba(22,139,255,0.8)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-electric active:scale-95"
          >
            <Power className="size-5" aria-hidden="true" />
          </button>
        </div>

        <p className="text-center text-sm leading-relaxed text-slate">
          {open ? 'Gateway open. Trusted devices can hand off your session.' : 'Tap the core to open a secure handoff gateway.'}
        </p>
      </div>
    </Tilt>
  )
}

type Node = { x: number; y: number; vx: number; vy: number; z: number }

function ParticleNetwork() {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    let w = 0
    let h = 0
    let raf = 0
    let nodes: Node[] = []
    let visible = false
    const mouse = { x: -999, y: -999 }

    const resize = () => {
      const r = canvas.getBoundingClientRect()
      w = r.width
      h = r.height
      canvas.width = w * dpr
      canvas.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      const count = w < 500 ? 26 : 54
      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
        z: Math.random() * 0.8 + 0.2,
      }))
    }

    const draw = () => {
      ctx.clearRect(0, 0, w, h)
      const link = w < 500 ? 80 : 110
      for (const n of nodes) {
        n.x += n.vx * n.z
        n.y += n.vy * n.z
        if (n.x < 0 || n.x > w) n.vx *= -1
        if (n.y < 0 || n.y > h) n.vy *= -1
        const dx = mouse.x - n.x
        const dy = mouse.y - n.y
        const d = Math.hypot(dx, dy)
        if (d < 140 && d > 1) {
          n.x += (dx / d) * 0.25 * n.z
          n.y += (dy / d) * 0.25 * n.z
        }
      }
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i]
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j]
          const d = Math.hypot(a.x - b.x, a.y - b.y)
          if (d < link) {
            ctx.strokeStyle = `rgba(22,139,255,${(1 - d / link) * 0.35 * Math.min(a.z, b.z)})`
            ctx.lineWidth = 0.8
            ctx.beginPath()
            ctx.moveTo(a.x, a.y)
            ctx.lineTo(b.x, b.y)
            ctx.stroke()
          }
        }
        const md = Math.hypot(a.x - mouse.x, a.y - mouse.y)
        if (md < 160) {
          ctx.strokeStyle = `rgba(255,46,136,${(1 - md / 160) * 0.5})`
          ctx.beginPath()
          ctx.moveTo(a.x, a.y)
          ctx.lineTo(mouse.x, mouse.y)
          ctx.stroke()
        }
        ctx.beginPath()
        ctx.arc(a.x, a.y, a.z * 2.2, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(160,200,255,${0.35 + a.z * 0.6})`
        ctx.fill()
      }
      if (visible && !reduce) raf = requestAnimationFrame(draw)
    }

    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting
      cancelAnimationFrame(raf)
      if (visible) raf = requestAnimationFrame(draw)
    })
    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect()
      mouse.x = e.clientX - r.left
      mouse.y = e.clientY - r.top
    }
    const onLeave = () => {
      mouse.x = -999
      mouse.y = -999
    }

    resize()
    draw()
    io.observe(canvas)
    canvas.addEventListener('pointermove', onMove)
    canvas.addEventListener('pointerleave', onLeave)
    window.addEventListener('resize', resize)
    return () => {
      cancelAnimationFrame(raf)
      io.disconnect()
      canvas.removeEventListener('pointermove', onMove)
      canvas.removeEventListener('pointerleave', onLeave)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return (
    <div className="zk-panel relative h-full min-h-80 overflow-hidden rounded-3xl">
      <canvas ref={ref} className="absolute inset-0 size-full" aria-hidden="true" />
      <Brackets tone="silver" className="m-4" />
      <div className="pointer-events-none relative flex h-full flex-col justify-between gap-6 p-6 md:p-8">
        <div className="flex items-center justify-between">
          <TechLabel>Trust network</TechLabel>
          <TechLabel tone="blue">
            <StatusDot /> 54 nodes
          </TechLabel>
        </div>
        <div className="flex max-w-sm flex-col gap-2">
          <p className="font-display text-2xl font-semibold uppercase leading-tight tracking-tight text-pearl md:text-3xl">
            A mesh that knows you.
          </p>
          <p className="text-sm leading-relaxed text-silver">Every trusted node vouches for the next. Move your cursor through the mesh to trace the links.</p>
        </div>
      </div>
    </div>
  )
}

function hex(seed: number) {
  const s = Math.abs(Math.sin(seed * 12.9898) * 43758.5453)
  return Math.floor((s - Math.floor(s)) * 0xffffff)
    .toString(16)
    .toUpperCase()
    .padStart(6, '0')
}

function DataStream() {
  const cols = [0, 1, 2]
  const [coord, setCoord] = useState({ lat: 12.9716, lon: 77.5946 })
  useEffect(() => {
    const t = setInterval(() => {
      setCoord((c) => ({ lat: +(c.lat + (Math.random() - 0.5) * 0.0004).toFixed(4), lon: +(c.lon + (Math.random() - 0.5) * 0.0004).toFixed(4) }))
    }, 1200)
    return () => clearInterval(t)
  }, [])

  return (
    <div className="zk-panel relative flex h-full min-h-80 flex-col gap-5 overflow-hidden rounded-3xl p-6">
      <div className="flex items-center justify-between">
        <TechLabel>Data stream</TechLabel>
        <TechLabel tone="rose">
          <StatusDot tone="rose" /> Rx
        </TechLabel>
      </div>
      <div className="relative flex-1 overflow-hidden [mask-image:linear-gradient(to_bottom,transparent,black_20%,black_80%,transparent)]" aria-hidden="true">
        <div className="absolute inset-0 grid grid-cols-3 gap-3">
          {cols.map((c) => (
            <div key={c} className="overflow-hidden">
              <div className="zk-stream flex flex-col gap-1.5 font-mono text-[10px] tabular-nums text-electric/70" style={{ ['--zk-speed' as string]: `${14 + c * 5}s` }}>
                {Array.from({ length: 2 }).flatMap((_, k) =>
                  Array.from({ length: 18 }).map((__, i) => (
                    <span key={`${k}-${i}`} className={i % 7 === c * 2 ? 'text-rose' : i % 5 === 0 ? 'text-pearl' : undefined}>
                      {hex(c * 100 + i)}
                    </span>
                  )),
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
      <svg viewBox="0 0 200 40" className="h-10 w-full" aria-hidden="true">
        <path
          d="M0 30 L20 26 L40 28 L60 14 L80 20 L100 8 L120 18 L140 12 L160 22 L180 10 L200 16"
          fill="none"
          stroke="#168BFF"
          strokeWidth="1.2"
          strokeDasharray="6 4"
          className="zk-dash"
        />
      </svg>
      <div className="flex flex-col gap-1 border-t border-silver/10 pt-3 font-mono text-[10px] uppercase tracking-[0.18em] text-slate">
        <span className="tabular-nums" suppressHydrationWarning>
          LAT {coord.lat.toFixed(4)} N
        </span>
        <span className="tabular-nums" suppressHydrationWarning>
          LON {coord.lon.toFixed(4)} E
        </span>
      </div>
    </div>
  )
}

export function HoloSystems() {
  return (
    <section id="systems" aria-labelledby="systems-title" className="relative scroll-mt-20 overflow-hidden py-24 md:py-36">
      <FloatField
        items={[
          { kind: 'sphere', left: '84%', top: '6%', size: 120, depth: 1.2, speed: 18 },
          { kind: 'diamond', left: '4%', top: '38%', size: 56, depth: 0.8, tone: 'rose', speed: 12 },
          { kind: 'ring', left: '58%', top: '2%', size: 90, depth: 0.6, speed: 26 },
          { kind: 'shard', left: '48%', top: '90%', size: 10, depth: 1.4, delay: -2 },
          { kind: 'shard', left: '92%', top: '70%', size: 8, depth: 1, tone: 'rose', delay: -5 },
        ]}
      />
      <div className="zk-container relative z-10 flex flex-col gap-14 md:gap-20">
        <div id="systems-title">
          <SectionHeading
            index="03B"
            kicker="Identity matrix"
            title="Built from light, not secrets."
            description="Your pass, your mesh, your gateway — rendered as living systems that respond to every touch."
          />
        </div>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-6 lg:grid-cols-12 lg:gap-5">
          <Reveal className="md:col-span-6 lg:col-span-7">
            <HoloIdCard />
          </Reveal>
          <Reveal delay={0.1} className="md:col-span-6 lg:col-span-5">
            <EnergyPortal />
          </Reveal>
          <Reveal delay={0.05} className="md:col-span-4 lg:col-span-8">
            <ParticleNetwork />
          </Reveal>
          <Reveal delay={0.15} className="md:col-span-2 lg:col-span-4">
            <DataStream />
          </Reveal>
        </div>
      </div>
    </section>
  )
}
