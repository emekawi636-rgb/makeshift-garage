'use client'
import Link from 'next/link'
import Image from 'next/image'
import { ChevronRight } from 'lucide-react'

const galleryItems = [
  { src: 'https://images.unsplash.com/photo-1487754180451-c456f719a1fc?w=600&q=80', alt: 'Auto repair work' },
  { src: 'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=600&q=80', alt: 'Custom restoration' },
  { src: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=600&q=80', alt: 'LS engine swap' },
  { src: 'https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=600&q=80', alt: 'Tire installation' },
  { src: 'https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=600&q=80', alt: 'Wheel alignment' },
  { src: 'https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?w=600&q=80', alt: 'Engine diagnostics' },
]

export default function Gallery() {
  return (
    <section className="section-padding bg-slate-800/50">
      <div className="container-custom">
        <div className="mx-auto max-w-2xl text-center mb-16">
          <p className="text-sm font-medium tracking-widest text-orange-500 uppercase mb-4">Our Work</p>
          <h2 className="heading-2 sm:heading-3 font-display text-balance text-white mb-6">Quality Workmanship</h2>
          <p className="body-text-lg">Browse some of our recent projects and see the Makeshift Garage difference.</p>
        </div>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
          {galleryItems.map((item) => (
            <div key={item.alt} className="group relative overflow-hidden rounded-2xl aspect-square">
              <Image src={item.src} alt={item.alt} fill className="object-cover transition-transform duration-700 group-hover:scale-110" />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </div>
          ))}
        </div>
        <div className="mt-12 text-center">
          <Link href="/gallery" className="btn-secondary">View Full Gallery<ChevronRight className="ml-2 h-4 w-4" /></Link>
        </div>
      </div>
    </section>
  )
}