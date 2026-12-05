'use client'

import { AnimatePresence, motion } from 'motion/react'
import { ArrowUp, Mic, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { cn } from '@/lib/utils'
import { Magnetic } from './magnetic'
import { EnergyOrb, type OrbMode } from './voice-orb'

type Msg = { id: number; from: 'zero' | 'you'; text: string }

const QUICK = ['Show my security score', 'Lock the vault', 'Which devices are trusted?', 'How does ZERO KEY work?']

function reply(q: string) {
  const s = q.toLowerCase()
  if (s.includes('score')) return 'Your security score is 97 — top 0.3% of the network. One dormant tablet is the only thing holding you back.'
  if (s.includes('vault') || s.includes('lock')) return 'Vault sealed. Tumblers rotated and lattice re-keyed. Only your living signature can open it again.'
  if (s.includes('device')) return 'Three devices are trusted: Obsidian Phone, Carbon Laptop and Orbit Watch. Studio Tablet is dormant.'
  if (s.includes('how') || s.includes('work')) return 'Your fingerprint, face and voice fuse into a key that never leaves your device. Servers only ever see proofs — never secrets.'
  if (s.includes('hello') || s.includes('hi')) return 'Hello. I am ZERO, your identity co-pilot. Ask me about your devices, vault or security score.'
  return 'Understood. In this demonstration I can talk about your security score, vault, trusted devices, or how ZERO KEY works.'
}

const LABEL: Record<OrbMode, string> = { idle: 'Idle', listening: 'Listening', thinking: 'Thinking', speaking: 'Responding' }

export function ZeroAI() {
  const [open, setOpen] = useState(false)
  const [mode, setMode] = useState<OrbMode>('idle')
  const [input, setInput] = useState('')
  const [msgs, setMsgs] = useState<Msg[]>([
    { id: 0, from: 'zero', text: 'Identity confirmed. I am ZERO — how can I secure your day?' },
  ])
  const listRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  const timers = useRef<ReturnType<typeof setTimeout>[]>([])

  useEffect(() => () => timers.current.forEach(clearTimeout), [])
  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: 'smooth' })
  }, [msgs, mode])
  useEffect(() => {
    if (open) setTimeout(() => inputRef.current?.focus(), 350)
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  function send(text: string) {
    const t = text.trim()
    if (!t || mode === 'thinking') return
    setMsgs((m) => [...m, { id: Date.now(), from: 'you', text: t }])
    setInput('')
    setMode('thinking')
    timers.current.push(
      setTimeout(() => {
        setMode('speaking')
        setMsgs((m) => [...m, { id: Date.now() + 1, from: 'zero', text: reply(t) }])
      }, 1300),
    )
    timers.current.push(setTimeout(() => setMode('idle'), 3600))
  }

  function voice() {
    if (mode !== 'idle') return
    setMode('listening')
    timers.current.push(setTimeout(() => send('Show my security score'), 1800))
  }

  return (
    <>
      <div className="fixed bottom-5 right-5 z-[60] md:bottom-8 md:right-8">
        <Magnetic strength={0.3}>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="zero-ai-panel"
            className="group relative flex size-16 items-center justify-center rounded-full border border-silver/15 bg-obsidian/80 shadow-[0_20px_50px_-10px_rgba(22,139,255,0.6)] backdrop-blur-xl transition-transform active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-electric"
          >
            <span className="sr-only">{open ? 'Close ZERO AI assistant' : 'Open ZERO AI assistant'}</span>
            <span className="absolute inset-0 rounded-full border border-electric/40 zk-pulse-ring" aria-hidden="true" />
            {open ? <X className="size-5 text-pearl" aria-hidden="true" /> : <EnergyOrb mode="idle" className="size-14" />}
          </button>
        </Magnetic>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            id="zero-ai-panel"
            role="dialog"
            aria-label="ZERO AI assistant"
            initial={{ opacity: 0, y: 30, scale: 0.94, filter: 'blur(10px)' }}
            animate={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
            exit={{ opacity: 0, y: 20, scale: 0.96, filter: 'blur(10px)' }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-x-3 bottom-24 z-[60] flex max-h-[min(42rem,calc(100svh-8rem))] origin-bottom-right flex-col overflow-hidden rounded-3xl border border-silver/15 bg-obsidian/90 shadow-[0_40px_100px_-20px_rgba(0,0,0,1),0_0_60px_-20px_rgba(22,139,255,0.5)] backdrop-blur-2xl sm:inset-x-auto sm:right-5 sm:w-[24rem] md:bottom-28 md:right-8"
          >
            <div className="relative flex items-center gap-4 border-b border-silver/10 p-4">
              <EnergyOrb mode={mode} className="size-16 shrink-0" />
              <div className="flex flex-col gap-1">
                <p className="font-display text-lg font-semibold tracking-wide text-pearl">ZERO AI</p>
                <p className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.22em]" aria-live="polite">
                  <span className={cn('size-1.5 rounded-full', mode === 'idle' ? 'bg-slate' : mode === 'speaking' ? 'bg-rose' : 'bg-electric zk-blink')} />
                  <span className={mode === 'idle' ? 'text-slate' : 'text-electric'}>{LABEL[mode]}</span>
                </p>
              </div>
            </div>

            <div ref={listRef} className="flex flex-1 flex-col gap-3 overflow-y-auto p-4" aria-live="polite">
              {msgs.map((m) => (
                <motion.div
                  key={m.id}
                  initial={{ opacity: 0, y: 10, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  className={cn(
                    'max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed',
                    m.from === 'you'
                      ? 'self-end rounded-br-md bg-pearl text-jet'
                      : 'self-start rounded-bl-md border border-silver/10 bg-carbon text-silver',
                  )}
                >
                  {m.text}
                </motion.div>
              ))}
              {mode === 'thinking' && (
                <div className="flex gap-1.5 self-start rounded-2xl rounded-bl-md border border-silver/10 bg-carbon px-4 py-4" aria-label="ZERO is typing">
                  {[0, 1, 2].map((i) => (
                    <span key={i} className="size-1.5 rounded-full bg-electric zk-blink" style={{ animationDelay: `${i * 0.2}s` }} />
                  ))}
                </div>
              )}
              {mode === 'listening' && (
                <div className="flex h-8 items-center gap-1 self-end" aria-label="Listening">
                  {Array.from({ length: 14 }).map((_, i) => (
                    <span key={i} className="w-1 rounded-full bg-electric" style={{ height: `${30 + Math.abs(Math.sin(i)) * 70}%`, animation: `zk-blink ${0.5 + (i % 4) * 0.15}s ease-in-out infinite` }} />
                  ))}
                </div>
              )}
            </div>

            <div className="flex gap-2 overflow-x-auto px-4 pb-3 [scrollbar-width:none]">
              {QUICK.map((q) => (
                <button
                  key={q}
                  type="button"
                  onClick={() => send(q)}
                  className="shrink-0 rounded-full border border-silver/15 px-3 py-2 font-mono text-[10px] uppercase tracking-[0.12em] text-silver transition-colors hover:border-electric/60 hover:text-pearl"
                >
                  {q}
                </button>
              ))}
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault()
                send(input)
              }}
              className="flex items-center gap-2 border-t border-silver/10 p-3"
            >
              <button
                type="button"
                onClick={voice}
                aria-label="Voice command demo"
                className={cn('flex size-11 shrink-0 items-center justify-center rounded-full border transition-colors', mode === 'listening' ? 'border-electric bg-electric/15 text-electric' : 'border-silver/15 text-silver hover:text-pearl')}
              >
                <Mic className="size-4" aria-hidden="true" />
              </button>
              <label htmlFor="zero-input" className="sr-only">
                Message ZERO
              </label>
              <input
                id="zero-input"
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && (e.nativeEvent.isComposing || e.keyCode === 229)) e.preventDefault()
                }}
                placeholder="Ask ZERO anything…"
                className="h-11 min-w-0 flex-1 rounded-full bg-carbon px-4 text-sm text-pearl placeholder:text-slate focus:outline-none focus-visible:ring-1 focus-visible:ring-electric"
              />
              <button
                type="submit"
                aria-label="Send"
                className="flex size-11 shrink-0 items-center justify-center rounded-full bg-pearl text-jet transition-transform active:scale-95 disabled:opacity-40"
                disabled={!input.trim()}
              >
                <ArrowUp className="size-4" aria-hidden="true" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
