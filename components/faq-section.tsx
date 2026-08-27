'use client'

import { useState } from 'react'
import { Plus } from 'lucide-react'
import { SectionHeading } from '@/components/section-heading'
import { Reveal } from '@/components/reveal'
import { cn } from '@/lib/utils'

const faqs = [
  {
    q: 'How do Secure Botics robots navigate autonomously?',
    a: 'Our robots use a fusion of LiDAR, computer vision, and AI path-planning to map environments in real time, avoid obstacles, and patrol pre-defined or dynamic routes without human intervention.',
  },
  {
    q: 'Can the robots integrate with our existing security systems?',
    a: 'Yes. Our Fleet Management Platform exposes secure APIs and supports integration with access control, CCTV, alarm systems, and VMS platforms so your team keeps a single source of truth.',
  },
  {
    q: 'What happens when a threat or anomaly is detected?',
    a: 'The robot instantly classifies the event, streams live footage to your operations center, triggers configurable alerts, and can escalate to on-site personnel or emergency services automatically.',
  },
  {
    q: 'Are the robots suitable for outdoor and industrial environments?',
    a: 'Absolutely. Our chassis are weather-resistant and built for warehouses, industrial estates, campuses, and critical infrastructure operating in demanding conditions around the clock.',
  },
  {
    q: 'How is data privacy and security handled?',
    a: 'All data is encrypted in transit and at rest. We follow strict access controls, on-device processing where possible, and compliance-ready audit logging to protect sensitive footage and telemetry.',
  },
  {
    q: 'What support and maintenance is included?',
    a: 'Every deployment includes professional installation, over-the-air software updates, preventive maintenance, robot health monitoring, and responsive technical support.',
  },
]

export function FaqSection() {
  const [open, setOpen] = useState<number | null>(0)

  return (
    <section id="faq" className="px-4 py-20 sm:px-6 sm:py-28 lg:px-8">
      <div className="mx-auto max-w-3xl">
        <SectionHeading
          eyebrow="FAQ"
          title="Frequently asked questions"
          description="Everything you need to know about deploying autonomous security robotics with Secure Botics."
        />

        <Reveal className="mt-12 space-y-3">
          {faqs.map((faq, i) => {
            const isOpen = open === i
            return (
              <div
                key={faq.q}
                className={cn(
                  'overflow-hidden rounded-xl border transition-colors',
                  isOpen
                    ? 'border-primary/40 bg-card'
                    : 'border-border bg-card/40',
                )}
              >
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left"
                  aria-expanded={isOpen}
                >
                  <span className="text-base font-medium text-foreground">
                    {faq.q}
                  </span>
                  <Plus
                    className={cn(
                      'size-5 shrink-0 text-primary transition-transform duration-300',
                      isOpen && 'rotate-45',
                    )}
                  />
                </button>
                <div
                  className={cn(
                    'grid transition-all duration-300',
                    isOpen
                      ? 'grid-rows-[1fr] opacity-100'
                      : 'grid-rows-[0fr] opacity-0',
                  )}
                >
                  <div className="overflow-hidden">
                    <p className="px-5 pb-5 text-sm leading-relaxed text-muted-foreground">
                      {faq.a}
                    </p>
                  </div>
                </div>
              </div>
            )
          })}
        </Reveal>
      </div>
    </section>
  )
}
