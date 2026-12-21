'use client'

import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { weddingConfig, formattedEvent } from '@/lib/wedding-config'
import { Alpana } from './ornaments'
import { useInvitation } from './invitation-provider'

const ease = [0.65, 0, 0.35, 1] as const

export function EnvelopeIntro() {
  const { opened, openInvitation } = useInvitation()
  const [opening, setOpening] = useState(false)
  const reduceMotion = useReducedMotion()
  const { bride, groom, intro } = weddingConfig

  function handleOpen() {
    if (opening) return
    setOpening(true)
    // Audio must start inside the click gesture; the reveal waits for the envelope animation.
    window.setTimeout(openInvitation, reduceMotion ? 0 : 2600)
  }

  return (
    <AnimatePresence>
      {!opened && (
        <motion.div
          key="envelope"
          role="dialog"
          aria-modal="true"
          aria-labelledby="envelope-title"
          className="fixed inset-0 z-50 flex flex-col items-center justify-center gap-10 overflow-hidden bg-maroon bg-arches px-6 py-10"
          exit={{ opacity: 0, scale: 1.06, filter: 'blur(6px)' }}
          transition={{ duration: 1.1, ease }}
        >
          <div
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,color-mix(in_oklab,var(--wine)_85%,transparent)_0%,transparent_70%)]"
            aria-hidden="true"
          />
          <div className="pointer-events-none absolute -left-40 -top-40 size-96 text-gold/10 animate-slow-spin" aria-hidden="true">
            <Alpana />
          </div>
          <div className="pointer-events-none absolute -bottom-40 -right-40 size-96 text-gold/10 animate-slow-spin" aria-hidden="true">
            <Alpana />
          </div>

          <motion.div
            className="relative flex flex-col items-center gap-3 text-center"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: opening ? 0 : 1, y: opening ? -12 : 0 }}
            transition={{ duration: 1, ease }}
          >
            <h1 id="envelope-title" lang="bn" className="text-gold-sheen animate-sheen font-sans text-5xl font-semibold leading-tight md:text-7xl">
              {intro.blessing}
            </h1>
            <p className="font-serif text-lg italic text-champagne md:text-xl">
              {groom.name} &amp; {bride.name} &middot; {formattedEvent.longDate}
            </p>
          </motion.div>

          <Envelope opening={opening} />

          <motion.button
            type="button"
            onClick={handleOpen}
            disabled={opening}
            className="group relative flex items-center gap-3 rounded-full border border-gold px-8 py-3 font-serif text-lg uppercase tracking-[0.3em] text-gold transition-colors duration-500 hover:bg-gold hover:text-maroon focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold disabled:pointer-events-none"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: opening ? 0 : 1, y: 0 }}
            transition={{ duration: 0.8, delay: opening ? 0 : 0.6, ease }}
          >
            Open Invitation
          </motion.button>
          <p className="sr-only" aria-live="polite">
            {opening ? 'Opening the invitation' : ''}
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

function Envelope({ opening }: { opening: boolean }) {
  const { bride, groom } = weddingConfig

  return (
    <motion.div
      className="relative aspect-[3/2] w-[min(86vw,440px)] [perspective:1400px]"
      initial={{ opacity: 0, y: 30, scale: 0.96 }}
      animate={{ opacity: 1, y: opening ? 60 : 0, scale: 1 }}
      transition={{ duration: 1.1, ease, delay: opening ? 1 : 0.2 }}
      aria-hidden="true"
    >
      <div className="absolute inset-0 rounded-md border border-gold/60 bg-wine shadow-2xl shadow-black/50" />

      <motion.div
        className="absolute inset-x-4 top-3 bottom-3 z-10 flex flex-col items-center justify-center gap-1 rounded-sm border border-gold/60 bg-ivory p-4 text-center"
        animate={{ y: opening ? '-58%' : 0 }}
        transition={{ duration: 1.1, delay: opening ? 1.1 : 0, ease }}
      >
        <motion.div
          className="flex flex-col items-center gap-1"
          initial={{ opacity: 0 }}
          animate={{ opacity: opening ? 1 : 0 }}
          transition={{ duration: 0.8, delay: opening ? 1.2 : 0, ease }}
        >
          <span className="font-serif text-xs uppercase tracking-[0.35em] text-wine/70">The Wedding Reception of</span>
          <span className="font-serif text-3xl italic text-wine">
            {groom.name} &amp; {bride.name}
          </span>
          <span className="mt-1 size-8 text-gold">
            <Alpana rings={3} />
          </span>
        </motion.div>
      </motion.div>

      <div
        className="absolute inset-0 z-20 rounded-md border border-gold/40 bg-wine [clip-path:polygon(0_28%,50%_64%,100%_28%,100%_100%,0_100%)]"
        style={{ backgroundImage: 'linear-gradient(180deg, color-mix(in oklab, var(--wine) 92%, var(--maroon)), var(--wine))' }}
      />
      <div className="absolute inset-x-0 bottom-4 z-20 flex justify-center">
        <span className="whitespace-nowrap font-serif text-[clamp(0.625rem,2.5vw,0.75rem)] uppercase tracking-[clamp(0.12em,1vw,0.4em)] text-gold/70">
          With love
        </span>
      </div>

      <motion.div
        className="absolute inset-x-0 top-0 z-30 h-[66%] origin-top [transform-style:preserve-3d]"
        animate={opening ? { rotateX: 180, zIndex: [30, 30, 5] } : { rotateX: 0, zIndex: 30 }}
        transition={{ duration: 1, delay: opening ? 0.45 : 0, ease, zIndex: { duration: 1, delay: 0.45, times: [0, 0.5, 0.51] } }}
      >
        <div
          className="h-full w-full rounded-t-md bg-wine [clip-path:polygon(0_0,100%_0,50%_96%)] [backface-visibility:hidden]"
          style={{ backgroundImage: 'linear-gradient(180deg, color-mix(in oklab, var(--wine) 80%, var(--gold) 6%), var(--wine))' }}
        />
      </motion.div>

      <motion.div
        className="absolute left-1/2 top-[63%] z-40 -translate-x-1/2 -translate-y-1/2"
        animate={opening ? { scale: [1, 1.15, 0.6], opacity: [1, 1, 0], rotate: -18 } : { scale: [1, 1.04, 1] }}
        transition={opening ? { duration: 0.6, ease } : { duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
      >
        <WaxSeal initials={`${groom.initial}${bride.initial}`} />
      </motion.div>
    </motion.div>
  )
}

function WaxSeal({ initials }: { initials: string }) {
  return (
    <div
      className="relative flex size-24 items-center justify-center rounded-full shadow-lg shadow-black/40 md:size-28"
      style={{
        background:
          'radial-gradient(circle at 32% 28%, #f3e3b6 0%, #c5a15b 38%, #8f6d2e 78%, #6b4f1e 100%)',
      }}
    >
      <div className="absolute inset-1.5 rounded-full border border-maroon/30" />
      <div className="absolute inset-2 text-maroon/45">
        <Alpana rings={3} />
      </div>
      <span lang="bn" className="relative font-sans text-xl font-semibold text-maroon/80 [text-shadow:0_1px_0_rgba(255,248,237,0.4)]">
        শুভারম্ভ
      </span>
      <span className="sr-only">{initials}</span>
    </div>
  )
}
