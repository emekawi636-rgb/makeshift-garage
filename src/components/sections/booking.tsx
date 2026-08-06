'use client'
import Link from 'next/link'
import { useState } from 'react'
import { ArrowRight } from 'lucide-react'

export default function Booking() {
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', service: '', date: '', message: '' })
  const handleSubmit = (e: React.FormEvent) => { e.preventDefault(); alert('Thank you! We will contact you shortly to confirm your appointment.') }
  return (
    <section className="section-padding bg-slate-900">
      <div className="container-custom">
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <p className="text-sm font-medium tracking-widest text-orange-500 uppercase mb-4">Book Now</p>
            <h2 className="heading-2 sm:heading-3 font-display text-balance text-white mb-6">Schedule Your Service</h2>
            <p className="body-text-lg mb-8">Book your appointment today and experience the Makeshift Garage difference. We will get back to you within one business day to confirm.</p>
            <div className="space-y-4">
              <div className="flex items-center gap-4 text-slate-400"><div className="rounded-full bg-slate-700/50 p-2.5 text-orange-400">📞</div><span>(317) 426-2884</span></div>
              <div className="flex items-center gap-4 text-slate-400"><div className="rounded-full bg-slate-700/50 p-2.5 text-orange-400">📧</div><span>makeshiftauto@gmail.com</span></div>
              <div className="flex items-center gap-4 text-slate-400"><div className="rounded-full bg-slate-700/50 p-2.5 text-orange-400">📍</div><span>3508 East Raymond Street, Indianapolis, IN 46203</span></div>
            </div>
          </div>
          <div className="card rounded-2xl p-8">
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
        </div>
      </div>
    </section>
  )
}