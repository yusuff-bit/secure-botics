'use client'

import Link from 'next/link'
import Image from 'next/image'
import { useEffect, useRef } from 'react'
import { ArrowUpRight, PlayCircle, ShieldCheck } from 'lucide-react'
import { Button } from '@/components/ui/button'

export function Hero() {
  const imageWrapRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    const node = imageWrapRef.current
    if (!node) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    let frame = 0
    const onScroll = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        const offset = window.scrollY * 0.12
        node.style.transform = `translateY(${offset}px)`
      })
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <section className="relative overflow-hidden pt-28 pb-16 sm:pt-36 sm:pb-24">
      {/* Backdrop */}
      <div
        className="pointer-events-none absolute inset-0 grid-glow"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -top-40 right-0 size-[38rem] rounded-full bg-primary/15 blur-[120px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-background to-transparent"
        aria-hidden="true"
      />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:gap-8 lg:px-8">
        <div className="reveal is-visible">
          <span className="inline-flex items-center gap-2 rounded-full border border-primary/25 bg-primary/10 px-4 py-1.5 text-xs font-medium tracking-wide text-primary">
            <ShieldCheck className="size-3.5" />
            AI Security Robotics — Made in Nigeria
          </span>

          <h1 className="mt-6 text-balance text-4xl font-semibold leading-[1.05] tracking-tight text-foreground sm:text-5xl md:text-6xl">
            Redefining Security Through Intelligent Robotics
          </h1>

          <p className="mt-6 max-w-xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
            Secure Botics develops AI-powered autonomous security robots
            designed to protect businesses, industries, and communities with
            intelligent surveillance and real-time monitoring.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Button
              size="lg"
              nativeButton={false}
              render={<Link href="/contact" />}
              className="h-12 gap-2 rounded-full px-7 text-base"
            >
              Request a Demo
              <ArrowUpRight className="size-4" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              nativeButton={false}
              render={<Link href="/about" />}
              className="h-12 gap-2 rounded-full px-7 text-base"
            >
              <PlayCircle className="size-4" />
              Learn More
            </Button>
          </div>

          <dl className="mt-12 grid max-w-md grid-cols-3 gap-6">
            {[
              { value: '99.9%', label: 'Detection accuracy' },
              { value: '24/7', label: 'Autonomous patrol' },
              { value: '3.5s', label: 'Alert response' },
            ].map((item) => (
              <div key={item.label}>
                <dt className="text-2xl font-semibold text-foreground sm:text-3xl">
                  {item.value}
                </dt>
                <dd className="mt-1 text-xs leading-relaxed text-muted-foreground">
                  {item.label}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div ref={imageWrapRef} className="relative">
          <div className="relative mx-auto aspect-square w-full max-w-lg animate-float">
            <div
              className="absolute inset-8 rounded-full border border-primary/20"
              aria-hidden="true"
            />
            <div
              className="absolute inset-8 rounded-full border border-primary/30 animate-pulse-ring"
              aria-hidden="true"
            />
            <Image
              src="/images/hero-robot.png"
              alt="Autonomous security robot by Secure Botics with glowing sensor arrays"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 40vw"
              className="object-contain drop-shadow-[0_0_60px_rgba(14,165,255,0.25)]"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
