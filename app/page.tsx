import { Hero } from '@/components/home/hero'
import { Partners } from '@/components/home/partners'
import { Overview } from '@/components/home/overview'
import { Stats } from '@/components/home/stats'
import { WhyUs } from '@/components/home/why-us'
import { ServicesPreview } from '@/components/home/services-preview'
import { Technology } from '@/components/home/technology'
import { Industries } from '@/components/home/industries'
import { Testimonials } from '@/components/home/testimonials'
import { FaqSection } from '@/components/faq-section'
import { CtaBanner } from '@/components/cta-banner'

export default function HomePage() {
  return (
    <>
      <Hero />
      <Partners />
      <Overview />
      <Stats />
      <WhyUs />
      <ServicesPreview />
      <Technology />
      <Industries />
      <Testimonials />
      <FaqSection />
      <CtaBanner />
    </>
  )
}
