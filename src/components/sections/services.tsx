'use client'

import { useState, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Link from 'next/link'
import { Droplets, Disc3, Gauge, Car, Settings, Cog, Battery, Wind, Truck, Shield, Wrench, ChevronRight, ArrowRight } from 'lucide-react'

const services = [
  { id: '01', name: 'Oil Change', icon: Droplets, href: '/services/oil-change', description: 'Premium oil changes with top-tier filters to keep your engine running smoothly.', details: 'Full synthetic, conventional & high-mileage options. Multi-point inspection included.', image: 'https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=800&q=80' },
  { id: '02', name: 'Brake Repair', icon: Disc3, href: '/services/brake-repair', description: 'Complete brake inspection, pad replacement, rotor resurfacing, and fluid flush.', details: 'Pad replacement, rotor resurfacing, fluid flush & ABS diagnostics.', image: 'https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=800&q=80' },
  { id: '03', name: 'Engine Diagnostics', icon: Gauge, href: '/services/engine-diagnostics', description: 'Advanced diagnostic scanning to identify and resolve engine issues quickly.', details: 'Full computer scan, fuel injection analysis & ignition testing.', image: 'https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?w=800&q=80' },
  { id: '04', name: 'Tire Services', icon: Car, href: '/services/tire-services', description: 'Installation, rotation, balancing, and repair for all tire brands and sizes.', details: 'New tires, rotation, balancing, TPMS service & flat repair.', image: 'https://images.unsplash.com/photo-1487754180451-c456f719a1fc?w=800&q=80' },
  { id: '05', name: 'Wheel Alignment', icon: Settings, href: '/services/wheel-alignment', description: 'Precision alignment to improve handling, tire life, and fuel efficiency.', details: 'Four-wheel alignment with before/after readings & road test.', image: 'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=800&q=80' },
  { id: '06', name: 'Suspension', icon: Cog, href: '/services/suspension', description: 'Shock absorber, strut, and suspension component replacement and repair.', details: 'Shocks, struts, springs, ball joints & sway bar links.', image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800&q=80' },
  { id: '07', name: 'Battery Replacement', icon: Battery, href: '/services/battery-replacement', description: 'Testing and replacement of batteries for all vehicle makes and models.', details: 'Load testing, charging system diagnostics & terminal service.', image: 'https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=800&q=80' },
  { id: '08', name: 'Transmission Repair', icon: Settings, href: '/services/transmission-repair', description: 'Transmission diagnostics, fluid changes, and repair services.', details: 'Fluid changes, solenoid replacement & complete rebuilds.', image: 'https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?w=800&q=80' },
  { id: '09', name: 'AC Service', icon: Wind, href: '/services/ac-service', description: 'AC recharge, leak detection, compressor repair, and system maintenance.', details: 'Recharge, leak detection, compressor & blower motor service.', image: 'https://images.unsplash.com/photo-1487754180451-c456f719a1fc?w=800&q=80' },
  { id: '10', name: 'Fleet Services', icon: Truck, href: '/services/fleet-services', description: 'Comprehensive fleet maintenance programs for businesses of all sizes.', details: 'Preventative maintenance, priority scheduling & bulk pricing.', image: 'https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=800&q=80' },
  { id: '11', name: 'Preventative Maintenance', icon: Shield, href: '/services', description: 'Scheduled maintenance to prevent costly repairs and extend vehicle life.', details: 'Factory-scheduled maintenance to keep your warranty intact.', image: 'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=800&q=80' },
  { id: '12', name: 'Vehicle Inspection', icon: Wrench, href: '/services', description: 'Thorough multi-point inspection to ensure your vehicle is road-ready.', details: 'Comprehensive multi-point inspection with detailed report.', image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800&q=80' },
]

const cubicBezier = [0.16, 1, 0.3, 1]

export default function ServicesSection() {
  const [activeIndex, setActiveIndex] = useState(0)
  const containerRef = useRef<HTMLDivElement>(null)

  return (
    <section className="bg-slate-900 overflow-hidden" ref={containerRef}>
      {/* Section Header */}
      <div className="pt-24 lg:pt-32 pb-12 lg:pb-16">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8, ease: cubicBezier }}
            className="max-w-3xl"
          >
            <p className="text-sm font-medium tracking-[0.2em] text-orange-500 uppercase mb-5">What We Offer</p>
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-display font-bold text-white leading-[1.1] tracking-tight">
              Every Service,<br />
              <span className="text-gradient-orange">Done Right</span>
            </h2>
          </motion.div>
        </div>
      </div>

      {/* Split Screen Layout */}
      <div className="container-custom">
        <div className="grid lg:grid-cols-[1fr_1.4fr] gap-8 lg:gap-12 pb-24 lg:pb-32">
          {/* Left Column - Sticky Showcase */}
          <div className="hidden lg:block">
            <div className="sticky top-32">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeIndex}
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.6, ease: cubicBezier }}
                  className="relative aspect-[4/5] rounded-2xl overflow-hidden"
                >
                  {/* Background Image */}
                  <img
                    src={services[activeIndex].image}
                    alt={services[activeIndex].name}
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                  {/* Gradient Overlays */}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent" />
                  <div className="absolute inset-0 bg-gradient-to-r from-slate-900/30 to-transparent" />
                  {/* Glassmorphism Info Panel */}
                  <div className="absolute bottom-0 left-0 right-0 p-8">
                    <div className="backdrop-blur-xl bg-white/[0.07] border border-white/[0.08] rounded-xl p-6">
                      <div className="flex items-center gap-3 mb-3">
                        <span className="text-5xl font-display font-bold text-orange-500/80">{services[activeIndex].id}</span>
                        <div className="h-px flex-1 bg-gradient-to-r from-orange-500/40 to-transparent" />
                      </div>
                      <h3 className="text-xl font-display font-semibold text-white mb-2">{services[activeIndex].name}</h3>
                      <p className="text-sm text-slate-300 leading-relaxed">{services[activeIndex].details}</p>
                      <Link
                        href={services[activeIndex].href}
                        className="inline-flex items-center gap-2 mt-4 text-sm font-medium text-orange-400 hover:text-orange-300 transition-colors duration-300"
                      >
                        Learn More & Book
                        <ArrowRight className="h-4 w-4" />
                      </Link>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Right Column - Service Rows */}
          <div className="flex flex-col">
            {services.map((service, index) => (
              <ServiceRow
                key={service.id}
                service={service}
                index={index}
                isActive={activeIndex === index}
                isDimmed={activeIndex !== index && activeIndex !== -1}
                onHover={() => setActiveIndex(index)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function ServiceRow({ service, index, isActive, isDimmed, onHover }: {
  service: typeof services[0]
  index: number
  isActive: boolean
  isDimmed: boolean
  onHover: () => void
}) {
  const Icon = service.icon

  return (
    <motion.div
      onMouseEnter={onHover}
      initial={{ opacity: 0, x: 40 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.6, delay: index * 0.04, ease: cubicBezier }}
      className="relative group"
    >
      {/* Main Row */}
      <motion.div
        animate={{
          opacity: isDimmed ? 0.35 : 1,
          paddingTop: isActive ? 28 : 20,
          paddingBottom: isActive ? 28 : 20,
        }}
        transition={{ duration: 0.5, ease: cubicBezier }}
        className="relative flex items-center gap-5 lg:gap-8 cursor-pointer"
      >
        {/* Hover Glow Effect */}
        {isActive && (
          <motion.div
            layoutId="service-glow"
            className="absolute -inset-3 rounded-2xl bg-gradient-to-r from-orange-500/[0.08] via-orange-500/[0.04] to-transparent border border-orange-500/10"
            transition={{ duration: 0.5, ease: cubicBezier }}
          />
        )}

        {/* Number */}
        <motion.div
          animate={{
            color: isActive ? '#f97316' : '#475569',
            scale: isActive ? 1.1 : 1,
          }}
          transition={{ duration: 0.4, ease: cubicBezier }}
          className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold tracking-tight flex-shrink-0 w-16 sm:w-20"
        >
          {service.id}
        </motion.div>

        {/* Icon */}
        <motion.div
          animate={{
            backgroundColor: isActive ? 'rgba(249,115,22,0.12)' : 'rgba(39,45,55,0.4)',
            scale: isActive ? 1.05 : 1,
          }}
          transition={{ duration: 0.4, ease: cubicBezier }}
          className="flex-shrink-0 p-3 rounded-xl border border-transparent"
          style={{ borderColor: isActive ? 'rgba(249,115,22,0.2)' : 'transparent' }}
        >
          <Icon
            className="h-5 w-5 lg:h-6 lg:w-6 transition-colors duration-500"
            style={{ color: isActive ? '#f97316' : '#64748b' }}
            strokeWidth={isActive ? 2 : 1.5}
          />
        </motion.div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <motion.h3
            animate={{
              color: isActive ? '#ffffff' : '#e2e8f0',
            }}
            transition={{ duration: 0.4 }}
            className="text-lg lg:text-xl font-display font-semibold tracking-tight"
          >
            {service.name}
          </motion.h3>
        </div>

        {/* Arrow */}
        <motion.div
          animate={{
            opacity: isActive ? 1 : 0,
            x: isActive ? 0 : -8,
          }}
          transition={{ duration: 0.4, ease: cubicBezier }}
          className="flex-shrink-0"
        >
          <ChevronRight className="h-5 w-5 text-orange-500" />
        </motion.div>
      </motion.div>

      {/* Expandable Details Panel */}
      <AnimatePresence>
        {isActive && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.5, ease: cubicBezier }}
            className="overflow-hidden"
          >
            <div className="pl-16 sm:pl-20 lg:pl-24 pr-4 pb-6">
              <p className="text-sm text-slate-400 leading-relaxed mb-4 max-w-xl">{service.description}</p>
              <div className="flex flex-wrap gap-3">
                <Link
                  href={service.href}
                  className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-orange-400 hover:text-orange-300 transition-colors duration-300 py-2"
                >
                  Learn More & Book
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Bottom Border Line */}
      <div
        className="absolute bottom-0 left-0 right-0 h-px transition-all duration-500"
        style={{
          background: isActive
            ? 'linear-gradient(to right, rgba(249,115,22,0.3), rgba(249,115,22,0.05) 40%, transparent)'
            : 'linear-gradient(to right, rgba(39,45,55,0.4), rgba(39,45,55,0.2) 40%, transparent)',
        }}
      />
    </motion.div>
  )
}