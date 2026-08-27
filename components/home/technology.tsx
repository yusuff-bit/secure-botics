import Image from 'next/image'
import { SectionHeading } from '@/components/section-heading'
import { Reveal } from '@/components/reveal'
import { technologies } from '@/lib/content'

export function Technology() {
  return (
    <section
      id="technology"
      className="border-y border-border bg-card/30 px-4 py-20 sm:px-6 sm:py-28 lg:px-8"
    >
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Featured Technology"
          title="The intelligence behind every deployment"
          description="A vertically integrated stack — from perception to command — engineered for reliability at scale."
        />

        <div className="mt-14 grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal className="grid gap-4 sm:grid-cols-2">
            {technologies.map((tech, i) => {
              const Icon = tech.icon
              return (
                <Reveal
                  key={tech.title}
                  delay={i * 80}
                  className="rounded-2xl border border-border bg-card p-6 transition-colors hover:border-primary/40"
                >
                  <span className="inline-flex size-11 items-center justify-center rounded-xl border border-primary/25 bg-primary/10 text-primary">
                    <Icon className="size-5" />
                  </span>
                  <h3 className="mt-4 text-base font-semibold text-foreground">
                    {tech.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {tech.description}
                  </p>
                </Reveal>
              )
            })}
          </Reveal>

          <Reveal delay={120} className="relative order-first lg:order-last">
            <div className="relative overflow-hidden rounded-3xl border border-primary/20">
              <Image
                src="/images/surveillance.png"
                alt="AI computer vision surveillance interface detecting objects in real time"
                width={720}
                height={560}
                className="h-full w-full object-cover"
              />
              <div
                className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-primary/20"
                aria-hidden="true"
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
