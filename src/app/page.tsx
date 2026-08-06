'use client'

import Hero from '@/components/sections/hero'
import Services from '@/components/sections/services'
import WhyChooseUs from '@/components/sections/why-choose-us'
import Stats from '@/components/sections/stats'
import Testimonials from '@/components/sections/testimonials'
import Gallery from '@/components/sections/gallery'
import Booking from '@/components/sections/booking'
import CTASection from '@/components/sections/cta'

export default function HomePage() {
  return (
    <main>
      <Hero />
      <Services />
      <WhyChooseUs />
      <Stats />
      <Testimonials />
      <Gallery />
      <Booking />
      <CTASection />
    </main>
  )
}