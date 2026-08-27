import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight, CheckCircle2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Reveal } from '@/components/reveal'

const points = [
  'Autonomous robots that never sleep, never tire, and never miss a beat',
  'AI perception trained to detect threats before they escalate',
  'Seamless integration with your existing security infrastructure',
  'Built and supported locally for African operating conditions',
]

export function Overview() {
  return (
    <section className="px-4 py-20 sm:px-6 sm:py-28 lg:px-8">
      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <Reveal className="relative order-last lg:order-first">
          <div className="relative overflow-hidden rounded-3xl border border-border">
            <Image
              src="/images/patrol-robot.png"
              alt="Secure Botics patrol robot navigating an industrial facility at night"
              width={720}
              height={540}
              className="h-full w-full object-cover"
            />
            <div
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background/60 to-transparent"
              aria-hidden="true"
            />
          </div>
          <div className="absolute -bottom-6 -right-2 rounded-2xl border border-primary/30 bg-card px-6 py-5 shadow-xl sm:-right-6">
            <p className="text-3xl font-semibold text-primary">10x</p>
            <p className="mt-1 max-w-[9rem] text-xs text-muted-foreground">
              faster incident response than traditional patrols
            </p>
          </div>
        </Reveal>

        <div>
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-primary/25 bg-primary/10 px-3 py-1 text-xs font-medium uppercase tracking-widest text-primary">
              <span className="size-1.5 rounded-full bg-primary" />
              Who We Are
            </span>
            <h2 className="mt-5 text-balance text-3xl font-semibold tracking-tight text-foreground sm:text-4xl md:text-[2.75rem] md:leading-[1.1]">
              Intelligent security, engineered for a safer tomorrow
            </h2>
            <p className="mt-5 text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
              We build intelligent autonomous security robots that protect
              people, businesses, and critical infrastructure using artificial
              intelligence, robotics, computer vision, and real-time
              monitoring — with a mission to become Africa&apos;s leading
              robotics company.
            </p>
          </Reveal>

          <Reveal delay={120}>
            <ul className="mt-8 space-y-4">
              {points.map((point) => (
                <li key={point} className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-primary" />
                  <span className="text-sm leading-relaxed text-foreground/90">
                    {point}
                  </span>
                </li>
              ))}
            </ul>

            <Button
              size="lg"
              nativeButton={false}
              render={<Link href="/about" />}
              className="mt-9 gap-2 rounded-full px-6"
            >
              Discover our story
              <ArrowUpRight className="size-4" />
            </Button>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
