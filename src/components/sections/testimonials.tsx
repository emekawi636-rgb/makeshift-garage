'use client'
import Link from 'next/link'
import { Star, ChevronRight } from 'lucide-react'

const testimonials = [
  { name: 'Audrey A.', rating: 5, text: 'I wish this business had more reviews, because they have been the absolute best to me and have really taken care of me and my car since I moved up to Indianapolis. Having a mechanic you can trust is everything.' },
  { name: 'Jack H.', rating: 5, text: 'These guys bailed me out on more than one occasion. They went above and beyond when the undercarriage in my wheel well came apart, and replaced a battery when mine went unexpectedly dead. Friendly and professional.' },
  { name: 'Emily H.', rating: 5, text: 'These guys are awesome! Replaced my brake pads when my car started acting up and it fixed the issue. Super friendly, great service, and thorough explanations of anything that needed to be done.' },
  { name: 'Joshua Jones', rating: 5, text: 'Best mechanics I know and I have been going here for over a year. I am always in good hands here and feel comfortable as well.' },
]

export default function Testimonials() {
  return (
    <section className="section-padding bg-slate-900">
      <div className="container-custom">
        <div className="mx-auto max-w-2xl text-center mb-16">
          <p className="text-sm font-medium tracking-widest text-orange-500 uppercase mb-4">Testimonials</p>
          <h2 className="heading-2 sm:heading-3 font-display text-balance text-white mb-6">What Our Customers Say</h2>
          <p className="body-text-lg">Don&apos;t just take our word for it &mdash; hear from the Indianapolis drivers who trust us with their vehicles.</p>
        </div>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((t) => (
            <div key={t.name} className="card rounded-2xl p-6">
              <div className="flex gap-1 mb-4">{Array.from({ length: t.rating }).map((_, i) => <Star key={i} className="h-4 w-4 fill-amber-400 text-amber-400" />)}</div>
              <p className="text-sm text-slate-300 leading-relaxed mb-4 line-clamp-3">&ldquo;{t.text}&rdquo;</p>
              <p className="text-sm font-semibold text-white">{t.name}</p>
            </div>
          ))}
        </div>
        <div className="mt-12 text-center">
          <Link href="/testimonials" className="btn-secondary">Read All Reviews<ChevronRight className="ml-2 h-4 w-4" /></Link>
        </div>
      </div>
    </section>
  )
}
