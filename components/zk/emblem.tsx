import { useId } from 'react'
import { cn } from '@/lib/utils'

export function Emblem({ className, glow = false }: { className?: string; glow?: boolean }) {
  const id = useId().replace(/:/g, '')
  return (
    <svg viewBox="0 0 64 64" className={cn('size-8', className)} aria-hidden="true" fill="none">
      <defs>
        <linearGradient id={`zk-e-${id}`} x1="8" y1="6" x2="56" y2="58" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#F5F3EF" />
          <stop offset="0.45" stopColor="#B4C0D0" />
          <stop offset="1" stopColor="#168BFF" />
        </linearGradient>
        <linearGradient id={`zk-k-${id}`} x1="20" y1="20" x2="46" y2="46" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#168BFF" />
          <stop offset="1" stopColor="#FF2E88" />
        </linearGradient>
        {glow && (
          <filter id={`zk-g-${id}`} x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="1.6" result="b" />
            <feMerge>
              <feMergeNode in="b" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        )}
      </defs>
      <g filter={glow ? `url(#zk-g-${id})` : undefined}>
        <path
          d="M32 3.5 56.7 17.75v28.5L32 60.5 7.3 46.25v-28.5L32 3.5Z"
          stroke={`url(#zk-e-${id})`}
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        <path d="M32 11 50.2 21.5v21L32 53 13.8 42.5v-21L32 11Z" stroke="#B4C0D0" strokeOpacity="0.25" strokeWidth="1" />
        <path
          d="M21 21.5h22L22.5 42.5H43"
          stroke={`url(#zk-k-${id})`}
          strokeWidth="4"
          strokeLinecap="square"
          strokeLinejoin="miter"
        />
        <path d="M36 42.5v4.5M40 42.5v3" stroke="#FF2E88" strokeWidth="2.4" strokeLinecap="square" />
        <circle cx="32" cy="32" r="1.8" fill="#F5F3EF" />
      </g>
    </svg>
  )
}
