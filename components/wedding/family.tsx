import { weddingConfig } from '@/lib/wedding-config'
import { Alpana, OrnamentDivider, OrnateFrame } from './ornaments'
import { Reveal } from './reveal'

export function Family() {
  const { families } = weddingConfig
  const host = families.groomFamily

  return (
    <section aria-labelledby="family-title" className="bg-ivory bg-paper px-6 py-24 md:py-32">
      <Reveal className="mx-auto max-w-4xl">
        <OrnateFrame className="p-3">
          <div className="relative flex flex-col items-center gap-8 overflow-hidden px-6 py-16 text-center md:px-16 md:py-20">
            <div className="pointer-events-none absolute -top-28 left-1/2 size-56 -translate-x-1/2 text-gold/20" aria-hidden="true">
              <Alpana />
            </div>
            <div className="pointer-events-none absolute -bottom-28 left-1/2 size-56 -translate-x-1/2 text-gold/20" aria-hidden="true">
              <Alpana />
            </div>

            <p lang="bn" className="relative font-sans text-xl text-gold md:text-2xl">
              সবিনয় নিবেদন
            </p>
            <h2 id="family-title" className="relative text-balance font-serif text-4xl font-light text-wine md:text-6xl">
              An Invitation from the Groom&apos;s Family
            </h2>
            <OrnamentDivider />
            <p className="relative max-w-2xl text-pretty font-serif text-xl italic leading-relaxed text-muted-foreground md:text-2xl">
              {families.message}
            </p>

            <div className="relative flex flex-col items-center gap-3 pt-4">
              <span className="size-14 text-gold" aria-hidden="true">
                <Alpana rings={3} />
              </span>
              <p className="pt-2 font-serif text-sm uppercase tracking-[0.35em] text-wine/70">{host.label}</p>
              <p className="text-balance font-serif text-3xl text-wine md:text-4xl">{host.names[0]}</p>
              <p className="font-serif text-lg italic text-muted-foreground">{host.names[1]}</p>
            </div>

            <p lang="bn" className="relative pt-4 font-sans text-lg text-wine">
              আপনার সপরিবারে উপস্থিতি একান্ত কাম্য।
            </p>
          </div>
        </OrnateFrame>
      </Reveal>
    </section>
  )
}
