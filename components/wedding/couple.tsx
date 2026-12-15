import Image from 'next/image'
import { weddingConfig } from '@/lib/wedding-config'
import { Alpana, SectionHeading } from './ornaments'
import { Reveal } from './reveal'

type Person = (typeof weddingConfig)['bride'] | (typeof weddingConfig)['groom']

function Portrait({ person, role }: { person: Person; role: string }) {
  return (
    <figure className="group flex flex-col items-center gap-6 text-center">
      <div className="relative">
        <div className="absolute -inset-3 rounded-t-full border border-gold/60 transition-transform duration-700 group-hover:scale-[1.02]" aria-hidden="true" />
        <div className="absolute -inset-6 rounded-t-full border border-gold/25" aria-hidden="true" />
        <div className="relative aspect-[3/4] w-64 overflow-hidden rounded-t-full bg-champagne sm:w-72 md:w-80">
          <Image
            src={person.image}
            alt={person.imageAlt}
            fill
            sizes="(min-width: 768px) 320px, 288px"
            className="object-cover transition-transform duration-[1.6s] ease-out group-hover:scale-105"
          />
        </div>
        <span className="absolute -bottom-7 left-1/2 size-14 -translate-x-1/2 rounded-full bg-ivory p-1 text-gold" aria-hidden="true">
          <Alpana rings={3} />
        </span>
      </div>
      <figcaption className="mt-6 flex max-w-sm flex-col items-center gap-2">
        <p className="font-serif text-sm uppercase tracking-[0.35em] text-wine/70">{role}</p>
        <h3 className="font-serif text-5xl text-wine">{person.fullName}</h3>
        <p lang="bn" className="font-sans text-lg text-gold">
          {person.nameBengali}
        </p>
        <p className="font-serif text-base italic text-muted-foreground">{person.parents}</p>
        <p className="mt-2 text-pretty font-sans text-base leading-relaxed text-maroon/85">{person.description}</p>
      </figcaption>
    </figure>
  )
}

export function Couple() {
  const { bride, groom } = weddingConfig

  return (
    <section aria-labelledby="couple-title" className="bg-ivory px-6 py-24 md:py-32">
      <div className="mx-auto flex max-w-6xl flex-col gap-20">
        <Reveal>
          <SectionHeading id="couple-title" eyebrow="The Couple" title="Two Souls, One Story" bengali="বর ও কনে" />
        </Reveal>
        <div className="flex flex-col items-center gap-20 md:flex-row md:items-start md:justify-center md:gap-10 lg:gap-20">
          <Reveal className="md:flex-1">
            <Portrait person={groom} role="The Groom" />
          </Reveal>
          <Reveal delay={0.15} className="flex items-center self-center">
            <span className="font-serif text-7xl italic text-gold md:text-8xl" aria-hidden="true">
              &amp;
            </span>
          </Reveal>
          <Reveal delay={0.3} className="md:flex-1">
            <Portrait person={bride} role="The Bride" />
          </Reveal>
        </div>
      </div>
    </section>
  )
}
