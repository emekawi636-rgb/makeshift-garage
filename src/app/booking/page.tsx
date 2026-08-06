'use client'
import { useState } from 'react'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

export default function BookingPage() {
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', service: '', date: '', message: '' })
  const handleSubmit = (e: React.FormEvent) => { e.preventDefault(); alert('Thank you! We will contact you shortly to confirm your appointment.') }
  return (
    <main className="pt-32">
      <section className="container-custom py-16">
        <h1 className="heading-1 font-display text-white text-center mb-6">Book an Appointment</h1>
        <p className="body-text-lg text-center max-w-2xl mx-auto mb-12">Schedule your service today. We will contact you to confirm your appointment.</p>
        <div className="max-w-xl mx-auto card rounded-2xl p-8">
          <form onSubmit={handleSubmit} className="space-y-5">
            <input type="text" placeholder="Full Name" required value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} className="w-full rounded-xl border border-slate-600/50 bg-slate-800/50 px-4 py-3 text-sm text-white placeholder-slate-500 focus:border-orange-500 focus:outline-none transition-colors" />
            <input type="email" placeholder="Email Address" required value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} className="w-full rounded-xl border border-slate-600/50 bg-slate-800/50 px-4 py-3 text-sm text-white placeholder-slate-500 focus:border-orange-500 focus:outline-none transition-colors" />
            <input type="tel" placeholder="Phone Number" required value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})} className="w-full rounded-xl border border-slate-600/50 bg-slate-800/50 px-4 py-3 text-sm text-white placeholder-slate-500 focus:border-orange-500 focus:outline-none transition-colors" />
            <select value={formData.service} onChange={e => setFormData({...formData, service: e.target.value})} className="w-full rounded-xl border border-slate-600/50 bg-slate-800/50 px-4 py-3 text-sm text-white focus:border-orange-500 focus:outline-none transition-colors"><option value="" className="bg-slate-900">Select a Service</option><option value="oil-change" className="bg-slate-900">Oil Change</option><option value="brake-repair" className="bg-slate-900">Brake Repair</option><option value="engine-diagnostics" className="bg-slate-900">Engine Diagnostics</option><option value="tire-services" className="bg-slate-900">Tire Services</option><option value="wheel-alignment" className="bg-slate-900">Wheel Alignment</option><option value="suspension" className="bg-slate-900">Suspension</option><option value="battery" className="bg-slate-900">Battery Replacement</option><option value="transmission" className="bg-slate-900">Transmission Repair</option><option value="ac-service" className="bg-slate-900">AC Service</option><option value="other" className="bg-slate-900">Other</option></select>
            <input type="date" value={formData.date} onChange={e => setFormData({...formData, date: e.target.value})} className="w-full rounded-xl border border-slate-600/50 bg-slate-800/50 px-4 py-3 text-sm text-white focus:border-orange-500 focus:outline-none transition-colors" />
            <textarea placeholder="Additional Details" rows={3} value={formData.message} onChange={e => setFormData({...formData, message: e.target.value})} className="w-full rounded-xl border border-slate-600/50 bg-slate-800/50 px-4 py-3 text-sm text-white placeholder-slate-500 focus:border-orange-500 focus:outline-none transition-colors resize-none" />
            <button type="submit" className="btn-primary w-full group">Request Appointment<ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" /></button>
          </form>
        </div>
      </section>
    </main>
  )
}
