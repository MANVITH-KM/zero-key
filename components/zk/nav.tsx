'use client'

import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useState } from 'react'
import { cn } from '@/lib/utils'
import { Emblem } from './emblem'
import { Magnetic } from './magnetic'
import { LiveClock, StatusDot } from './primitives'

const LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'biometrics', label: 'Biometrics' },
  { id: 'command', label: 'Command Center' },
  { id: 'vault', label: 'Security Vault' },
  { id: 'activity', label: 'Activity' },
  { id: 'about', label: 'About' },
]

export function Nav() {
  const [active, setActive] = useState('home')
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id)
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    for (const l of LINKS) {
      const el = document.getElementById(l.id)
      if (el) io.observe(el)
    }
    return () => {
      window.removeEventListener('scroll', onScroll)
      io.disconnect()
    }
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div
        className={cn(
          'transition-[background,border-color,backdrop-filter] duration-500',
          scrolled ? 'border-b border-silver/10 bg-jet/70 backdrop-blur-xl' : 'border-b border-transparent',
        )}
      >
        <nav aria-label="Primary" className="zk-container flex h-16 items-center justify-between gap-6 md:h-20">
          <a href="#home" className="flex items-center gap-3" aria-label="ZERO KEY home">
            <Emblem glow className="size-8" />
            <span className="flex flex-col leading-none">
              <span className="font-display text-base font-semibold tracking-[0.18em] text-pearl">ZERO KEY</span>
              <span className="mt-1 font-mono text-[9px] uppercase tracking-[0.3em] text-slate">Identity OS 4.5</span>
            </span>
          </a>

          <ul className="hidden items-center gap-1 rounded-full border border-silver/10 bg-obsidian/60 p-1 backdrop-blur-md xl:flex">
            {LINKS.map((l) => (
              <li key={l.id}>
                <Magnetic strength={0.2}>
                  <a
                    href={`#${l.id}`}
                    aria-current={active === l.id ? 'page' : undefined}
                    className={cn(
                      'relative block rounded-full px-4 py-2 font-mono text-[10px] uppercase tracking-[0.2em] transition-colors',
                      active === l.id ? 'text-jet' : 'text-silver hover:text-pearl',
                    )}
                  >
                    {active === l.id && (
                      <motion.span
                        layoutId="nav-active"
                        className="absolute inset-0 rounded-full bg-pearl shadow-[0_0_24px_-4px_rgba(22,139,255,0.8)]"
                        transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      />
                    )}
                    <span className="relative">{l.label}</span>
                  </a>
                </Magnetic>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-4">
            <div className="hidden items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-slate lg:flex">
              <StatusDot />
              <LiveClock />
            </div>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              className="relative flex size-11 items-center justify-center rounded-full border border-silver/15 bg-obsidian/60 xl:hidden"
            >
              <span className="sr-only">{open ? 'Close menu' : 'Open menu'}</span>
              <span className="relative block h-3 w-5">
                <span className={cn('absolute left-0 top-0 h-px w-5 bg-pearl transition-transform duration-300', open && 'translate-y-1.5 rotate-45')} />
                <span className={cn('absolute bottom-0 left-0 h-px w-5 bg-pearl transition-transform duration-300', open && '-translate-y-1.5 -rotate-45')} />
              </span>
            </button>
          </div>
        </nav>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ clipPath: 'circle(0% at 100% 0%)' }}
            animate={{ clipPath: 'circle(150% at 100% 0%)' }}
            exit={{ clipPath: 'circle(0% at 100% 0%)' }}
            transition={{ duration: 0.6, ease: [0.7, 0, 0.2, 1] }}
            className="fixed inset-0 top-16 z-40 flex flex-col justify-between overflow-y-auto bg-jet/95 px-6 pb-10 pt-8 backdrop-blur-2xl md:top-20 xl:hidden"
          >
            <div className="absolute inset-0 -z-10 zk-grid-bg opacity-40" aria-hidden="true" />
            <ul className="flex flex-col">
              {LINKS.map((l, i) => (
                <motion.li
                  key={l.id}
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.15 + i * 0.05, duration: 0.5 }}
                  className="border-b border-silver/10"
                >
                  <a
                    href={`#${l.id}`}
                    onClick={() => setOpen(false)}
                    className="flex items-baseline justify-between gap-4 py-5"
                  >
                    <span
                      className={cn(
                        'font-display text-3xl font-semibold uppercase tracking-tight',
                        active === l.id ? 'text-energy' : 'text-pearl',
                      )}
                    >
                      {l.label}
                    </span>
                    <span className="font-mono text-[10px] tracking-[0.2em] text-slate">0{i + 1}</span>
                  </a>
                </motion.li>
              ))}
            </ul>
            <div className="mt-10 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-slate">
              <StatusDot />
              <LiveClock />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
