import type { Metadata } from 'next'
import Image from 'next/image'
import { CheckCircle2, Search, Cog, Rocket, LifeBuoy } from 'lucide-react'
import { PageHero } from '@/components/page-hero'
import { SectionHeading } from '@/components/section-heading'
import { Reveal } from '@/components/reveal'
import { CtaBanner } from '@/components/cta-banner'
import { FaqSection } from '@/components/faq-section'
import { services, industries, technologies } from '@/lib/content'

export const metadata: Metadata = {
  title: 'Services',
  description:
    'Explore Secure Botics services: autonomous patrol robots, smart surveillance, emergency response robotics, fleet management, and maintenance & support.',
}

const process = [
  {
    icon: Search,
    step: '01',
    title: 'Assessment',
    description:
      'We survey your site and security needs to design the optimal robotics deployment.',
  },
  {
    icon: Cog,
    step: '02',
    title: 'Configuration',
    description:
      'Robots and AI models are tuned and mapped to your specific environment and protocols.',
  },
  {
    icon: Rocket,
    step: '03',
    title: 'Deployment',
    description:
      'We install, integrate, and launch your autonomous fleet with full team onboarding.',
  },
  {
    icon: LifeBuoy,
    step: '04',
    title: 'Ongoing Support',
    description:
      'Continuous monitoring, updates, and preventive maintenance keep everything at peak.',
  },
]

const faqs = [
  {
    question: 'How quickly can a deployment be operational?',
    answer:
      'Most single-site deployments are fully operational within a few weeks of assessment, depending on site complexity and fleet size.',
  },
  {
    question: 'Do the robots work without an internet connection?',
    answer:
      'Yes. Our robots run edge AI compute on-device, so core patrol, detection, and navigation continue even during connectivity interruptions.',
  },
  {
    question: 'Can Secure Botics integrate with our existing security systems?',
    answer:
      'Absolutely. Our platform is built to complement existing CCTV, access control, and alarm systems, unifying them in one command dashboard.',
  },
  {
    question: 'What kind of support is included?',
    answer:
      'Every deployment includes installation, software updates, preventive maintenance, and responsive local technical support.',
  },
]

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Services"
        title="Complete autonomous security solutions"
        description="From patrol robots to a unified command platform, we deliver end-to-end intelligent security engineered for real-world environments."
      />

      {/* Services detailed list */}
      <section className="px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="mx-auto max-w-7xl space-y-6">
          {services.map((service, i) => {
            const Icon = service.icon
            return (
              <Reveal
                key={service.slug}
                delay={(i % 2) * 80}
                className="group rounded-3xl border border-border bg-card p-8 transition-colors hover:border-primary/40 sm:p-10"
              >
                <div className="grid gap-8 lg:grid-cols-[auto_1fr] lg:gap-10">
                  <div className="flex size-16 shrink-0 items-center justify-center rounded-2xl border border-primary/25 bg-primary/10 text-primary">
                    <Icon className="size-8" />
                  </div>
                  <div>
                    <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                      <span className="text-sm font-semibold text-primary">
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      <h2 className="text-2xl font-semibold tracking-tight text-foreground">
                        {service.title}
                      </h2>
                    </div>
                    <p className="mt-3 max-w-3xl text-pretty leading-relaxed text-muted-foreground">
                      {service.summary}
                    </p>
                    <ul className="mt-6 flex flex-wrap gap-3">
                      {service.features.map((feature) => (
                        <li
                          key={feature}
                          className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-3.5 py-1.5 text-sm text-foreground/90"
                        >
                          <CheckCircle2 className="size-4 text-primary" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </Reveal>
            )
          })}
        </div>
      </section>

      {/* Technology */}
      <section className="border-y border-border bg-card/30 px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Technology"
            title="The intelligence powering every robot"
            description="A vertically integrated stack of AI, perception, and autonomy built for demanding security operations."
          />
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {technologies.map((tech, i) => {
              const Icon = tech.icon
              return (
                <Reveal
                  key={tech.title}
                  delay={(i % 4) * 70}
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
          </div>
        </div>
      </section>

      {/* Fleet platform highlight */}
      <section className="px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-primary/25 bg-primary/10 px-3 py-1 text-xs font-medium uppercase tracking-widest text-primary">
              <span className="size-1.5 rounded-full bg-primary" />
              Command Center
            </span>
            <h2 className="mt-5 text-balance text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              One dashboard for your entire fleet
            </h2>
            <p className="mt-5 text-pretty leading-relaxed text-muted-foreground">
              Monitor every robot, review live video, dispatch responses, and
              analyze trends across all your sites from a single, intuitive
              command center — accessible anywhere.
            </p>
            <ul className="mt-6 space-y-3">
              {[
                'Real-time fleet map and live telemetry',
                'Remote robot control and route scheduling',
                'Incident timeline with video playback',
                'Robot health and predictive maintenance alerts',
              ].map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-primary" />
                  <span className="text-sm leading-relaxed text-foreground/90">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={120} className="relative">
            <div className="overflow-hidden rounded-3xl border border-border">
              <Image
                src="/images/fleet-dashboard.png"
                alt="Secure Botics fleet management dashboard showing live analytics"
                width={760}
                height={560}
                className="h-full w-full object-cover"
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Process */}
      <section className="border-y border-border bg-card/30 px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="How It Works"
            title="From assessment to autonomous protection"
            description="A proven, four-step process that gets your security fleet operational with zero guesswork."
          />
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {process.map((item, i) => {
              const Icon = item.icon
              return (
                <Reveal
                  key={item.step}
                  delay={(i % 4) * 80}
                  className="relative rounded-2xl border border-border bg-card p-6"
                >
                  <span className="text-4xl font-semibold text-primary/25">
                    {item.step}
                  </span>
                  <span className="mt-2 inline-flex size-11 items-center justify-center rounded-xl border border-primary/25 bg-primary/10 text-primary">
                    <Icon className="size-5" />
                  </span>
                  <h3 className="mt-4 text-base font-semibold text-foreground">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {item.description}
                  </p>
                </Reveal>
              )
            })}
          </div>
        </div>
      </section>

      {/* Industries */}
      <section className="px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Industries We Serve"
            title="Security engineered for your sector"
            description="Purpose-built robotics deployments tailored to the unique demands of each industry."
          />
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {industries.map((industry, i) => {
              const Icon = industry.icon
              return (
                <Reveal
                  key={industry.title}
                  delay={(i % 3) * 70}
                  className="rounded-2xl border border-border bg-card p-6 transition-colors hover:border-primary/40"
                >
                  <span className="inline-flex size-11 items-center justify-center rounded-xl border border-primary/25 bg-primary/10 text-primary">
                    <Icon className="size-5" />
                  </span>
                  <h3 className="mt-4 text-base font-semibold text-foreground">
                    {industry.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {industry.description}
                  </p>
                </Reveal>
              )
            })}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <FaqSection
        eyebrow="FAQ"
        title="Answers to common questions"
        description="Everything you need to know before deploying autonomous security."
        faqs={faqs}
      />

      <CtaBanner
        title="Ready to deploy intelligent security?"
        description="Talk to our team about a solution tailored to your sites and security goals."
      />
    </>
  )
}
