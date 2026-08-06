import { Metadata } from 'next'
import Link from 'next/link'
export const metadata: Metadata = { title: 'Fleet Services', description: 'Fleet maintenance and repair in Indianapolis. Comprehensive programs for businesses of all sizes.' }
export default function Page() {
  return <main className="pt-32"><section className="container-custom py-16"><h1 className="heading-1 font-display text-white text-center mb-6">Fleet Services</h1><div className="max-w-3xl mx-auto"><p className="body-text-lg mb-8">Keep your business vehicles on the road with our fleet maintenance programs. We offer priority service, competitive pricing, and detailed reporting for commercial fleets.</p><ul className="space-y-4 mb-12">{['Preventative maintenance programs','Priority scheduling for fleet vehicles','Detailed service reports and tracking','Bulk pricing discounts','DOT inspection services','24/7 emergency fleet support'].map(i => <li key={i} className="flex items-start gap-3 text-slate-300"><span className="text-orange-500 mt-1">✓</span><span>{i}</span></li>)}</ul><div className="text-center"><Link href="/contact" className="btn-primary">Contact About Fleet Services</Link></div></div></section></main>
}
