'use client'

import { useEffect, useState, useCallback } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { ChevronDown, ArrowRight } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

const stats = [
  { value: '10,000+', label: 'Vehicles Serviced' },
  { value: '5,000+', label: 'Happy Customers' },
  { value: '20+', label: 'Years Experience' },
  { value: '4.9★', label: 'Customer Rating' },
]

export default function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const slides = [
    { image: 'https://images.unsplash.com/photo-1487754180451-c456f719a1fc?w=1920&q=80', title: 'Precision Automotive', subtitle: 'Repair & Tire Shop' },
    { image: 'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=1920&q=80', title: 'Expert Auto Repair', subtitle: 'Indianapolis, IN' },
    { image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=1920&q=80', title: 'Premium Tire Services', subtitle: 'Quality You Can Trust' },
  ]

  const nextSlide = useCallback(() => { setCurrentSlide(prev => (prev + 1) % slides.length) }, [slides.length])

  useEffect(() => {
    const interval = setInterval(nextSlide, 6000)
    return () => clearInterval(interval)
  }, [nextSlide])

  return (
    <section className="relative h-screen min-h-[600px] overflow-hidden">
      <AnimatePresence mode="wait">
        <motion.div key={currentSlide} initial={{ opacity: 0, scale: 1.1 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 1.2, ease: 'easeInOut' }} className="absolute inset-0">
          <Image src={slides[currentSlide].image} alt={slides[currentSlide].title} fill className="object-cover" priority={currentSlide === 0} sizes="100vw" />
          <div className="absolute inset-0 bg-gradient-to-b from-slate-900/60 via-slate-900/40 to-slate-900" />
        </motion.div>
      </AnimatePresence>
      <div className="absolute bottom-0 left-0 right-0 h-60 bg-gradient-to-t from-slate-900 via-slate-900/90 to-transparent" />
      <div className="relative z-10 container-custom h-full flex flex-col justify-center">
        <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 0.2 }} className="max-w-4xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-slate-600/50 bg-slate-800/60 px-4 py-1.5 text-xs font-medium text-slate-300 backdrop-blur-sm mb-8">
            <span className="relative flex h-2 w-2"><span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span><span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span></span>
            Open Now &mdash; Walk-ins Welcome
          </div>
          <h1 className="heading-1 sm:heading-2 lg:heading-3 font-display text-balance text-white mb-6">{slides[currentSlide].title}<span className="block text-gradient-orange mt-2">{slides[currentSlide].subtitle}</span></h1>
          <p className="text-lg text-slate-300 max-w-xl mb-10 leading-relaxed">Indianapolis&apos;s trusted auto repair and tire shop. Honest pricing, expert technicians, and a commitment to excellence on every vehicle we touch.</p>
          <div className="flex flex-wrap gap-4">
            <Link href="/booking" className="btn-primary group">Book an Appointment<ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" /></Link>
            <a href="tel:+13174262884" className="btn-secondary">Call Now</a>
          </div>
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.8 }} className="mt-12 grid grid-cols-2 gap-6 sm:grid-cols-4">
          {stats.map((stat, i) => (
            <motion.div key={stat.label} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.9 + i * 0.1 }} className="text-center">
              <div className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-orange-500">{stat.value}</div>
              <div className="mt-1 text-xs sm:text-sm text-slate-400">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
      <button onClick={nextSlide} className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 text-slate-400 hover:text-orange-400 transition-colors" aria-label="Next slide">
        <span className="text-xs uppercase tracking-widest">Scroll</span>
        <ChevronDown className="h-5 w-5 animate-bounce" />
      </button>
    </section>
  )
}