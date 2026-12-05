'use client'

import { useEffect, useRef } from 'react'

type P = { x: number; y: number; z: number; vx: number; vy: number; rose: boolean }

export function Backdrop() {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let w = 0
    let h = 0
    let raf = 0
    let particles: P[] = []
    let scrollY = window.scrollY
    const dpr = Math.min(window.devicePixelRatio || 1, 2)

    const resize = () => {
      w = window.innerWidth
      h = window.innerHeight
      canvas.width = w * dpr
      canvas.height = h * dpr
      canvas.style.width = `${w}px`
      canvas.style.height = `${h}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      const count = w < 768 ? 38 : 90
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        z: Math.random() * 0.9 + 0.1,
        vx: (Math.random() - 0.5) * 0.12,
        vy: -Math.random() * 0.25 - 0.04,
        rose: Math.random() < 0.07,
      }))
    }

    const draw = () => {
      ctx.clearRect(0, 0, w, h)
      const sy = window.scrollY
      const dScroll = sy - scrollY
      scrollY = sy
      for (const p of particles) {
        p.x += p.vx * p.z
        p.y += p.vy * p.z - dScroll * p.z * 0.15
        if (p.y < -10) p.y = h + 10
        if (p.y > h + 10) p.y = -10
        if (p.x < -10) p.x = w + 10
        if (p.x > w + 10) p.x = -10
        const r = p.z * 1.6
        ctx.beginPath()
        ctx.arc(p.x, p.y, r, 0, Math.PI * 2)
        ctx.fillStyle = p.rose ? `rgba(255,46,136,${0.25 + p.z * 0.5})` : `rgba(140,190,255,${0.12 + p.z * 0.45})`
        ctx.fill()
      }
      raf = requestAnimationFrame(draw)
    }

    resize()
    if (reduce) {
      draw()
      cancelAnimationFrame(raf)
    } else {
      raf = requestAnimationFrame(draw)
    }
    const onVis = () => {
      cancelAnimationFrame(raf)
      if (!document.hidden && !reduce) raf = requestAnimationFrame(draw)
    }
    window.addEventListener('resize', resize)
    document.addEventListener('visibilitychange', onVis)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
      document.removeEventListener('visibilitychange', onVis)
    }
  }, [])

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(120%_80%_at_70%_0%,#0a1a33_0%,#050505_55%)]" />
      <div className="absolute -top-[20vh] left-1/2 h-[90vh] w-[110vw] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(0,123,175,0.35),rgba(22,139,255,0.08)_55%,transparent)]" />
      <div className="absolute bottom-[-30vh] right-[-10vw] h-[60vh] w-[60vw] rounded-full bg-[radial-gradient(closest-side,rgba(255,46,136,0.07),transparent)]" />
      <canvas ref={ref} className="absolute inset-0" />
      <div className="zk-noise absolute inset-0 overflow-hidden" />
    </div>
  )
}
