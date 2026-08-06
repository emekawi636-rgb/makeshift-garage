'use client'
import { useState } from 'react'
import Link from 'next/link'
import { Phone, Mail, MapPin, Clock } from 'lucide-react'

export default function ContactPage() {
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', message: '' })
  const handleSubmit = (e: React.FormEvent) => { e.preventDefault(); alert('Thank you! We will get back to you soon.') }
  return (
    <main className="pt-32">
      <section className="container-custom py-16">
        <h1 className="heading-1 font-display text-white text-center mb-12">Contact Us</h1>
        <div className="grid gap-12 lg:grid-cols-2">
          <div className="space-y-8">
            <div>
              <h2 className="heading-3 font-display text-white mb-6">Get in Touch</h2>
              <p className="body-text-lg mb-8">Have questions about our services or need to schedule a repair? Reach out to us anytime.</p>
            </div>
            <div className="space-y-4">
              <div className="flex items-center gap-4 text-slate-400"><Phone className="h-5 w-5 text-orange-500" /><a href="tel:+13174262884" className="hover:text-white transition-colors">(317) 426-2884</a></div>
              <div className="flex items-center gap-4 text-slate-400"><Mail className="h-5 w-5 text-orange-500" /><a href="mailto:makeshiftauto@gmail.com" className="hover:text-white transition-colors">makeshiftauto@gmail.com</a></div>
              <div className="flex items-start gap-4 text-slate-400"><MapPin className="h-5 w-5 text-orange-500 mt-0.5" /><span>3508 East Raymond Street<br/>Indianapolis, IN 46203</span></div>
              <div className="flex items-start gap-4 text-slate-400"><Clock className="h-5 w-5 text-orange-500 mt-0.5" /><div><p>Monday &ndash; Friday: 10:00 AM &ndash; 5:00 PM</p><p>Saturday: 10:00 AM &ndash; 3:00 PM</p><p>Sunday: Closed</p></div></div>
            </div>
            <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3067.123456789!2d-86.143!3d39.741!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMznCsDQ0JzI3LjAiTiA4NsKwMDgnMzQuOCJX!5e0!3m2!1sen!2sus!4v1234567890" width="100%" height="300" style={{ border: 0, borderRadius: '1rem' }} allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade" title="Makeshift Garage Location" />
          </div>
          <div className="card rounded-2xl p-8">
            <h3 className="heading-3 font-display text-white mb-6">Send a Message</h3>
            <form onSubmit={handleSubmit} className="space-y-5">
              <input type="text" placeholder="Full Name" required value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} className="w-full rounded-xl border border-slate-600/50 bg-slate-800/50 px-4 py-3 text-sm text-white placeholder-slate-500 focus:border-orange-500 focus:outline-none transition-colors" />
              <input type="email" placeholder="Email Address" required value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} className="w-full rounded-xl border border-slate-600/50 bg-slate-800/50 px-4 py-3 text-sm text-white placeholder-slate-500 focus:border-orange-500 focus:outline-none transition-colors" />
              <input type="tel" placeholder="Phone Number" value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})} className="w-full rounded-xl border border-slate-600/50 bg-slate-800/50 px-4 py-3 text-sm text-white placeholder-slate-500 focus:border-orange-500 focus:outline-none transition-colors" />
              <textarea placeholder="Your Message" rows={4} required value={formData.message} onChange={e => setFormData({...formData, message: e.target.value})} className="w-full rounded-xl border border-slate-600/50 bg-slate-800/50 px-4 py-3 text-sm text-white placeholder-slate-500 focus:border-orange-500 focus:outline-none transition-colors resize-none" />
              <button type="submit" className="btn-primary w-full">Send Message</button>
            </form>
          </div>
        </div>
      </section>
    </main>
  )
}
