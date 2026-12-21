'use client'

import { useEffect, useState } from 'react'
import { weddingConfig } from '@/lib/wedding-config'
import { Reveal } from './reveal'
import { SectionHeading } from './ornaments'

const target = new Date(weddingConfig.event.dateTime).getTime()

function getRemaining(now: number) {
  const diff = Math.max(0, target - now)
  return {
    days: Math.floor(diff / 86_400_000),
    hours: Math.floor((diff / 3_600_000) % 24),
    minutes: Math.floor((diff / 60_000) % 60),
    seconds: Math.floor((diff / 1000) % 60),
    done: diff === 0,
  }
}

export function Countdown() {
  const [now, setNow] = useState<number | null>(null)

  useEffect(() => {
    setNow(Date.now())
    const id = window.setInterval(() => setNow(Date.now()), 1000)
    return () => window.clearInterval(id)
  }, [])

  const remaining = now === null ? null : getRemaining(now)
  const units = [
    { label: 'Days', bengali: 'দিন', value: remaining?.days },
    { label: 'Hours', bengali: 'ঘণ্টা', value: remaining?.hours },
    { label: 'Minutes', bengali: 'মিনিট', value: remaining?.minutes },
    { label: 'Seconds', bengali: 'সেকেন্ড', value: remaining?.seconds },
  ]

  return (
    <section id="countdown" aria-labelledby="countdown-title" className="relative overflow-hidden bg-wine px-6 py-24 md:py-32">
      <div className="pointer-events-none absolute inset-0 bg-arches opacity-60" aria-hidden="true" />
      <div className="relative mx-auto flex max-w-5xl flex-col items-center gap-14">
        <Reveal>
          <SectionHeading id="countdown-title" eyebrow="Counting the moments" title="Until We Celebrate" bengali="শুভ মুহূর্তের অপেক্ষায়" tone="dark" />
        </Reveal>

        <Reveal delay={0.15} className="w-full">
          {remaining?.done ? (
            <p className="text-center font-serif text-3xl italic text-gold">The celebration has begun.</p>
          ) : (
            <ol className="grid grid-cols-2 gap-px overflow-hidden rounded-sm border border-gold/40 bg-gold/30 md:grid-cols-4">
              {units.map((unit) => (
                <li key={unit.label} className="flex flex-col items-center gap-2 bg-wine px-4 py-8 md:py-12">
                  <span className="font-serif text-6xl font-light tabular-nums text-gold md:text-8xl" aria-hidden={unit.value === undefined}>
                    {unit.value === undefined ? '--' : String(unit.value).padStart(2, '0')}
                  </span>
                  <span className="font-serif text-sm uppercase tracking-[0.35em] text-champagne">{unit.label}</span>
                  <span lang="bn" className="font-sans text-sm text-champagne/70">
                    {unit.bengali}
                  </span>
                </li>
              ))}
            </ol>
          )}
        </Reveal>
      </div>
    </section>
  )
}
