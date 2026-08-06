import { Metadata } from 'next'
import { Star } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Testimonials',
  description: 'Read customer reviews from Makeshift Garage in Indianapolis. See what our customers say about our auto repair services.',
}

const testimonials = [
  { name: 'Audrey A.', rating: 5, text: 'I wish this business had more reviews, because they have been the absolute best to me and have really taken care of me and my car since I moved up to Indianapolis. Having a mechanic you can trust is everything.' },
  { name: 'Jack H.', rating: 5, text: 'These guys bailed me out on more than one occasion. They went above and beyond when the undercarriage in my wheel well came apart, and replaced a battery when mine went unexpectedly dead. Friendly and professional.' },
  { name: 'Emily H.', rating: 5, text: 'These guys are awesome! Replaced my brake pads when my car started acting up and it fixed the issue. Super friendly, great service, and thorough explanations.' },
  { name: 'Joshua Jones', rating: 5, text: 'Best mechanics I know and I have been going here for over a year. I am always in good hands here and feel comfortable as well.' },
  { name: 'Steven Spurgeon', rating: 5, text: 'These guys are good mechanics and extremely honest. They have helped me keep my 43 year old F150 on the road and performing safely.' },
  { name: 'Loc8NearMe Review', rating: 5, text: 'I have finally found my home for all of my mechanic needs. These guys are the best hands down. Very knowledgeable and down to earth.' },
  { name: 'Yelp Reviewer', rating: 5, text: 'They replaced my brake pads when my car started acting up and it fixed the issue. Super friendly, great service, and thorough explanations.' },
  { name: 'Facebook Reviewer', rating: 5, text: 'They are helping me with my 2010 Jeep Patriot and I do not think anyone else would be as diligent as they always are!' },
]

export default function TestimonialsPage() {
  return (
    <main className="pt-32">
      <section className="container-custom py-16">
        <h1 className="heading-1 font-display text-white text-center mb-12">Testimonials</h1>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {testimonials.map((t) => (
            <div key={t.name} className="card rounded-2xl p-6">
              <div className="flex gap-1 mb-4">{Array.from({length: t.rating}).map((_, i) => <Star key={i} className="h-4 w-4 fill-amber-400 text-amber-400" />)}</div>
              <p className="text-sm text-slate-300 leading-relaxed mb-4">&ldquo;{t.text}&rdquo;</p>
              <p className="text-sm font-semibold text-white">{t.name}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  )
}
