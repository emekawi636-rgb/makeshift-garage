'use client'
import Link from 'next/link'
import { ArrowRight, Phone } from 'lucide-react'

export default function CTASection() {
  return (
    <section className="section-padding bg-slate-900">
      <div className="container-custom">
        <div className="card rounded-3xl p-12 sm:p-16 text-center bg-gradient-to-br from-slate-800/80 to-slate-900 border-slate-700/30">
          <h2 className="heading-2 sm:heading-3 font-display text-balance text-white mb-6">Ready to Get Your Vehicle Serviced?</h2>
          <p className="body-text-lg max-w-xl mx-auto mb-10">Don&apos;t wait until a small issue becomes a big problem. Schedule your appointment today and keep your vehicle running at its best.</p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/booking" className="btn-primary group">Book Appointment<ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" /></Link>
            <a href="tel:+13174262884" className="btn-secondary"><Phone className="mr-2 h-4 w-4" />Call Now</a>
          </div>
        </div>
      </div>
    </section>
  )
}