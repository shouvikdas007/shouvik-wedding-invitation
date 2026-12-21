import { MapPin, Navigation } from 'lucide-react'
import { weddingConfig, mapLinks } from '@/lib/wedding-config'
import { SectionHeading } from './ornaments'
import { Reveal } from './reveal'

export function LocationRsvp() {
  const { venue } = weddingConfig

  return (
    <section id="location" aria-labelledby="location-title" className="bg-champagne/60 px-4 py-20 sm:px-6 md:py-28">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-10 md:gap-14">
        <Reveal>
          <SectionHeading id="location-title" eyebrow="Find Your Way" title="Location" bengali="ঠিকানা" />
        </Reveal>

        <Reveal>
          <div className="flex w-full flex-col overflow-hidden rounded-sm border border-gold/60 bg-wine">
            <div className="relative h-[45vh] min-h-72 sm:h-[55vh] lg:h-[65vh]">
              <iframe
                title={`Map showing ${venue.name}`}
                src={mapLinks.embed}
                className="absolute inset-0 h-full w-full border-0 grayscale-[35%] sepia-[25%]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
            <div className="flex flex-col gap-5 p-5 sm:p-6 md:flex-row md:items-center md:justify-between md:p-8">
              <div className="flex items-start gap-3">
                <MapPin className="mt-1 size-5 shrink-0 text-gold" aria-hidden="true" />
                <div>
                  <p className="font-serif text-2xl text-ivory">{venue.name}</p>
                  <address className="font-sans text-sm not-italic leading-relaxed text-champagne">
                    {venue.addressLines.join(', ')}
                  </address>
                </div>
              </div>
              <a
                href={mapLinks.directions}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full shrink-0 items-center justify-center gap-2 rounded-full border border-gold px-6 py-3 font-serif text-sm uppercase tracking-[0.25em] text-gold transition-colors duration-500 hover:bg-gold hover:text-maroon focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold sm:w-auto"
              >
                <Navigation className="size-4" aria-hidden="true" />
                Navigate
                <span className="sr-only">(opens Google Maps in a new tab)</span>
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
