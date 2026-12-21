'use client'

import { AnimatePresence, motion } from 'framer-motion'
import { Volume2, VolumeX } from 'lucide-react'
import { useInvitation } from './invitation-provider'

const PETAL_COLORS = ['var(--gold)', 'var(--champagne)', '#c97b63', 'var(--ivory)']

const petals = Array.from({ length: 14 }, (_, i) => ({
  left: (i * 37 + 11) % 100,
  size: 8 + ((i * 7) % 8),
  duration: 16 + ((i * 5) % 12),
  delay: -((i * 2.3) % 18),
  drift: ((i % 2 ? 1 : -1) * (30 + ((i * 13) % 60))),
  spin: 240 + ((i * 47) % 300),
  color: PETAL_COLORS[i % PETAL_COLORS.length],
}))

export function FloatingPetals() {
  const { opened } = useInvitation()
  if (!opened) return null

  return (
    <div className="pointer-events-none fixed inset-0 z-30 overflow-hidden" aria-hidden="true">
      {petals.map((petal, i) => (
        <span
          key={i}
          className="animate-petal absolute top-0 block rounded-[80%_0_80%_0] opacity-0"
          style={
            {
              left: `${petal.left}%`,
              width: petal.size,
              height: petal.size * 1.3,
              background: petal.color,
              '--duration': `${petal.duration}s`,
              '--delay': `${petal.delay}s`,
              '--drift': `${petal.drift}px`,
              '--spin': `${petal.spin}deg`,
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  )
}

export function MusicToggle() {
  const { opened, muted, musicStarted, toggleMuted } = useInvitation()

  return (
    <AnimatePresence>
      {opened && musicStarted && (
        <motion.button
          type="button"
          onClick={toggleMuted}
          aria-pressed={muted}
          aria-label={muted ? 'Unmute background music' : 'Mute background music'}
          className="fixed bottom-5 right-5 z-40 flex size-12 items-center justify-center rounded-full border border-gold/70 bg-maroon/85 text-gold shadow-lg shadow-black/30 backdrop-blur-sm transition-colors hover:bg-gold hover:text-maroon focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.8 }}
          transition={{ duration: 0.5, delay: 0.8 }}
        >
          {muted ? <VolumeX className="size-5" aria-hidden="true" /> : <Volume2 className="size-5" aria-hidden="true" />}
          {!muted && (
            <span className="absolute inset-0 animate-ping rounded-full border border-gold/40 [animation-duration:2.4s]" aria-hidden="true" />
          )}
        </motion.button>
      )}
    </AnimatePresence>
  )
}
