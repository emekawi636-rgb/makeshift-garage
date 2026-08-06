'use client'
import Link from 'next/link'
import Image from 'next/image'
import { Phone, Mail, MapPin, Clock } from 'lucide-react'

const footerLinks = {
  services: [ { name: 'Oil Change', href: '/services/oil-change' }, { name: 'Brake Repair', href: '/services/brake-repair' }, { name: 'Engine Diagnostics', href: '/services/engine-diagnostics' }, { name: 'Tire Services', href: '/services/tire-services' }, { name: 'Wheel Alignment', href: '/services/wheel-alignment' }, { name: 'Suspension', href: '/services/suspension' }, { name: 'Battery Replacement', href: '/services/battery-replacement' }, { name: 'Transmission Repair', href: '/services/transmission-repair' }, { name: 'AC Service', href: '/services/ac-service' }, { name: 'Fleet Services', href: '/services/fleet-services' } ],
  company: [ { name: 'About Us', href: '/about' }, { name: 'Gallery', href: '/gallery' }, { name: 'Testimonials', href: '/testimonials' }, { name: 'FAQ', href: '/faq' }, { name: 'Blog', href: '/blog' } ],
  legal: [ { name: 'Privacy Policy', href: '/privacy' }, { name: 'Terms of Service', href: '/terms' } ],
}

export default function Footer() {
  return (
    <footer className="border-t border-slate-700/50 bg-slate-950">
      <div className="container-custom py-16">
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-3"><div className="relative h-10 w-10"><Image src="/images/logo.png" alt="Makeshift Garage Logo" fill className="object-contain" /></div><span className="font-display text-xl font-bold tracking-tight text-white">Makeshift Garage</span></Link>
            <p className="text-sm text-slate-500 leading-relaxed">Premium auto repair and tire shop in Indianapolis, IN. Honest pricing, expert technicians, and exceptional service since day one.</p>
            <div className="flex gap-3">
              <a href="https://www.facebook.com/makeshiftgarage/" target="_blank" rel="noopener noreferrer" className="rounded-full border border-slate-700/50 p-2.5 text-slate-400 transition-all duration-300 hover:border-orange-500 hover:text-orange-400" aria-label="Facebook"><svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg></a>
            </div>
          </div>
          <div><h4 className="mb-4 font-display text-sm font-semibold uppercase tracking-widest text-slate-300">Services</h4><ul className="space-y-2.5">{footerLinks.services.map(link => (<li key={link.name}><Link href={link.href} className="text-sm text-slate-500 transition-colors hover:text-white">{link.name}</Link></li>))}</ul></div>
          <div><h4 className="mb-4 font-display text-sm font-semibold uppercase tracking-widest text-slate-300">Company</h4><ul className="space-y-2.5">{footerLinks.company.map(link => (<li key={link.name}><Link href={link.href} className="text-sm text-slate-500 transition-colors hover:text-white">{link.name}</Link></li>))}</ul></div>
          <div className="space-y-4">
            <h4 className="font-display text-sm font-semibold uppercase tracking-widest text-slate-300">Contact</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3 text-sm text-slate-500"><MapPin className="mt-0.5 h-4 w-4 flex-shrink-0 text-slate-600" /><span>3508 East Raymond Street, Indianapolis, IN 46203</span></li>
              <li className="flex items-center gap-3 text-sm text-slate-500"><Phone className="h-4 w-4 flex-shrink-0 text-slate-600" /><a href="tel:+13174262884" className="hover:text-white transition-colors">(317) 426-2884</a></li>
              <li className="flex items-center gap-3 text-sm text-slate-500"><Mail className="h-4 w-4 flex-shrink-0 text-slate-600" /><a href="mailto:makeshiftauto@gmail.com" className="hover:text-white transition-colors">makeshiftauto@gmail.com</a></li>
              <li className="flex items-center gap-3 text-sm text-slate-500"><Clock className="h-4 w-4 flex-shrink-0 text-slate-600" /><span>Mon&ndash;Fri 10am&ndash;5pm, Sat 10am&ndash;3pm</span></li>
            </ul>
          </div>
        </div>
        <div className="mt-12 border-t border-slate-800/50 pt-8"><div className="flex flex-col items-center justify-between gap-4 sm:flex-row"><p className="text-xs text-slate-600">&copy; {new Date().getFullYear()} Makeshift Garage. All rights reserved.</p><div className="flex gap-6"><Link href="/privacy" className="text-xs text-slate-600 hover:text-slate-400 transition-colors">Privacy Policy</Link><Link href="/terms" className="text-xs text-slate-600 hover:text-slate-400 transition-colors">Terms of Service</Link></div></div></div>
      </div>
    </footer>
  )
}