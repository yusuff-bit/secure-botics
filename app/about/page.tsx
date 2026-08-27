import type { Metadata } from 'next'
import Image from 'next/image'
import {
  Target,
  Eye,
  Lightbulb,
  ShieldCheck,
  Award,
  HeartHandshake,
  Users,
  CheckCircle2,
} from 'lucide-react'
import { PageHero } from '@/components/page-hero'
import { SectionHeading } from '@/components/section-heading'
import { Reveal } from '@/components/reveal'
import { CtaBanner } from '@/components/cta-banner'

export const metadata: Metadata = {
  title: 'About',
  description:
    'Learn about Secure Botics — our mission, vision, core values, and the roadmap driving Africa’s leading AI security robotics company.',
}

const values = [
  {
    icon: Lightbulb,
    title: 'Innovation',
    description:
      'We push the boundaries of robotics and AI to solve real-world security challenges.',
  },
  {
    icon: ShieldCheck,
    title: 'Integrity',
    description:
      'We operate transparently and hold ourselves to the highest ethical standards.',
  },
  {
    icon: Award,
    title: 'Reliability',
    description:
      'Our systems are built to perform flawlessly, around the clock, every day.',
  },
  {
    icon: HeartHandshake,
    title: 'Safety',
    description:
      'Protecting human life is the purpose behind everything we engineer.',
  },
  {
    icon: Users,
    title: 'Customer First',
    description:
      'We design around our clients’ needs and success at every step.',
  },
]

const roadmap = [
  {
    year: '2024',
    title: 'Foundation',
    description:
      'Secure Botics is founded in Nigeria with a mission to bring autonomous security robotics to Africa.',
  },
  {
    year: '2025',
    title: 'First Deployments',
    description:
      'Launch of our autonomous patrol robots and smart surveillance systems across pilot enterprise sites.',
  },
  {
    year: '2026',
    title: 'Fleet Platform',
    description:
      'Release of the unified Fleet Management Platform enabling multi-site, multi-robot operations at scale.',
  },
  {
    year: '2027',
    title: 'Continental Expansion',
    description:
      'Scaling deployments across West Africa and establishing regional support and manufacturing hubs.',
  },
  {
    year: '2028',
    title: 'Industry Leadership',
    description:
      'Becoming Africa’s leading robotics company with world-class security robotics solutions.',
  },
]

const team = [
  { name: 'Chinedu Eze', role: 'Founder & CEO' },
  { name: 'Amara Nwosu', role: 'Chief Technology Officer' },
  { name: 'Tunde Balogun', role: 'Head of Robotics' },
  { name: 'Zainab Yusuf', role: 'Head of AI & Vision' },
]

const whyPoints = [
  'Locally engineered for African operating conditions and infrastructure',
  'A vertically integrated platform — hardware, AI, and command software',
  'Enterprise-grade reliability with white-glove support',
  'Proven results with measurable reductions in security incidents',
]

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Secure Botics"
        title="Building the future of intelligent security"
        description="We are a team of engineers, researchers, and security experts on a mission to protect people and infrastructure with autonomous robotics."
      />

      {/* Who we are */}
      <section className="px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal className="relative">
            <div className="overflow-hidden rounded-3xl border border-border">
              <Image
                src="/images/patrol-robot.png"
                alt="Secure Botics autonomous security robot on patrol"
                width={720}
                height={560}
                className="h-full w-full object-cover"
              />
            </div>
          </Reveal>
          <div>
            <Reveal>
              <span className="inline-flex items-center gap-2 rounded-full border border-primary/25 bg-primary/10 px-3 py-1 text-xs font-medium uppercase tracking-widest text-primary">
                <span className="size-1.5 rounded-full bg-primary" />
                Who We Are
              </span>
              <h2 className="mt-5 text-balance text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
                Pioneering security robotics from the heart of Africa
              </h2>
              <p className="mt-5 text-pretty leading-relaxed text-muted-foreground">
                Secure Botics was founded on a simple conviction: that
                everyone deserves to feel safe. We combine cutting-edge
                artificial intelligence, robotics, and computer vision to
                build autonomous robots that patrol, monitor, and respond —
                tirelessly and intelligently.
              </p>
              <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">
                From our base in Nigeria, we are engineering security
                solutions purpose-built for the environments our clients
                operate in, backed by responsive local support.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="px-4 py-12 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-5 lg:grid-cols-2">
          <Reveal className="relative overflow-hidden rounded-3xl border border-primary/20 bg-card p-8 sm:p-10">
            <Target className="size-9 text-primary" />
            <h3 className="mt-5 text-2xl font-semibold text-foreground">
              Our Mission
            </h3>
            <p className="mt-3 leading-relaxed text-muted-foreground">
              To build intelligent autonomous security robots that protect
              people, businesses, and critical infrastructure using artificial
              intelligence, robotics, computer vision, and real-time
              monitoring.
            </p>
          </Reveal>
          <Reveal
            delay={120}
            className="relative overflow-hidden rounded-3xl border border-border bg-card p-8 sm:p-10"
          >
            <Eye className="size-9 text-primary" />
            <h3 className="mt-5 text-2xl font-semibold text-foreground">
              Our Vision
            </h3>
            <p className="mt-3 leading-relaxed text-muted-foreground">
              To become Africa&apos;s leading robotics company by delivering
              world-class security robotics solutions that set the global
              standard for autonomous protection.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Core values */}
      <section className="px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Core Values"
            title="The principles that guide us"
            description="Our values shape every robot we build and every relationship we forge."
          />
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {values.map((value, i) => {
              const Icon = value.icon
              return (
                <Reveal
                  key={value.title}
                  delay={(i % 5) * 70}
                  className="rounded-2xl border border-border bg-card p-6 transition-colors hover:border-primary/40"
                >
                  <span className="inline-flex size-11 items-center justify-center rounded-xl border border-primary/25 bg-primary/10 text-primary">
                    <Icon className="size-5" />
                  </span>
                  <h3 className="mt-4 text-base font-semibold text-foreground">
                    {value.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {value.description}
                  </p>
                </Reveal>
              )
            })}
          </div>
        </div>
      </section>

      {/* Roadmap timeline */}
      <section className="border-y border-border bg-card/30 px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div className="mx-auto max-w-4xl">
          <SectionHeading
            eyebrow="Our Roadmap"
            title="The road to becoming Africa's robotics leader"
            description="A clear vision for how we scale intelligent security across the continent."
          />
          <div className="mt-14">
            <ol className="relative border-l border-border pl-8">
              {roadmap.map((item, i) => (
                <Reveal
                  key={item.year}
                  as="li"
                  delay={i * 80}
                  className="relative mb-10 last:mb-0"
                >
                  <span className="absolute -left-[42px] flex size-5 items-center justify-center rounded-full border border-primary/40 bg-background">
                    <span className="size-2 rounded-full bg-primary" />
                  </span>
                  <div className="rounded-2xl border border-border bg-card p-6">
                    <span className="text-sm font-semibold text-primary">
                      {item.year}
                    </span>
                    <h3 className="mt-1 text-lg font-semibold text-foreground">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {item.description}
                    </p>
                  </div>
                </Reveal>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Our Team"
            title="Led by builders and security experts"
            description="A multidisciplinary team combining robotics, AI, and enterprise security experience."
          />
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {team.map((member, i) => (
              <Reveal
                key={member.name}
                delay={(i % 4) * 80}
                className="group overflow-hidden rounded-2xl border border-border bg-card p-6 text-center transition-colors hover:border-primary/40"
              >
                <span className="mx-auto flex size-20 items-center justify-center rounded-full bg-primary/15 text-xl font-semibold text-primary">
                  {member.name
                    .split(' ')
                    .map((n) => n[0])
                    .join('')}
                </span>
                <h3 className="mt-4 text-base font-semibold text-foreground">
                  {member.name}
                </h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  {member.role}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Why choose */}
      <section className="px-4 pb-8 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl items-center gap-12 rounded-3xl border border-border bg-card p-8 sm:p-12 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-primary/25 bg-primary/10 px-3 py-1 text-xs font-medium uppercase tracking-widest text-primary">
              <span className="size-1.5 rounded-full bg-primary" />
              Why Choose Secure Botics
            </span>
            <h2 className="mt-5 text-balance text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              A partner invested in your safety
            </h2>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              We do not just sell robots — we deliver outcomes. From first
              consultation to ongoing support, we are with you at every step.
            </p>
          </Reveal>
          <Reveal delay={120}>
            <ul className="space-y-4">
              {whyPoints.map((point) => (
                <li key={point} className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-primary" />
                  <span className="text-sm leading-relaxed text-foreground/90">
                    {point}
                  </span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <CtaBanner
        title="Join us in building a safer tomorrow"
        description="Partner with Secure Botics to bring autonomous, intelligent security to your organization."
      />
    </>
  )
}
