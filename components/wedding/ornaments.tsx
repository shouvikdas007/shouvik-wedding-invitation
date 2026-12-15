import { cn } from '@/lib/utils'

interface AlpanaProps {
  className?: string
  rings?: number
}

/** Alpana-inspired mandala built from concentric petal rings, drawn in currentColor. */
export function Alpana({ className, rings = 4 }: AlpanaProps) {
  const ringSpecs = [
    { count: 8, radius: 18, rx: 4, ry: 9 },
    { count: 12, radius: 36, rx: 5, ry: 12 },
    { count: 16, radius: 58, rx: 5.5, ry: 14 },
    { count: 24, radius: 80, rx: 4.5, ry: 11 },
  ].slice(0, rings)

  return (
    <svg viewBox="0 0 200 200" className={cn('h-full w-full', className)} aria-hidden="true" fill="none">
      <g stroke="currentColor" strokeWidth="0.8">
        <circle cx="100" cy="100" r="6" fill="currentColor" fillOpacity="0.5" />
        <circle cx="100" cy="100" r="10" />
        {ringSpecs.map((ring, ringIndex) => (
          <g key={ringIndex}>
            {Array.from({ length: ring.count }).map((_, i) => {
              const angle = (360 / ring.count) * i + (ringIndex % 2 ? 180 / ring.count : 0)
              return (
                <g key={i} transform={`rotate(${angle} 100 100)`}>
                  <ellipse cx="100" cy={100 - ring.radius} rx={ring.rx} ry={ring.ry} />
                  <circle cx="100" cy={100 - ring.radius - ring.ry - 3} r="1.1" fill="currentColor" />
                </g>
              )
            })}
            <circle cx="100" cy="100" r={ring.radius + ring.ry + 6} strokeOpacity="0.5" strokeDasharray="1 3" />
          </g>
        ))}
      </g>
    </svg>
  )
}

/** Horizontal gold divider with a small lotus-bud centre. */
export function OrnamentDivider({ className }: { className?: string }) {
  return (
    <div className={cn('flex items-center justify-center gap-3 text-gold', className)} aria-hidden="true">
      <span className="h-px w-12 bg-gradient-to-r from-transparent to-gold md:w-20" />
      <svg viewBox="0 0 40 20" className="h-4 w-8" fill="none" stroke="currentColor" strokeWidth="1">
        <path d="M20 2c3 4 3 12 0 16-3-4-3-12 0-16Z" fill="currentColor" fillOpacity="0.25" />
        <path d="M20 18c-4-1-9-4-11-9 5 0 9 3 11 9Zm0 0c4-1 9-4 11-9-5 0-9 3-11 9Z" />
        <circle cx="4" cy="10" r="1.2" fill="currentColor" />
        <circle cx="36" cy="10" r="1.2" fill="currentColor" />
      </svg>
      <span className="h-px w-12 bg-gradient-to-l from-transparent to-gold md:w-20" />
    </div>
  )
}

/** Double-ruled gold frame with corner alpana medallions. */
export function OrnateFrame({
  children,
  className,
  tone = 'light',
}: {
  children: React.ReactNode
  className?: string
  tone?: 'light' | 'dark'
}) {
  return (
    <div
      className={cn(
        'relative rounded-sm border border-gold/70 p-2',
        tone === 'dark' ? 'bg-maroon/40' : 'bg-ivory',
        className,
      )}
    >
      <div className="relative h-full rounded-sm border border-gold/40">
        {(['-left-3 -top-3', '-right-3 -top-3', '-bottom-3 -left-3', '-bottom-3 -right-3'] as const).map((pos) => (
          <span
            key={pos}
            className={cn(
              'absolute size-6 rounded-full p-0.5 text-gold',
              pos,
              tone === 'dark' ? 'bg-wine' : 'bg-ivory',
            )}
            aria-hidden="true"
          >
            <Alpana rings={2} />
          </span>
        ))}
        {children}
      </div>
    </div>
  )
}

interface SectionHeadingProps {
  eyebrow?: string
  title: string
  bengali?: string
  tone?: 'light' | 'dark'
  className?: string
  id?: string
}

export function SectionHeading({ eyebrow, title, bengali, tone = 'light', className, id }: SectionHeadingProps) {
  return (
    <div className={cn('flex flex-col items-center gap-4 text-center', className)}>
      {eyebrow && (
        <p className={cn('font-serif text-sm uppercase tracking-[0.35em]', tone === 'dark' ? 'text-gold' : 'text-wine/80')}>
          {eyebrow}
        </p>
      )}
      <h2
        id={id}
        className={cn(
          'text-balance font-serif text-4xl font-light leading-tight md:text-6xl',
          tone === 'dark' ? 'text-ivory' : 'text-wine',
        )}
      >
        {title}
      </h2>
      {bengali && (
        <p lang="bn" className={cn('font-sans text-lg', tone === 'dark' ? 'text-champagne' : 'text-wine/80')}>
          {bengali}
        </p>
      )}
      <OrnamentDivider />
    </div>
  )
}
