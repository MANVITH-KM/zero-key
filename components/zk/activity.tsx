'use client'

import { motion, useScroll, useTransform } from 'motion/react'
import { useEffect, useRef, useState } from 'react'
import { cn } from '@/lib/utils'
import { SectionHeading, TechLabel } from './primitives'

const ENTRIES = [
  { time: '07:42', day: 'Today', title: 'Morning unlock', detail: 'Fingerprint + wrist presence on Obsidian Phone.', tag: 'BIO-F', tone: 'blue' },
  { time: '09:10', day: 'Today', title: 'Bank login, passwordless', detail: 'Face geometry matched in 380ms. No secret ever left your device.', tag: 'BIO-V', tone: 'blue' },
  { time: '11:26', day: 'Today', title: 'Phishing page neutralised', detail: 'Lookalike domain requested your key. ZERO KEY refused to sign.', tag: 'THREAT', tone: 'rose' },
  { time: '14:03', day: 'Today', title: 'Vault opened by voice', detail: 'Spoken passphrase confirmed against your living voiceprint.', tag: 'BIO-A', tone: 'blue' },
  { time: '18:55', day: 'Today', title: 'New laptop enrolled', detail: 'Cross-device handshake signed by two trusted devices.', tag: 'DEVICE', tone: 'blue' },
  { time: '23:30', day: 'Today', title: 'Keys rotated while you slept', detail: 'All 14 session keys refreshed. Nothing for you to remember.', tag: 'SYSTEM', tone: 'blue' },
] as const

function useIsDesktop() {
  const [d, setD] = useState(false)
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px) and (prefers-reduced-motion: no-preference)')
    const on = () => setD(mq.matches)
    on()
    mq.addEventListener('change', on)
    return () => mq.removeEventListener('change', on)
  }, [])
  return d
}

function Card({ e, i }: { e: (typeof ENTRIES)[number]; i: number }) {
  return (
    <article className="zk-panel relative flex w-full shrink-0 flex-col justify-between gap-10 rounded-3xl p-6 md:p-8 lg:h-[26rem] lg:w-[24rem]">
      <div className="flex items-start justify-between gap-4">
        <div className="flex flex-col gap-1">
          <span className="font-display text-5xl font-semibold leading-none tracking-tight text-chrome tabular-nums md:text-6xl">{e.time}</span>
          <TechLabel>{e.day} · Event {String(i + 1).padStart(2, '0')}</TechLabel>
        </div>
        <span className={cn('rounded-full border px-3 py-1 font-mono text-[10px] uppercase tracking-[0.2em]', e.tone === 'rose' ? 'border-rose/50 text-rose' : 'border-electric/40 text-electric')}>
          {e.tag}
        </span>
      </div>
      <div className="flex flex-col gap-3">
        <h3 className="font-display text-2xl font-semibold text-pearl">{e.title}</h3>
        <p className="text-pretty leading-relaxed text-silver">{e.detail}</p>
      </div>
      <div className="h-px w-full bg-[linear-gradient(90deg,rgba(22,139,255,0.6),transparent)]" aria-hidden="true" />
    </article>
  )
}

export function Activity() {
  const desktop = useIsDesktop()
  const wrap = useRef<HTMLDivElement>(null)
  const track = useRef<HTMLDivElement>(null)
  const [distance, setDistance] = useState(0)
  const { scrollYProgress } = useScroll({ target: wrap, offset: ['start start', 'end end'] })
  const x = useTransform(scrollYProgress, [0, 1], [0, -distance])
  const bar = useTransform(scrollYProgress, [0, 1], ['0%', '100%'])

  useEffect(() => {
    if (!desktop) return
    const measure = () => {
      if (track.current) setDistance(Math.max(0, track.current.scrollWidth - window.innerWidth + 96))
    }
    measure()
    window.addEventListener('resize', measure)
    return () => window.removeEventListener('resize', measure)
  }, [desktop])

  return (
    <section id="activity" aria-labelledby="act-title" className="relative scroll-mt-20">
      <div ref={wrap} className={desktop ? 'h-[320vh]' : 'py-24 md:py-36'}>
        <div className={desktop ? 'sticky top-0 flex h-svh flex-col justify-center gap-14 overflow-hidden' : 'flex flex-col gap-14'}>
          <div className="zk-container flex flex-col justify-between gap-8 lg:flex-row lg:items-end" id="act-title">
            <SectionHeading index="05" kicker="Activity" title="A day without passwords." />
            {desktop && (
              <div className="flex w-64 flex-col gap-3">
                <TechLabel>Scroll to travel · 24h</TechLabel>
                <div className="h-px w-full bg-silver/15">
                  <motion.div style={{ width: bar }} className="h-px bg-[linear-gradient(90deg,#007BAF,#168BFF,#FF2E88)]" />
                </div>
              </div>
            )}
          </div>
          <div className={desktop ? 'pl-[max(3rem,calc((100vw-82rem)/2+3rem))]' : 'zk-container'}>
            <motion.div ref={track} style={desktop ? { x } : undefined} className="flex flex-col gap-4 lg:flex-row lg:gap-5">
              {ENTRIES.map((e, i) => (
                <Card key={e.title} e={e} i={i} />
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
