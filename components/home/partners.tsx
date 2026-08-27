import { Reveal } from '@/components/reveal'

const partners = [
  'Meridian Group',
  'Sahel Logistics',
  'Lagos Industrial Park',
  'Kano Power',
  'Atlas Retail',
  'Delta Ports',
  'Zenith Campus',
  'Aegis Bank',
]

export function Partners() {
  return (
    <section className="px-4 py-14 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <Reveal className="text-center">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
            Trusted by forward-thinking organizations
          </p>
        </Reveal>

        <Reveal
          delay={100}
          className="relative mt-8 overflow-hidden"
        >
          <div
            className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-background to-transparent"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-background to-transparent"
            aria-hidden="true"
          />
          <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-6 sm:gap-x-14">
            {partners.map((partner) => (
              <span
                key={partner}
                className="text-lg font-semibold tracking-tight text-muted-foreground/70 transition-colors hover:text-foreground"
              >
                {partner}
              </span>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
