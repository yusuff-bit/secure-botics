import { ShieldCheck, Zap, Globe2, Cpu, Lock, Headset } from 'lucide-react'
import { SectionHeading } from '@/components/section-heading'
import { Reveal } from '@/components/reveal'

const reasons = [
  {
    icon: Cpu,
    title: 'Frontier AI',
    description:
      'Perception models trained on millions of scenarios detect threats humans miss.',
  },
  {
    icon: Zap,
    title: 'Instant Response',
    description:
      'Sub-4-second detection-to-alert pipeline keeps you ahead of every incident.',
  },
  {
    icon: ShieldCheck,
    title: 'Proven Reliability',
    description:
      'Ruggedized hardware built for 24/7 operation in demanding environments.',
  },
  {
    icon: Lock,
    title: 'Security by Design',
    description:
      'End-to-end encryption and strict access controls protect every byte of data.',
  },
  {
    icon: Globe2,
    title: 'Built for Africa',
    description:
      'Engineered and supported locally for the conditions our clients operate in.',
  },
  {
    icon: Headset,
    title: 'White-Glove Support',
    description:
      'Dedicated engineers, proactive maintenance, and continuous software updates.',
  },
]

export function WhyUs() {
  return (
    <section className="px-4 py-20 sm:px-6 sm:py-28 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Why Secure Botics"
          title="An unfair advantage in security"
          description="Six reasons enterprises choose Secure Botics to protect their people and assets."
        />

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {reasons.map((reason, i) => {
            const Icon = reason.icon
            return (
              <Reveal
                key={reason.title}
                delay={(i % 3) * 90}
                className="group relative overflow-hidden rounded-2xl border border-border bg-card p-7 transition-all duration-300 hover:border-primary/40"
              >
                <span className="inline-flex size-12 items-center justify-center rounded-xl border border-primary/25 bg-primary/10 text-primary transition-transform duration-300 group-hover:scale-110">
                  <Icon className="size-6" />
                </span>
                <h3 className="mt-6 text-lg font-semibold text-foreground">
                  {reason.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {reason.description}
                </p>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
