'use client'

import { AnimatePresence, motion } from 'motion/react'
import { AudioLines, Fingerprint, ScanFace } from 'lucide-react'
import { useState } from 'react'
import { cn } from '@/lib/utils'
import { FaceScanner } from './face-scanner'
import { FingerprintScanner } from './fingerprint-scanner'
import { FloatField } from './floating-objects'
import { Reveal, SectionHeading } from './primitives'
import { VoiceInterface } from './voice-orb'

const MODES = [
  { id: 'finger', label: 'Fingerprint', code: 'BIO-F', icon: Fingerprint },
  { id: 'face', label: 'Facial', code: 'BIO-V', icon: ScanFace },
  { id: 'voice', label: 'Voice', code: 'BIO-A', icon: AudioLines },
] as const

export function Biometrics() {
  const [mode, setMode] = useState<(typeof MODES)[number]['id']>('finger')

  return (
    <section id="biometrics" aria-labelledby="bio-title" className="relative scroll-mt-20 py-24 md:py-36">
      <FloatField
        items={[
          { kind: 'diamond', left: '90%', top: '10%', size: 48, depth: 1, speed: 13 },
          { kind: 'ring', left: '-3%', top: '48%', size: 140, depth: 0.7, speed: 30 },
          { kind: 'sphere', left: '86%', top: '78%', size: 80, depth: 1.3, tone: 'rose', speed: 19 },
        ]}
      />
      <div className="zk-container relative z-10 flex flex-col gap-14 md:gap-20">
        <div className="flex flex-col justify-between gap-10 lg:flex-row lg:items-end">
          <div id="bio-title">
            <SectionHeading
              index="02"
              kicker="Biometric lattice"
              title="You are the credential."
              description="Three independent signals — ridge, geometry and voice — fuse into a single living key that cannot be phished, guessed or leaked."
            />
          </div>
          <Reveal delay={0.2}>
            <div role="tablist" aria-label="Biometric mode" className="flex w-full gap-1 rounded-full border border-silver/10 bg-obsidian/70 p-1 sm:w-auto">
              {MODES.map((m) => {
                const Icon = m.icon
                const active = mode === m.id
                return (
                  <button
                    key={m.id}
                    role="tab"
                    id={`tab-${m.id}`}
                    aria-selected={active}
                    aria-controls={`panel-${m.id}`}
                    onClick={() => setMode(m.id)}
                    className={cn(
                      'relative flex min-h-11 flex-1 items-center justify-center gap-2 rounded-full px-4 py-2.5 font-mono text-[10px] uppercase tracking-[0.18em] transition-colors sm:flex-none sm:px-5',
                      active ? 'text-jet' : 'text-silver hover:text-pearl',
                    )}
                  >
                    {active && (
                      <motion.span layoutId="bio-tab" className="absolute inset-0 rounded-full bg-pearl" transition={{ type: 'spring', stiffness: 380, damping: 32 }} />
                    )}
                    <Icon className="relative size-4" aria-hidden="true" />
                    <span className="relative">{m.label}</span>
                  </button>
                )
              })}
            </div>
          </Reveal>
        </div>

        <div className="relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={mode}
              id={`panel-${mode}`}
              role="tabpanel"
              aria-labelledby={`tab-${mode}`}
              initial={{ opacity: 0, y: 24, filter: 'blur(10px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              exit={{ opacity: 0, y: -16, filter: 'blur(10px)' }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            >
              {mode === 'finger' && <FingerprintScanner />}
              {mode === 'face' && <FaceScanner />}
              {mode === 'voice' && <VoiceInterface />}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}
