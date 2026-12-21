import { weddingConfig } from '@/lib/wedding-config'
import { Alpana, OrnamentDivider } from './ornaments'
import { Reveal } from './reveal'

export function Celebration() {
  const { celebration } = weddingConfig

  return (
    <section aria-labelledby="celebration-title" className="relative overflow-hidden bg-ivory bg-paper px-6 py-24 md:py-36">
      <div className="pointer-events-none absolute -left-32 top-1/2 size-80 -translate-y-1/2 text-gold/25 md:-left-24 md:size-[28rem]" aria-hidden="true">
        <Alpana />
      </div>
      <div className="pointer-events-none absolute -right-32 top-1/2 size-80 -translate-y-1/2 text-gold/25 md:-right-24 md:size-[28rem]" aria-hidden="true">
        <Alpana />
      </div>

      <div className="relative mx-auto flex max-w-3xl flex-col items-center gap-8 text-center">
        <Reveal>
          <span className="mx-auto block size-16 text-gold">
            <Alpana rings={3} />
          </span>
        </Reveal>
        <Reveal delay={0.1}>
          <h2 id="celebration-title" lang="bn" className="text-balance font-sans text-4xl font-semibold leading-snug text-wine md:text-6xl">
            {celebration.heading}
          </h2>
          <p className="mt-3 font-serif text-lg italic text-wine/70 md:text-xl">{celebration.headingTranslation}</p>
        </Reveal>
        <Reveal delay={0.2}>
          <OrnamentDivider />
        </Reveal>
        <Reveal delay={0.3}>
          <p lang="bn" className="text-pretty font-sans text-lg leading-loose text-maroon md:text-xl">
            {celebration.messageBengali}
          </p>
        </Reveal>
        <Reveal delay={0.4}>
          <p className="text-pretty font-serif text-xl italic leading-relaxed text-muted-foreground md:text-2xl">
            {celebration.messageEnglish}
          </p>
        </Reveal>
      </div>
    </section>
  )
}
