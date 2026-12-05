'use client'

import { motion, useMotionValue, useReducedMotion, useSpring } from 'motion/react'
import { useRef, type ReactNode } from 'react'
import { cn } from '@/lib/utils'

export function Magnetic({
  children,
  strength = 0.35,
  className,
}: {
  children: ReactNode
  strength?: number
  className?: string
}) {
  const ref = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const sx = useSpring(x, { stiffness: 220, damping: 16, mass: 0.4 })
  const sy = useSpring(y, { stiffness: 220, damping: 16, mass: 0.4 })

  function onMove(e: React.PointerEvent<HTMLDivElement>) {
    if (reduce || e.pointerType !== 'mouse' || !ref.current) return
    const r = ref.current.getBoundingClientRect()
    x.set((e.clientX - (r.left + r.width / 2)) * strength)
    y.set((e.clientY - (r.top + r.height / 2)) * strength)
  }
  function reset() {
    x.set(0)
    y.set(0)
  }

  return (
    <motion.div
      ref={ref}
      onPointerMove={onMove}
      onPointerLeave={reset}
      style={{ x: sx, y: sy }}
      className={cn('inline-flex', className)}
    >
      {children}
    </motion.div>
  )
}

type ZkButtonProps = {
  children: ReactNode
  variant?: 'primary' | 'ghost'
  href?: string
  onClick?: () => void
  className?: string
  type?: 'button' | 'submit'
  ariaLabel?: string
}

export function ZkButton({ children, variant = 'primary', href, onClick, className, type = 'button', ariaLabel }: ZkButtonProps) {
  const base = cn(
    'group relative inline-flex h-12 items-center justify-center gap-3 overflow-hidden rounded-full px-7 font-mono text-xs font-medium uppercase tracking-[0.22em] transition-[transform,box-shadow,color] duration-300 active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-electric',
    variant === 'primary'
      ? 'bg-pearl text-jet shadow-[0_0_0_1px_rgba(245,243,239,0.4),0_12px_40px_-8px_rgba(22,139,255,0.6)] hover:shadow-[0_0_0_1px_rgba(245,243,239,0.6),0_18px_60px_-6px_rgba(22,139,255,0.85)]'
      : 'text-pearl shadow-[inset_0_0_0_1px_rgba(180,192,208,0.25)] hover:shadow-[inset_0_0_0_1px_rgba(22,139,255,0.8),0_0_30px_-6px_rgba(22,139,255,0.6)]',
    className,
  )
  const inner = (
    <>
      <span
        aria-hidden="true"
        className={cn(
          'pointer-events-none absolute inset-0 -translate-x-full transition-transform duration-700 ease-out group-hover:translate-x-full',
          variant === 'primary'
            ? 'bg-[linear-gradient(100deg,transparent_30%,rgba(22,139,255,0.35)_50%,transparent_70%)]'
            : 'bg-[linear-gradient(100deg,transparent_30%,rgba(255,46,136,0.25)_50%,transparent_70%)]',
        )}
      />
      <span className="relative flex items-center gap-3">{children}</span>
    </>
  )
  return (
    <Magnetic>
      {href ? (
        <a href={href} className={base} aria-label={ariaLabel}>
          {inner}
        </a>
      ) : (
        <button type={type} onClick={onClick} className={base} aria-label={ariaLabel}>
          {inner}
        </button>
      )}
    </Magnetic>
  )
}
