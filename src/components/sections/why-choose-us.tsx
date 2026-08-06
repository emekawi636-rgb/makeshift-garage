'use client'
import { motion } from 'framer-motion'
import { Award, Clock, Shield, DollarSign, Users, Wrench } from 'lucide-react'

const reasons = [
  { icon: Award, title: 'Certified Technicians', description: 'Our ASE-certified mechanics bring decades of combined experience to every repair.' },
  { icon: Wrench, title: 'Latest Equipment', description: 'State-of-the-art diagnostic tools and equipment for accurate, efficient service.' },
  { icon: Clock, title: 'Fast Turnaround', description: 'We respect your time. Most repairs completed same-day or next-day.' },
  { icon: Shield, title: 'Quality Warranty', description: 'All work backed by our comprehensive parts and labor warranty.' },
  { icon: DollarSign, title: 'Honest Pricing', description: 'Transparent, competitive pricing with detailed estimates before any work begins.' },
  { icon: Users, title: 'Family Owned', description: 'Locally owned and operated with a commitment to our Indianapolis community.' },
]

export default function WhyChooseUs() {
  return (
    <section className="section-padding bg-slate-900">
      <div className="container-custom">
        <div className="mx-auto max-w-2xl text-center mb-16">
          <p className="text-sm font-medium tracking-widest text-orange-500 uppercase mb-4">Why Choose Us</p>
          <h2 className="heading-2 sm:heading-3 font-display text-balance text-white mb-6">Trusted by Indianapolis Drivers</h2>
          <p className="body-text-lg">We combine old-fashioned work ethic with modern technology to deliver exceptional auto repair services.</p>
        </div>
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {reasons.map((reason) => (
            <div key={reason.title} className="group card rounded-2xl p-8 text-center">
              <div className="mx-auto mb-6 rounded-2xl bg-slate-700/50 p-4 w-fit transition-colors duration-300 group-hover:bg-orange-500/20">
                <reason.icon className="h-8 w-8 text-orange-400" />
              </div>
              <h3 className="font-display text-xl font-semibold text-white mb-3">{reason.title}</h3>
              <p className="text-sm text-slate-400 leading-relaxed">{reason.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}