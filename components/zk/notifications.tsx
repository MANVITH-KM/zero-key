'use client'

import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { KeyRound, Radar, ShieldCheck, ShieldAlert, Smartphone } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { cn } from '@/lib/utils'

const FEED = [
  { icon: ShieldCheck, title: 'Identity verified', body: 'Face match · Carbon Laptop', tone: 'blue' },
  { icon: KeyRound, title: 'Session key rotated', body: 'Ephemeral key 2^512 issued', tone: 'blue' },
  { icon: ShieldAlert, title: 'Threat neutralised', body: 'Replay attempt blocked · 185.22.x.x', tone: 'rose' },
  { icon: Smartphone, title: 'Device in range', body: 'Orbit Watch · Proximity unlock ready', tone: 'blue' },
  { icon: Radar, title: 'Perimeter sweep', body: '0 anomalies across 4 trusted nodes', tone: 'blue' },
] as const

type Note = { id: number; idx: number }

export function SystemNotifications() {
  const reduce = useReducedMotion()
  const [notes, setNotes] = useState<Note[]>([])
  const counter = useRef(0)

  useEffect(() => {
    let interval: ReturnType<typeof setInterval> | undefined
    const push = () => {
      if (document.hidden) return
      const id = ++counter.current
      setNotes((n) => [...n.slice(-1), { id, idx: (id - 1) % FEED.length }])
      setTimeout(() => setNotes((n) => n.filter((x) => x.id !== id)), 5200)
    }
    const start = setTimeout(() => {
      push()
      interval = setInterval(push, 9000)
    }, 7000)
    return () => {
      clearTimeout(start)
      if (interval) clearInterval(interval)
    }
  }, [])

  return (
    <div aria-hidden="true" className="pointer-events-none fixed bottom-6 left-6 z-40 hidden w-80 flex-col gap-3 md:flex">
      <AnimatePresence initial={false}>
        {notes.map((n) => {
          const f = FEED[n.idx]
          const Icon = f.icon
          const rose = f.tone === 'rose'
          return (
            <motion.div
              key={n.id}
              layout
              initial={reduce ? { opacity: 0 } : { opacity: 0, x: -40, scale: 0.96, filter: 'blur(6px)' }}
              animate={{ opacity: 1, x: 0, scale: 1, filter: 'blur(0px)' }}
              exit={reduce ? { opacity: 0 } : { opacity: 0, x: -24, scale: 0.97 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="zk-holo-edge relative flex items-start gap-3 overflow-hidden rounded-2xl p-4"
              style={{
                background: 'linear-gradient(150deg, rgba(24,26,32,0.92), rgba(16,17,22,0.88))',
                boxShadow: '0 20px 50px -20px rgba(0,0,0,0.9), inset 0 1px 0 rgba(245,243,239,0.06)',
              }}
            >
              <span
                className={cn(
                  'relative flex size-9 shrink-0 items-center justify-center rounded-full border',
                  rose ? 'border-rose/50 text-rose' : 'border-electric/50 text-electric',
                )}
                style={{ boxShadow: rose ? '0 0 18px -4px rgba(255,46,136,0.8)' : '0 0 18px -4px rgba(22,139,255,0.8)' }}
              >
                <Icon className="size-4" />
              </span>
              <span className="flex min-w-0 flex-col gap-1">
                <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-pearl">{f.title}</span>
                <span className="truncate text-xs text-slate">{f.body}</span>
              </span>
              <motion.span
                className={cn('absolute bottom-0 left-0 h-px', rose ? 'bg-rose' : 'bg-electric')}
                initial={{ width: '100%' }}
                animate={{ width: '0%' }}
                transition={{ duration: 5.2, ease: 'linear' }}
              />
            </motion.div>
          )
        })}
      </AnimatePresence>
    </div>
  )
}
