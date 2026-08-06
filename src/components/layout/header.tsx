'use client'

import { useState, useEffect, useCallback } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { Menu, X, Phone, ChevronDown } from 'lucide-react'
import { cn } from '@/lib/utils'

const navigation = [
  { name: 'Home', href: '/' },
  { name: 'About', href: '/about' },
  { name: 'Services', href: '/services', hasDropdown: true, dropdown: [
    { name: 'Oil Change', href: '/services/oil-change' }, { name: 'Brake Repair', href: '/services/brake-repair' }, { name: 'Engine Diagnostics', href: '/services/engine-diagnostics' }, { name: 'Tire Services', href: '/services/tire-services' }, { name: 'Wheel Alignment', href: '/services/wheel-alignment' }, { name: 'Suspension', href: '/services/suspension' }, { name: 'Battery Replacement', href: '/services/battery-replacement' }, { name: 'Transmission Repair', href: '/services/transmission-repair' }, { name: 'AC Service', href: '/services/ac-service' }, { name: 'Fleet Services', href: '/services/fleet-services' },
  ]},
  { name: 'Gallery', href: '/gallery' }, { name: 'Testimonials', href: '/testimonials' }, { name: 'FAQ', href: '/faq' }, { name: 'Blog', href: '/blog' }, { name: 'Contact', href: '/contact' },
]

export default function Header() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [openDropdown, setOpenDropdown] = useState<string | null>(null)

  const handleScroll = useCallback(() => { setScrolled(window.scrollY > 50) }, [])

  useEffect(() => {
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [handleScroll])

  const toggleDropdown = (name: string) => { setOpenDropdown(prev => prev === name ? null : name) }

  return (
    <header className={cn('fixed top-0 left-0 right-0 z-50 transition-all duration-500', scrolled ? 'bg-slate-900/95 backdrop-blur-xl border-b border-slate-700/50' : 'bg-transparent')}>
      <div className="container-custom">
        <div className="flex h-20 items-center justify-between">
          <Link href="/" className="flex items-center gap-3 group">
            <div className="relative h-10 w-10"><Image src="/images/logo.png" alt="Makeshift Garage Logo" fill className="object-contain" priority /></div>
            <span className="font-display text-xl font-bold tracking-tight text-white transition-colors group-hover:text-orange-400">Makeshift Garage</span>
          </Link>
          <nav className="hidden lg:flex items-center gap-1">
            {navigation.map(item => (
              <div key={item.name} className="relative">
                {item.hasDropdown ? (
                  <>
                    <button onClick={() => toggleDropdown(item.name)} className="flex items-center gap-1 rounded-full px-4 py-2 text-sm font-medium text-slate-300 transition-all duration-300 hover:text-white hover:bg-slate-800/50" aria-expanded={openDropdown === item.name} aria-haspopup="true">
                      {item.name}<ChevronDown className={cn('h-4 w-4 transition-transform duration-300', openDropdown === item.name && 'rotate-180')} />
                    </button>
                    {openDropdown === item.name && (
                      <div className="absolute top-full left-0 mt-2 w-56 rounded-2xl border border-slate-700/50 bg-slate-900/95 backdrop-blur-xl py-2 shadow-2xl">
                        {item.dropdown?.map(sub => (<Link key={sub.name} href={sub.href} className="block px-4 py-2.5 text-sm text-slate-300 transition-colors hover:text-white hover:bg-slate-800/50" onClick={() => setOpenDropdown(null)}>{sub.name}</Link>))}
                      </div>
                    )}
                  </>
                ) : (<Link href={item.href} className="rounded-full px-4 py-2 text-sm font-medium text-slate-300 transition-all duration-300 hover:text-white hover:bg-slate-800/50">{item.name}</Link>)}
              </div>
            ))}
          </nav>
          <div className="hidden lg:flex items-center gap-4">
            <a href="tel:+13174262884" className="flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium text-slate-300 transition-all duration-300 hover:text-white hover:bg-slate-800/50"><Phone className="h-4 w-4" /><span className="hidden xl:inline">(317) 426-2884</span></a>
            <Link href="/booking" className="btn-primary text-sm">Book Now</Link>
          </div>
          <button onClick={() => setIsOpen(!isOpen)} className="lg:hidden rounded-lg p-2 text-white hover:bg-slate-800/50 transition-colors" aria-label={isOpen ? 'Close menu' : 'Open menu'} aria-expanded={isOpen}>
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>
      {isOpen && (
        <div className="lg:hidden fixed inset-0 top-20 z-40 bg-slate-900/95 backdrop-blur-xl">
          <nav className="container-custom py-8"><div className="flex flex-col gap-2">
            {navigation.map(item => (
              <div key={item.name}>
                {item.hasDropdown ? (<><button onClick={() => toggleDropdown(item.name)} className="flex w-full items-center justify-between rounded-xl px-4 py-3 text-left text-sm font-medium text-slate-300 transition-colors hover:text-white hover:bg-slate-800/50">{item.name}<ChevronDown className={cn('h-4 w-4 transition-transform duration-300', openDropdown === item.name && 'rotate-180')} /></button>{openDropdown === item.name && (<div className="ml-4 mt-1 flex flex-col gap-1">{item.dropdown?.map(sub => (<Link key={sub.name} href={sub.href} className="block rounded-lg px-4 py-2.5 text-sm text-slate-400 transition-colors hover:text-white hover:bg-slate-800/50" onClick={() => { setOpenDropdown(null); setIsOpen(false) }}>{sub.name}</Link>))}</div>)}</>) : (<Link href={item.href} className="block rounded-xl px-4 py-3 text-sm font-medium text-slate-300 transition-colors hover:text-white hover:bg-slate-800/50" onClick={() => setIsOpen(false)}>{item.name}</Link>)}
              </div>
            ))}
            <div className="mt-4 flex flex-col gap-3 border-t border-slate-700/50 pt-4">
              <a href="tel:+13174262884" className="flex items-center gap-2 rounded-xl px-4 py-3 text-sm font-medium text-slate-300 transition-colors hover:text-white hover:bg-slate-800/50"><Phone className="h-4 w-4" />(317) 426-2884</a>
              <Link href="/booking" className="btn-primary text-center text-sm" onClick={() => setIsOpen(false)}>Book Now</Link>
            </div>
          </div></nav>
        </div>
      )}
    </header>
  )
}