import Link from 'next/link'
import { ArrowUpRight, PhoneCall } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Reveal } from '@/components/reveal'

type CtaBannerProps = {
  title?: string
  description?: string
}

export function CtaBanner({
  title = 'Ready to deploy intelligent security?',
  description = 'Book a personalized demonstration and see how Secure Botics protects your people, assets, and infrastructure around the clock.',
}: CtaBannerProps) {
  return (
    <section className="px-4 py-20 sm:px-6 sm:py-28 lg:px-8">
      <Reveal className="mx-auto max-w-6xl">
        <div className="relative overflow-hidden rounded-3xl border border-primary/20 bg-card px-6 py-14 text-center sm:px-12 sm:py-20">
          <div
            className="pointer-events-none absolute inset-0 grid-glow opacity-60"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -top-24 left-1/2 size-72 -translate-x-1/2 rounded-full bg-primary/20 blur-3xl"
            aria-hidden="true"
          />
          <div className="relative">
            <h2 className="mx-auto max-w-3xl text-balance text-3xl font-semibold tracking-tight text-foreground sm:text-4xl md:text-5xl">
              {title}
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
              {description}
            </p>
            <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Button
                size="lg"
                nativeButton={false}
                render={<Link href="/contact" />}
                className="h-12 w-full gap-2 rounded-full px-7 text-base sm:w-auto"
              >
                Request a Demo
                <ArrowUpRight className="size-4" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                nativeButton={false}
                render={<Link href="/contact" />}
                className="h-12 w-full gap-2 rounded-full px-7 text-base sm:w-auto"
              >
                <PhoneCall className="size-4" />
                Talk to Sales
              </Button>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  )
}
