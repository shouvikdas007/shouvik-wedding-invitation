import { CalendarDays, Clock, MapPin, Navigation, Sparkles } from 'lucide-react'
import { weddingConfig, formattedEvent, mapLinks } from '@/lib/wedding-config'
import { OrnateFrame, SectionHeading } from './ornaments'
import { Reveal } from './reveal'

export function ReceptionDetails() {
  const { event, venue } = weddingConfig

  const details = [
    { icon: Sparkles, label: 'Event', value: event.title, sub: event.titleBengali, subLang: 'bn' },
    { icon: CalendarDays, label: 'Date', value: formattedEvent.longDate, sub: formattedEvent.day },
    { icon: Clock, label: 'Time', value: event.timeLabel },
  ]

  return (
    <section aria-labelledby="details-title" className="bg-champagne/60 px-6 py-24 md:py-32">
      <div className="mx-auto flex max-w-6xl flex-col gap-14">
        <Reveal>
          <SectionHeading id="details-title" eyebrow="The Evening" title="Reception Details" bengali="অনুষ্ঠানের বিবরণ" />
        </Reveal>

        <div className="grid gap-8 md:grid-cols-3">
          {details.map((detail, i) => (
            <Reveal key={detail.label} delay={i * 0.12}>
              <OrnateFrame className="h-full transition-transform duration-500 hover:-translate-y-1">
                <div className="flex h-full flex-col items-center gap-3 px-6 py-10 text-center">
                  <detail.icon className="size-6 text-gold" aria-hidden="true" />
                  <p className="font-serif text-sm uppercase tracking-[0.35em] text-wine/70">{detail.label}</p>
                  <p className="font-serif text-3xl text-wine">{detail.value}</p>
                  {detail.sub && (
                    <p lang={detail.subLang} className="font-sans text-base text-muted-foreground">
                      {detail.sub}
                    </p>
                  )}
                </div>
              </OrnateFrame>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.2}>
          <OrnateFrame tone="dark" className="bg-wine">
            <div className="flex flex-col items-center gap-6 px-6 py-12 text-center md:flex-row md:justify-between md:px-14 md:text-left">
              <div className="flex flex-col items-center gap-3 md:flex-row md:items-start md:gap-6">
                <MapPin className="size-7 shrink-0 text-gold" aria-hidden="true" />
                <div className="flex flex-col gap-2">
                  <p className="font-serif text-sm uppercase tracking-[0.35em] text-gold">Venue</p>
                  <p className="font-serif text-4xl text-ivory">{venue.name}</p>
                  <address className="font-sans text-base not-italic leading-relaxed text-champagne">
                    {venue.addressLines.map((line) => (
                      <span key={line} className="block">
                        {line}
                      </span>
                    ))}
                  </address>
                </div>
              </div>
              <a
                href={mapLinks.directions}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center gap-3 rounded-full bg-gold px-7 py-3 font-serif text-base uppercase tracking-[0.25em] text-maroon transition-all duration-500 hover:bg-ivory hover:shadow-lg hover:shadow-black/30 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
              >
                <Navigation className="size-4" aria-hidden="true" />
                Get Directions
                <span className="sr-only">(opens Google Maps in a new tab)</span>
              </a>
            </div>
          </OrnateFrame>
        </Reveal>
      </div>
    </section>
  )
}
