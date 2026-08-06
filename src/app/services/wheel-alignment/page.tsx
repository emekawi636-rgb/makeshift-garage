import { Metadata } from 'next'
import Link from 'next/link'
export const metadata: Metadata = { title: 'Wheel Alignment', description: 'Precision wheel alignment in Indianapolis. Improve handling, tire life, and fuel efficiency.' }
export default function Page() {
  return <main className="pt-32"><section className="container-custom py-16"><h1 className="heading-1 font-display text-white text-center mb-6">Wheel Alignment</h1><div className="max-w-3xl mx-auto"><p className="body-text-lg mb-8">Proper wheel alignment is essential for even tire wear, optimal handling, and fuel efficiency. Our precision alignment equipment ensures your vehicle drives straight and true.</p><ul className="space-y-4 mb-12">{['Four-wheel alignment inspection','Camber, caster, and toe adjustment','Steering center correction','Suspension component inspection','Road test verification','Alignment report with before/after readings'].map(i => <li key={i} className="flex items-start gap-3 text-slate-300"><span className="text-orange-500 mt-1">✓</span><span>{i}</span></li>)}</ul><div className="text-center"><Link href="/booking" className="btn-primary">Book Alignment</Link></div></div></section></main>
}
