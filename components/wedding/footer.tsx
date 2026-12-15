import { weddingConfig, formattedEvent } from '@/lib/wedding-config'
import { Alpana, OrnamentDivider } from './ornaments'
import { Reveal } from './reveal'

export function Footer() {
  const { bride, groom, footer } = weddingConfig

  return (
    <footer className="relative overflow-hidden bg-maroon bg-arches px-6 py-24 text-center">
      <Reveal className="relative mx-auto flex max-w-2xl flex-col items-center gap-8">
        <div className="relative flex size-36 items-center justify-center text-gold md:size-44" aria-hidden="true">
          <div className="absolute inset-0 animate-slow-spin">
            <Alpana />
          </div>
          <span className="relative flex size-20 items-center justify-center rounded-full border border-gold/60 bg-maroon font-serif text-3xl italic text-gold md:size-24 md:text-4xl">
            {groom.initial}{' '}
            <span className="mx-1 text-xl text-champagne">&amp;</span>{' '}
            {bride.initial}
          </span>
        </div>
        <p className="text-balance font-serif text-3xl italic leading-snug text-ivory md:text-4xl">{footer.closingLine}</p>
        <OrnamentDivider />
        <p lang="bn" className="font-sans text-lg text-gold">
          {footer.greetingBengali}
        </p>
        <p className="font-serif text-sm uppercase tracking-[0.35em] text-champagne/80">
          {groom.name} &amp; {bride.name} &middot; {formattedEvent.longDate}
        </p>
      </Reveal>
    </footer>
  )
}
