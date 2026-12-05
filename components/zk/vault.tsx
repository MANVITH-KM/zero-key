'use client'

import { motion, useReducedMotion } from 'motion/react'
import { Lock, LockOpen } from 'lucide-react'
import { useState } from 'react'
import { cn } from '@/lib/utils'
import { ZkButton } from './magnetic'
import { Brackets, Reveal, SectionHeading, TechLabel } from './primitives'

const ITEMS = [
  { name: 'Passport · Digital twin', size: '2.4 MB' },
  { name: 'Recovery shards ×5', size: '640 KB' },
  { name: 'Wallet seed (sealed)', size: '1 KB' },
  { name: 'Medical record vault', size: '18.1 MB' },
]

export function Vault() {
  const [open, setOpen] = useState(false)
  const [busy, setBusy] = useState(false)
  const reduce = useReducedMotion()

  function toggle() {
    if (busy) return
    setBusy(true)
    setTimeout(() => {
      setOpen((v) => !v)
      setBusy(false)
    }, reduce ? 0 : 1400)
  }

  const tone = open ? '#FF2E88' : '#168BFF'

  return (
    <section id="vault" aria-labelledby="vault-title" className="relative scroll-mt-20 overflow-hidden py-24 md:py-36">
      <div aria-hidden="true" className="absolute left-1/2 top-1/2 size-[70rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(0,123,175,0.18),transparent)]" />
      <div className="zk-container relative grid grid-cols-1 items-center gap-16 lg:grid-cols-12">
        <div id="vault-title" className="flex flex-col gap-10 lg:col-span-5">
          <SectionHeading
            index="04"
            kicker="Security vault"
            title="Sealed by you. Only you."
            description="Your most sensitive artifacts live behind a lattice that only your living signature can turn."
          />
          <Reveal delay={0.2}>
            <div className="flex flex-col gap-6">
              <div className="flex items-center gap-4">
                <ZkButton onClick={toggle} ariaLabel={open ? 'Seal vault' : 'Unlock vault'}>
                  {open ? <Lock className="size-4" aria-hidden="true" /> : <LockOpen className="size-4" aria-hidden="true" />}
                  {busy ? (open ? 'Sealing…' : 'Unlocking…') : open ? 'Seal vault' : 'Unlock vault'}
                </ZkButton>
              </div>
              <p role="status" aria-live="polite" className="font-mono text-[10px] uppercase tracking-[0.24em] text-slate">
                Vault state ·{' '}
                <span className={open ? 'text-rose' : 'text-electric'}>{busy ? 'Rotating tumblers' : open ? 'Open · session 04:59' : 'Sealed · AES-512-Q'}</span>
              </p>
            </div>
          </Reveal>
        </div>

        <div className="relative lg:col-span-7">
          <div className="relative mx-auto aspect-square w-full max-w-[34rem]">
            {/* Outer frame */}
            <div className="absolute inset-0 rounded-full border border-silver/10 bg-[radial-gradient(circle_at_30%_25%,rgba(245,243,239,0.08),rgba(16,17,22,0.9)_55%)] shadow-[inset_0_2px_0_rgba(245,243,239,0.08),inset_0_-30px_60px_rgba(0,0,0,0.6),0_60px_120px_-40px_rgba(0,0,0,1)]" />
            {/* bolts */}
            {Array.from({ length: 12 }).map((_, i) => {
              const a = (i / 12) * Math.PI * 2
              return (
                <motion.span
                  key={i}
                  aria-hidden="true"
                  className="absolute size-3 rounded-full bg-[linear-gradient(135deg,#F5F3EF,#77818F)] shadow-[0_0_0_2px_rgba(5,5,5,0.8)]"
                  style={{ left: `${(50 + Math.cos(a) * 45).toFixed(3)}%`, top: `${(50 + Math.sin(a) * 45).toFixed(3)}%`, marginLeft: -6, marginTop: -6 }}
                  animate={{ x: open ? Math.round(Math.cos(a) * 10) : 0, y: open ? Math.round(Math.sin(a) * 10) : 0, opacity: open ? 0.4 : 1 }}
                  transition={{ duration: 0.6, delay: i * 0.03 }}
                />
              )
            })}

            {/* locking mechanism */}
            <motion.div
              className="absolute inset-[10%]"
              animate={{ rotate: busy ? (open ? -180 : 180) : open ? 90 : 0 }}
              transition={{ duration: reduce ? 0 : 1.4, ease: [0.7, 0, 0.2, 1] }}
              aria-hidden="true"
            >
              <svg viewBox="0 0 400 400" className="size-full">
                <defs>
                  <linearGradient id="vault-metal" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0" stopColor="#F5F3EF" stopOpacity="0.5" />
                    <stop offset="0.5" stopColor="#77818F" stopOpacity="0.2" />
                    <stop offset="1" stopColor="#B4C0D0" stopOpacity="0.4" />
                  </linearGradient>
                </defs>
                <circle cx="200" cy="200" r="190" fill="none" stroke="url(#vault-metal)" strokeWidth="10" />
                <circle cx="200" cy="200" r="172" fill="none" stroke="rgba(180,192,208,0.15)" strokeDasharray="3 9" />
                {Array.from({ length: 8 }).map((_, i) => (
                  <rect key={i} x="194" y="18" width="12" height="40" rx="3" fill="url(#vault-metal)" transform={`rotate(${i * 45} 200 200)`} />
                ))}
                {Array.from({ length: 60 }).map((_, i) => (
                  <line key={i} x1="200" y1="70" x2="200" y2={i % 5 === 0 ? 84 : 78} stroke={i % 15 === 0 ? tone : 'rgba(180,192,208,0.3)'} strokeWidth="1.2" transform={`rotate(${i * 6} 200 200)`} style={{ transition: 'stroke 0.6s' }} />
                ))}
              </svg>
            </motion.div>

            <motion.div
              className="absolute inset-[30%]"
              animate={{ rotate: busy ? (open ? 240 : -240) : 0 }}
              transition={{ duration: reduce ? 0 : 1.4, ease: [0.7, 0, 0.2, 1] }}
              aria-hidden="true"
            >
              <div className="absolute inset-0 rounded-full border border-silver/20 bg-[radial-gradient(circle_at_35%_30%,rgba(245,243,239,0.12),rgba(5,5,5,0.95)_70%)]" />
              {Array.from({ length: 3 }).map((_, i) => (
                <span key={i} className="absolute left-1/2 top-1/2 h-[46%] w-1.5 origin-top -translate-x-1/2 rounded-full bg-[linear-gradient(to_bottom,#B4C0D0,transparent)]" style={{ transform: `rotate(${i * 120}deg)` }} />
              ))}
            </motion.div>

            {/* energy ring */}
            <div
              className="absolute inset-[27%] rounded-full transition-[box-shadow,border-color] duration-700"
              style={{ border: `1px solid ${tone}`, boxShadow: `0 0 50px -4px ${tone}, inset 0 0 40px -10px ${tone}` }}
              aria-hidden="true"
            />
            <div className="absolute inset-[42%] flex items-center justify-center rounded-full bg-jet ring-1 ring-silver/20" aria-hidden="true">
              {open ? <LockOpen className="size-1/2 text-rose" /> : <Lock className="size-1/2 text-electric" />}
            </div>

            {/* encrypted particles */}
            <div className="pointer-events-none absolute inset-0 zk-spin" style={{ ['--zk-speed' as string]: '30s' }} aria-hidden="true">
              {Array.from({ length: 10 }).map((_, i) => (
                <span key={i} className="absolute font-mono text-[9px] text-electric/60" style={{ left: `${(50 + Math.cos(i) * 52).toFixed(3)}%`, top: `${(50 + Math.sin(i) * 52).toFixed(3)}%` }}>
                  {['0x9F', 'A7', '∆K', '3E', 'ZK', 'F0', '1C', '7B', 'Ω', 'D4'][i]}
                </span>
              ))}
            </div>

            <span className="absolute -left-2 top-[10%] hidden font-mono text-[9px] uppercase tracking-[0.22em] text-slate md:block">Tumbler A · 247°</span>
            <span className="absolute -right-2 bottom-[12%] hidden font-mono text-[9px] uppercase tracking-[0.22em] text-slate md:block">Lattice · Q-512</span>
          </div>

          {/* contents revealed */}
          <motion.div
            initial={false}
            animate={{ opacity: open ? 1 : 0, y: open ? 0 : 20, pointerEvents: open ? 'auto' : 'none' }}
            transition={{ duration: 0.6 }}
            className="zk-glass relative mx-auto mt-8 max-w-md rounded-2xl p-5 lg:absolute lg:-bottom-6 lg:right-0 lg:mt-0 lg:w-80"
            aria-hidden={!open}
          >
            <Brackets tone="rose" />
            <TechLabel tone="rose">Decrypted contents</TechLabel>
            <ul className="mt-4 flex flex-col">
              {ITEMS.map((it) => (
                <li key={it.name} className={cn('flex items-center justify-between gap-3 border-t border-silver/10 py-2.5 text-sm')}>
                  <span className="text-pearl">{it.name}</span>
                  <span className="font-mono text-[10px] text-slate">{it.size}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
