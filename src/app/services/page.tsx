import { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Our Services',
  description: 'Full range of auto repair and tire services in Indianapolis. Oil changes, brake repair, engine diagnostics, tire services, wheel alignment, and more.',
}

const services = [
  { name: 'Oil Change', href: '/services/oil-change', description: 'Premium oil changes with top-tier filters to keep your engine running smoothly.' },
  { name: 'Brake Repair', href: '/services/brake-repair', description: 'Complete brake inspection, pad replacement, rotor resurfacing, and fluid flush.' },
  { name: 'Engine Diagnostics', href: '/services/engine-diagnostics', description: 'Advanced diagnostic scanning to identify and resolve engine issues quickly.' },
  { name: 'Tire Services', href: '/services/tire-services', description: 'Installation, rotation, balancing, and repair for all tire brands and sizes.' },
  { name: 'Wheel Alignment', href: '/services/wheel-alignment', description: 'Precision alignment to improve handling, tire life, and fuel efficiency.' },
  { name: 'Suspension', href: '/services/suspension', description: 'Shock absorber, strut, and suspension component replacement and repair.' },
  { name: 'Battery Replacement', href: '/services/battery-replacement', description: 'Testing and replacement of batteries for all vehicle makes and models.' },
  { name: 'Transmission Repair', href: '/services/transmission-repair', description: 'Transmission diagnostics, fluid changes, and repair services.' },
  { name: 'AC Service', href: '/services/ac-service', description: 'AC recharge, leak detection, compressor repair, and system maintenance.' },
  { name: 'Fleet Services', href: '/services/fleet-services', description: 'Comprehensive fleet maintenance programs for businesses of all sizes.' },
]

export default function ServicesPage() {
  return (
    <main className="pt-32">
      <section className="container-custom py-16">
        <h1 className="heading-1 font-display text-white text-center mb-6">Our Services</h1>
        <p className="body-text-lg text-center max-w-2xl mx-auto mb-16">Comprehensive auto repair and tire services for Indianapolis drivers.</p>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <Link key={service.name} href={service.href} className="card rounded-2xl p-6 transition-all duration-500 hover:scale-[1.02]">
              <h3 className="font-display text-lg font-semibold text-white mb-2">{service.name}</h3>
              <p className="text-sm text-slate-400 leading-relaxed">{service.description}</p>
            </Link>
          ))}
        </div>
      </section>
    </main>
  )
}
