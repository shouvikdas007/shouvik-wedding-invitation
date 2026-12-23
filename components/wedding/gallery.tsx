'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react'
import { weddingConfig } from '@/lib/wedding-config'
import { cn } from '@/lib/utils'
import { SectionHeading } from './ornaments'
import { Reveal } from './reveal'

const layoutClasses = {
  feature: 'col-span-2 sm:col-span-4 sm:row-span-2',
  tall: 'row-span-2 sm:col-span-2 sm:row-span-3',
  square: 'row-span-2 sm:col-span-2',
  wide: 'col-span-2 sm:col-span-4',
} as const

const sizes = {
  feature: '(min-width: 1024px) 66vw, 100vw',
  tall: '(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 50vw',
  square: '(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 50vw',
  wide: '(min-width: 1024px) 66vw, 100vw',
} as const

export function Gallery() {
  const images = weddingConfig.gallery
  const [active, setActive] = useState<number | null>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  const triggerRef = useRef<HTMLButtonElement | null>(null)

  const close = useCallback(() => {
    setActive(null)
    triggerRef.current?.focus()
  }, [])
  const step = useCallback(
    (dir: 1 | -1) => setActive((i) => (i === null ? i : (i + dir + images.length) % images.length)),
    [images.length],
  )

  useEffect(() => {
    if (active === null) return
    closeRef.current?.focus()
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close()
      if (e.key === 'ArrowRight') step(1)
      if (e.key === 'ArrowLeft') step(-1)
    }
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = prevOverflow
    }
  }, [active, close, step])

  return (
    <section aria-labelledby="gallery-title" className="relative bg-maroon bg-arches px-4 py-16 sm:px-6 sm:py-20 lg:py-32">
      <div className="mx-auto flex max-w-7xl flex-col gap-10 sm:gap-12 lg:gap-14">
        <Reveal>
          <SectionHeading id="gallery-title" eyebrow="Moments" title="Our Story in Frames" bengali="স্মৃতির পাতা" tone="dark" />
        </Reveal>

        <ul className="grid auto-rows-[minmax(140px,40vw)] grid-flow-dense grid-cols-2 gap-3 sm:auto-rows-[minmax(180px,22vw)] sm:grid-cols-4 sm:gap-4 lg:auto-rows-[240px] lg:grid-cols-6">
          {images.map((image, i) => (
            <li key={image.src} className={cn(layoutClasses[image.layout])}>
              <Reveal delay={(i % 3) * 0.1} className="h-full">
                <button
                  type="button"
                  onClick={(e) => {
                    triggerRef.current = e.currentTarget
                    setActive(i)
                  }}
                  className="group relative block h-full w-full overflow-hidden rounded-sm border border-gold/30 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
                  aria-label={`View photo: ${image.alt}`}
                >
                  <Image
                    src={image.src}
                    alt=""
                    fill
                    sizes={sizes[image.layout]}
                    className="object-cover transition-transform duration-[1.4s] ease-out group-hover:scale-105"
                  />
                  <span className="absolute inset-0 bg-maroon/0 transition-colors duration-700 group-hover:bg-maroon/35" aria-hidden="true" />
                  <span
                    className="absolute inset-3 flex items-end justify-end rounded-sm border border-gold/0 p-3 opacity-0 transition-all duration-700 group-hover:border-gold/60 group-hover:opacity-100"
                    aria-hidden="true"
                  >
                    <Expand className="size-5 text-ivory" />
                  </span>
                </button>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>

      <AnimatePresence>
        {active !== null && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Photo viewer"
            className="fixed inset-0 z-[60] flex items-center justify-center bg-maroon/95 p-4 backdrop-blur-md md:p-12"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            onClick={close}
          >
            <motion.figure
              key={active}
              className="relative flex h-full w-full max-w-5xl flex-col items-center justify-center gap-4"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative h-[78vh] w-full">
                <Image src={images[active].src} alt={images[active].alt} fill sizes="100vw" className="object-contain" priority />
              </div>
              <figcaption className="text-center font-serif text-lg italic text-champagne">
                {images[active].alt}
                <span className="ml-3 font-sans text-sm not-italic text-gold">
                  {active + 1} / {images.length}
                </span>
              </figcaption>
            </motion.figure>

            <button
              ref={closeRef}
              type="button"
              onClick={close}
              aria-label="Close photo viewer"
              className="absolute right-4 top-4 flex size-11 items-center justify-center rounded-full border border-gold/60 text-gold transition-colors hover:bg-gold hover:text-maroon"
            >
              <X className="size-5" aria-hidden="true" />
            </button>
            {[
              { dir: -1 as const, label: 'Previous photo', Icon: ChevronLeft, pos: 'left-2 md:left-6' },
              { dir: 1 as const, label: 'Next photo', Icon: ChevronRight, pos: 'right-2 md:right-6' },
            ].map(({ dir, label, Icon, pos }) => (
              <button
                key={label}
                type="button"
                onClick={(e) => {
                  e.stopPropagation()
                  step(dir)
                }}
                aria-label={label}
                className={cn(
                  'absolute top-1/2 flex size-11 -translate-y-1/2 items-center justify-center rounded-full border border-gold/60 bg-maroon/60 text-gold transition-colors hover:bg-gold hover:text-maroon',
                  pos,
                )}
              >
                <Icon className="size-5" aria-hidden="true" />
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
