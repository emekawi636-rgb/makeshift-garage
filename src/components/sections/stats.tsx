'use client'
import { motion } from 'framer-motion'

const stats = [
  { value: '10,000+', label: 'Vehicles Serviced' },
  { value: '5,000+', label: 'Happy Customers' },
  { value: '20+', label: 'Years Experience' },
  { value: '4.9★', label: 'Customer Rating' },
]

export default function Stats() {
  return (
    <section className="section-padding bg-slate-800/50">
      <div className="container-custom">
        <div className="grid grid-cols-2 gap-8 lg:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-orange-500 mb-2">{stat.value}</div>
              <div className="text-sm text-slate-400">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}