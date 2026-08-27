import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { SectionHeading } from '@/components/section-heading'
import { Reveal } from '@/components/reveal'
import { Button } from '@/components/ui/button'
import { services } from '@/lib/content'

export function ServicesPreview() {
  return (
    <section id="services" className="px-4 py-20 sm:px-6 sm:py-28 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="What We Do"
          title="A complete autonomous security platform"
          description="From patrol robots to a unified command center, every layer works together to keep your operations protected."
        />

        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service, i) => {
            const Icon = service.icon
            const featured = i === 0
            return (
              <Reveal
                key={service.slug}
                delay={(i % 3) * 90}
                className={featured ? 'lg:row-span-2' : ''}
              >
                <div className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card p-7 transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-2xl hover:shadow-primary/10">
                  <div
                    className="pointer-events-none absolute -right-16 -top-16 size-40 rounded-full bg-primary/10 opacity-0 blur-2xl transition-opacity duration-300 group-hover:opacity-100"
                    aria-hidden="true"
                  />
                  <span className="inline-flex size-12 items-center justify-center rounded-xl border border-primary/25 bg-primary/10 text-primary transition-transform duration-300 group-hover:scale-110">
                    <Icon className="size-6" />
                  </span>
                  <h3 className="mt-6 text-xl font-semibold text-foreground">
                    {service.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    {service.summary}
                  </p>
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {service.features.map((feature) => (
                      <li
                        key={feature}
                        className="rounded-full border border-border bg-secondary px-3 py-1 text-xs text-secondary-foreground"
                      >
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <Link
                    href="/services"
                    className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-primary transition-colors hover:text-primary/80"
                  >
                    Learn more
                    <ArrowUpRight className="size-4" />
                  </Link>
                </div>
              </Reveal>
            )
          })}
        </div>

        <Reveal className="mt-12 text-center">
          <Button
            size="lg"
            variant="outline"
            nativeButton={false}
            render={<Link href="/services" />}
            className="gap-2 rounded-full px-7"
          >
            View all services
            <ArrowUpRight className="size-4" />
          </Button>
        </Reveal>
      </div>
    </section>
  )
}
