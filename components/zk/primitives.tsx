'use client'

import { motion, useReducedMotion } from 'motion/react'
import { useEffect, useState, type ReactNode } from 'react'
import { cn } from '@/lib/utils'

export function Reveal({
  children,
  delay = 0,
  className,
  y = 32,
}: {
  children: ReactNode
  delay?: number
  className?: string
  y?: number
}) {
  const reduce = useReducedMotion()
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y, filter: 'blur(8px)' }}
      whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.9, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  )
}

export function SplitReveal({ text, className, delay = 0 }: { text: string; className?: string; delay?: number }) {
  const reduce = useReducedMotion()
  const words = text.split(' ')
  return (
    <span className={className} aria-label={text}>
      {words.map((w, i) => (
        <span key={`${w}-${i}`} aria-hidden="true" className="inline-block overflow-hidden pb-[0.08em] align-bottom">
          <motion.span
            className="inline-block"
            initial={reduce ? false : { y: '110%' }}
            whileInView={{ y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.9, delay: delay + i * 0.06, ease: [0.16, 1, 0.3, 1] }}
          >
            {w}
            {i < words.length - 1 ? '\u00A0' : ''}
          </motion.span>
        </span>
      ))}
    </span>
  )
}

export function TechLabel({ children, className, tone = 'silver' }: { children: ReactNode; className?: string; tone?: 'silver' | 'blue' | 'rose' }) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-2 font-mono text-[10px] uppercase leading-none tracking-[0.24em]',
        tone === 'silver' && 'text-slate',
        tone === 'blue' && 'text-electric',
        tone === 'rose' && 'text-rose',
        className,
      )}
    >
      {children}
    </span>
  )
}

export function StatusDot({ tone = 'blue', className }: { tone?: 'blue' | 'rose' | 'pearl'; className?: string }) {
  const color = tone === 'blue' ? 'bg-electric' : tone === 'rose' ? 'bg-rose' : 'bg-pearl'
  return (
    <span className={cn('relative inline-flex size-1.5', className)} aria-hidden="true">
      <span className={cn('absolute inset-0 rounded-full opacity-60 zk-pulse-ring', color)} />
      <span className={cn('relative size-1.5 rounded-full', color)} />
    </span>
  )
}

export function Brackets({ className, tone = 'blue' }: { className?: string; tone?: 'blue' | 'rose' | 'silver' }) {
  const c = tone === 'blue' ? 'border-electric/70' : tone === 'rose' ? 'border-rose/70' : 'border-silver/40'
  return (
    <span aria-hidden="true" className={cn('pointer-events-none absolute inset-0', className)}>
      <span className={cn('absolute left-0 top-0 size-3 border-l border-t', c)} />
      <span className={cn('absolute right-0 top-0 size-3 border-r border-t', c)} />
      <span className={cn('absolute bottom-0 left-0 size-3 border-b border-l', c)} />
      <span className={cn('absolute bottom-0 right-0 size-3 border-b border-r', c)} />
    </span>
  )
}

export function SectionHeading({
  index,
  kicker,
  title,
  description,
  className,
}: {
  index: string
  kicker: string
  title: string
  description?: string
  className?: string
}) {
  return (
    <div className={cn('flex flex-col gap-6', className)}>
      <Reveal>
        <div className="flex items-center gap-4">
          <TechLabel tone="blue">
            <span className="text-rose">{index}</span>
            <span className="h-px w-8 bg-electric/60" />
            {kicker}
          </TechLabel>
        </div>
      </Reveal>
      <h2 className="font-display text-balance text-4xl font-semibold uppercase leading-[0.95] tracking-tight text-chrome md:text-6xl lg:text-7xl">
        <SplitReveal text={title} />
      </h2>
      {description && (
        <Reveal delay={0.15}>
          <p className="max-w-xl text-pretty text-base leading-relaxed text-silver md:text-lg">{description}</p>
        </Reveal>
      )}
    </div>
  )
}

export function LiveClock({ className }: { className?: string }) {
  const [now, setNow] = useState<string>('--:--:--.--')
  useEffect(() => {
    const tick = () => {
      const d = new Date()
      const p = (n: number, l = 2) => String(n).padStart(l, '0')
      setNow(`${p(d.getUTCHours())}:${p(d.getUTCMinutes())}:${p(d.getUTCSeconds())}.${p(Math.floor(d.getUTCMilliseconds() / 10))}`)
    }
    tick()
    const t = setInterval(tick, 87)
    return () => clearInterval(t)
  }, [])
  return (
    <span className={cn('font-mono tabular-nums', className)} suppressHydrationWarning>
      {now} UTC
    </span>
  )
}
