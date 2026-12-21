'use client'

import { motion } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import { weddingConfig, formattedEvent } from '@/lib/wedding-config'
import { Alpana, OrnamentDivider } from './ornaments'
import { useInvitation } from './invitation-provider'

const ease = [0.22, 1, 0.36, 1] as const

export function Hero() {
  const { opened } = useInvitation()
  const { bride, groom, intro, venue, event } = weddingConfig

  const item = (delay: number) => ({
    initial: { opacity: 0, y: 24, filter: 'blur(6px)' },
    animate: opened ? { opacity: 1, y: 0, filter: 'blur(0px)' } : undefined,
    transition: { duration: 1.2, delay, ease },
  })

  return (
    <section
      aria-labelledby="hero-title"
      className="relative flex min-h-svh flex-col items-center justify-center overflow-hidden bg-maroon bg-arches px-6 py-24 text-ivory"
    >
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_45%,var(--wine)_0%,transparent_68%)]"
        aria-hidden="true"
      />
      <motion.div
        className="pointer-events-none absolute left-1/2 top-1/2 size-[min(140vw,900px)] -translate-x-1/2 -translate-y-1/2 text-gold/10"
        initial={{ opacity: 0, scale: 0.85 }}
        animate={opened ? { opacity: 1, scale: 1 } : undefined}
        transition={{ duration: 2.4, ease }}
        aria-hidden="true"
      >
        <div className="h-full w-full animate-slow-spin">
          <Alpana />
        </div>
      </motion.div>

      <div className="pointer-events-none absolute inset-3 rounded-sm border border-gold/40 md:inset-6" aria-hidden="true">
        <div className="absolute inset-1.5 rounded-sm border border-gold/20" />
        {['left-0 top-0 -translate-x-1/2 -translate-y-1/2', 'right-0 top-0 translate-x-1/2 -translate-y-1/2', 'bottom-0 left-0 -translate-x-1/2 translate-y-1/2', 'bottom-0 right-0 translate-x-1/2 translate-y-1/2'].map(
          (pos) => (
            <span key={pos} className={`absolute size-10 rounded-full bg-maroon p-1 text-gold md:size-14 ${pos}`}>
              <Alpana rings={3} />
            </span>
          ),
        )}
      </div>

      <div className="relative flex max-w-4xl flex-col items-center gap-6 text-center md:gap-8">
        <motion.p {...item(0.1)} lang="bn" className="font-sans text-2xl text-gold md:text-3xl">
          {intro.blessing}
        </motion.p>

        <motion.p {...item(0.3)} className="max-w-xl text-pretty font-serif text-lg italic leading-relaxed text-champagne md:text-2xl">
          {intro.invitationLine}
        </motion.p>

        <h1 id="hero-title" className="flex flex-col items-center gap-1 font-serif font-light leading-none md:gap-2">
          <motion.span {...item(0.55)} className="text-gold-sheen animate-sheen text-7xl sm:text-8xl md:text-[9rem]">
            {groom.name}
          </motion.span>
          <motion.span {...item(0.75)} className="font-serif text-4xl italic text-gold md:text-6xl">
            &amp;
          </motion.span>
          <motion.span {...item(0.95)} className="text-gold-sheen animate-sheen text-7xl sm:text-8xl md:text-[9rem]">
            {bride.name}
          </motion.span>
        </h1>

        <motion.p {...item(1.1)} lang="bn" className="font-sans text-lg text-champagne/90 md:text-xl">
          {groom.nameBengali} ও {bride.nameBengali}
        </motion.p>

        <motion.div {...item(1.3)} className="flex flex-col items-center gap-5">
          <OrnamentDivider />
          <p className="font-serif text-sm uppercase tracking-[0.4em] text-gold">{event.title}</p>
          <div className="flex items-center gap-4 font-serif text-ivory md:gap-8">
            <span className="w-24 border-y border-gold/50 py-2 text-sm uppercase tracking-[0.25em] md:w-32 md:text-base">
              {formattedEvent.day}
            </span>
            <span className="flex flex-col items-center leading-none">
              <span className="text-xs uppercase tracking-[0.3em] text-champagne">{formattedEvent.month}</span>
              <span className="text-6xl text-gold md:text-7xl">{formattedEvent.dayNumber}</span>
              <span className="text-xs tracking-[0.3em] text-champagne">{formattedEvent.year}</span>
            </span>
            <span className="w-24 border-y border-gold/50 py-2 text-sm uppercase tracking-[0.25em] md:w-32 md:text-base">
              {event.timeLabel.split(' ')[0]} {event.timeLabel.split(' ')[1]}
            </span>
          </div>
          <p className="font-serif text-xl italic text-champagne md:text-2xl">{venue.heroName}</p>
        </motion.div>
      </div>

      <motion.a
        href="#countdown"
        className="absolute bottom-8 flex flex-col items-center gap-1 font-serif text-xs uppercase tracking-[0.35em] text-gold/80 transition-colors hover:text-gold"
        initial={{ opacity: 0 }}
        animate={opened ? { opacity: 1, y: [0, 6, 0] } : undefined}
        transition={{ opacity: { delay: 2, duration: 1 }, y: { delay: 2, duration: 2.4, repeat: Infinity } }}
      >
        Scroll
        <ChevronDown className="size-4" aria-hidden="true" />
      </motion.a>
    </section>
  )
}
