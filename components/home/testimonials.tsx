import { Quote } from 'lucide-react'
import { SectionHeading } from '@/components/section-heading'
import { Reveal } from '@/components/reveal'
import { testimonials } from '@/lib/content'

export function Testimonials() {
  return (
    <section
      id="testimonials"
      className="border-y border-border bg-card/30 px-4 py-20 sm:px-6 sm:py-28 lg:px-8"
    >
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Testimonials"
          title="What security leaders say"
          description="Enterprises across Africa rely on Secure Botics to protect what matters most."
        />

        <div className="mt-14 grid gap-5 lg:grid-cols-3">
          {testimonials.map((testimonial, i) => (
            <Reveal
              key={testimonial.name}
              delay={i * 100}
              className="flex h-full flex-col rounded-2xl border border-border bg-card p-7"
            >
              <Quote className="size-8 text-primary/60" />
              <blockquote className="mt-5 flex-1 text-pretty text-base leading-relaxed text-foreground/90">
                &ldquo;{testimonial.quote}&rdquo;
              </blockquote>
              <div className="mt-6 flex items-center gap-3 border-t border-border pt-5">
                <span className="inline-flex size-11 items-center justify-center rounded-full bg-primary/15 text-sm font-semibold text-primary">
                  {testimonial.name
                    .split(' ')
                    .map((n) => n[0])
                    .join('')}
                </span>
                <div>
                  <p className="text-sm font-semibold text-foreground">
                    {testimonial.name}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {testimonial.role}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
